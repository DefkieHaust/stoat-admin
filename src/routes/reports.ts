import { Router, Response } from 'express';
import { authenticate, AuthRequest, requirePermission } from '../middleware';
import { getSafetyReportModel } from '../models/revolt';
import { generateId } from '../utils';

const router = Router();

router.get('/', authenticate, async (_req: AuthRequest, res: Response) => {
  try {
    const ReportModel = await getSafetyReportModel();
    const reports = await ReportModel.find().limit(100).lean();
    res.json(reports);
  } catch (error) {
    console.error('List reports error:', error);
    res.status(500).json({ error: 'Failed to fetch reports' });
  }
});

router.post('/', authenticate, requirePermission('moderation.agent'), async (req: AuthRequest, res: Response) => {
  try {
    const { author_id, content, additional_context } = req.body;
    const ReportModel = await getSafetyReportModel();

    const report = await ReportModel.create({
      _id: generateId(),
      author_id,
      content,
      additional_context,
      status: 'Created',
    });

    res.json(report);
  } catch (error) {
    console.error('Create report error:', error);
    res.status(500).json({ error: 'Failed to create report' });
  }
});

router.get('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const ReportModel = await getSafetyReportModel();
    const report = await ReportModel.findById(id).lean();
    if (!report) {
      res.status(404).json({ error: 'Report not found' });
      return;
    }
    res.json(report);
  } catch (error) {
    console.error('Get report error:', error);
    res.status(500).json({ error: 'Failed to fetch report' });
  }
});

router.put('/:id', authenticate, requirePermission('moderation.agent'), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status, case_id, rejection_reason } = req.body;
    const ReportModel = await getSafetyReportModel();

    const update: Record<string, unknown> = { status, case_id };
    if (rejection_reason) update.rejection_reason = rejection_reason;
    if (status && status !== 'Created') {
      update.closed_at = new Date().toISOString();
    }

    const report = await ReportModel.findByIdAndUpdate(id, update, { new: true });
    if (!report) {
      res.status(404).json({ error: 'Report not found' });
      return;
    }
    res.json(report);
  } catch (error) {
    console.error('Update report error:', error);
    res.status(500).json({ error: 'Failed to update report' });
  }
});

router.delete('/:id', authenticate, requirePermission('moderation.agent'), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const ReportModel = await getSafetyReportModel();
    const report = await ReportModel.findByIdAndDelete(id);
    if (!report) {
      res.status(404).json({ error: 'Report not found' });
      return;
    }
    res.json({ message: 'Report deleted' });
  } catch (error) {
    console.error('Delete report error:', error);
    res.status(500).json({ error: 'Failed to delete report' });
  }
});

export default router;