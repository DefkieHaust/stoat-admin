import { Router, Response } from 'express';
import { authenticate, AuthRequest, requirePermission } from '../middleware';
import { getServerModel } from '../models/revolt';

const router = Router();

router.get('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const ServerModel = await getServerModel();
    const limit = parseInt(req.query.limit as string) || 50;
    const skip = parseInt(req.query.skip as string) || 0;
    const servers = await ServerModel.find().skip(skip).limit(limit).lean();
    res.json(servers);
  } catch (error) {
    console.error('List servers error:', error);
    res.status(500).json({ error: 'Failed to fetch servers' });
  }
});

router.get('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const ServerModel = await getServerModel();
    const server = await ServerModel.findById(id).lean();
    if (!server) {
      res.status(404).json({ error: 'Server not found' });
      return;
    }
    res.json(server);
  } catch (error) {
    console.error('Get server error:', error);
    res.status(500).json({ error: 'Failed to fetch server' });
  }
});

router.delete('/:id', authenticate, requirePermission('moderation.agent'), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const ServerModel = await getServerModel();
    const server = await ServerModel.findByIdAndDelete(id);
    if (!server) {
      res.status(404).json({ error: 'Server not found' });
      return;
    }
    res.json({ message: 'Server deleted' });
  } catch (error) {
    console.error('Delete server error:', error);
    res.status(500).json({ error: 'Failed to delete server' });
  }
});

export default router;