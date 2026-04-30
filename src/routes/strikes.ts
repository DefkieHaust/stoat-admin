import { Router, Response } from 'express';
import { authenticate, AuthRequest, requirePermission } from '../middleware';
import { getSafetyStrikeModel } from '../models/revolt';

const router = Router();

router.get('/', authenticate, async (_req: AuthRequest, res: Response) => {
  try {
    const StrikeModel = await getSafetyStrikeModel();
    const strikes = await StrikeModel.find().limit(100).lean();
    res.json(strikes);
  } catch (error) {
    console.error('List strikes error:', error);
    res.status(500).json({ error: 'Failed to fetch strikes' });
  }
});

router.get('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const StrikeModel = await getSafetyStrikeModel();
    const strike = await StrikeModel.findById(id).lean();
    if (!strike) {
      res.status(404).json({ error: 'Strike not found' });
      return;
    }
    res.json(strike);
  } catch (error) {
    console.error('Get strike error:', error);
    res.status(500).json({ error: 'Failed to fetch strike' });
  }
});

router.put('/:id', authenticate, requirePermission('moderation.agent'), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { reason, case_id } = req.body;
    const StrikeModel = await getSafetyStrikeModel();
    const strike = await StrikeModel.findByIdAndUpdate(id, { reason, case_id }, { new: true });
    if (!strike) {
      res.status(404).json({ error: 'Strike not found' });
      return;
    }
    res.json(strike);
  } catch (error) {
    console.error('Update strike error:', error);
    res.status(500).json({ error: 'Failed to update strike' });
  }
});

router.delete('/:id', authenticate, requirePermission('moderation.agent'), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const StrikeModel = await getSafetyStrikeModel();
    const strike = await StrikeModel.findByIdAndDelete(id);
    if (!strike) {
      res.status(404).json({ error: 'Strike not found' });
      return;
    }
    res.json({ message: 'Strike deleted' });
  } catch (error) {
    console.error('Delete strike error:', error);
    res.status(500).json({ error: 'Failed to delete strike' });
  }
});

export default router;