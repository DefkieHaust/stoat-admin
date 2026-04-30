import { Router, Response } from 'express';
import { authenticate, AuthRequest, requirePermission } from '../middleware';
import { getSafetyCaseModel } from '../models/revolt';
import { generateId } from '../utils';

const router = Router();

router.get('/', authenticate, async (_req: AuthRequest, res: Response) => {
  try {
    const CaseModel = await getSafetyCaseModel();
    const cases = await CaseModel.find().limit(100).lean();
    res.json(cases);
  } catch (error) {
    console.error('List cases error:', error);
    res.status(500).json({ error: 'Failed to fetch cases' });
  }
});

router.post('/', authenticate, requirePermission('moderation.agent'), async (req: AuthRequest, res: Response) => {
  try {
    const { title, author, category, notes } = req.body;
    const CaseModel = await getSafetyCaseModel();

    const safetyCase = await CaseModel.create({
      _id: generateId(),
      title,
      author,
      category: category || [],
      notes,
      status: 'Open',
    });

    res.json(safetyCase);
  } catch (error) {
    console.error('Create case error:', error);
    res.status(500).json({ error: 'Failed to create case' });
  }
});

router.get('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const CaseModel = await getSafetyCaseModel();
    const safetyCase = await CaseModel.findById(id).lean();
    if (!safetyCase) {
      res.status(404).json({ error: 'Case not found' });
      return;
    }
    res.json(safetyCase);
  } catch (error) {
    console.error('Get case error:', error);
    res.status(500).json({ error: 'Failed to fetch case' });
  }
});

router.put('/:id', authenticate, requirePermission('moderation.agent'), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { title, notes, status, category } = req.body;
    const CaseModel = await getSafetyCaseModel();

    const update: Record<string, unknown> = { title, notes, status, category };
    if (status === 'Closed') {
      update.closed_at = new Date();
    }

    const safetyCase = await CaseModel.findByIdAndUpdate(id, update, { new: true });
    if (!safetyCase) {
      res.status(404).json({ error: 'Case not found' });
      return;
    }
    res.json(safetyCase);
  } catch (error) {
    console.error('Update case error:', error);
    res.status(500).json({ error: 'Failed to update case' });
  }
});

router.delete('/:id', authenticate, requirePermission('moderation.agent'), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const CaseModel = await getSafetyCaseModel();
    const safetyCase = await CaseModel.findByIdAndDelete(id);
    if (!safetyCase) {
      res.status(404).json({ error: 'Case not found' });
      return;
    }
    res.json({ message: 'Case deleted' });
  } catch (error) {
    console.error('Delete case error:', error);
    res.status(500).json({ error: 'Failed to delete case' });
  }
});

export default router;