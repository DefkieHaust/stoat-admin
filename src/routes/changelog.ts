import { Router, Response } from 'express';
import { authenticate, AuthRequest } from '../middleware';
import { getChangelogModel } from '../models/admin';
import { generateId } from '../utils';

const router = Router();

router.get('/', authenticate, async (_req: AuthRequest, res: Response) => {
  try {
    const ChangelogModel = await getChangelogModel();
    const entries = await ChangelogModel.find().sort({ createdAt: -1 }).limit(100);
    res.json(entries);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch changelog' });
  }
});

router.post('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { type, objectType, objectId } = req.body;
    const ChangelogModel = await getChangelogModel();
    const entry = await ChangelogModel.create({
      _id: generateId(),
      userEmail: req.user?.email || 'unknown',
      object: { type: objectType, id: objectId },
      type,
      createdAt: new Date(),
    });
    res.json(entry);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create changelog entry' });
  }
});

export default router;