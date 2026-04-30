import { Router, Request, Response } from 'express';
import { authenticate, AuthRequest } from '../middleware';
import { getAccountModel, getSafetyStrikeModel, getSafetyReportModel, getSafetyCaseModel, getServerModel } from '../models/revolt';

const router = Router();

router.get('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const query = req.query.q as string;
    if (!query) {
      res.status(400).json({ error: 'Search query required' });
      return;
    }

    const results: Record<string, unknown> = {
      users: [],
      servers: [],
      reports: [],
      cases: [],
      strikes: [],
    };

    const AccountModel = await getAccountModel();
    const ServerModel = await getServerModel();
    const StrikeModel = await getSafetyStrikeModel();
    const ReportModel = await getSafetyReportModel();
    const CaseModel = await getSafetyCaseModel();

    const users = await AccountModel.find({
      $or: [
        { _id: query },
        { email: { $regex: query, $options: 'i' } },
        { email_normalised: { $regex: query, $options: 'i' } },
      ],
    }).limit(10).lean();
    results.users = users;

    const servers = await ServerModel.find({
      $or: [
        { _id: query },
        { name: { $regex: query, $options: 'i' } },
      ],
    }).limit(10).lean();
    results.servers = servers;

    const strikes = await StrikeModel.find({
      $or: [
        { user_id: query },
        { reason: { $regex: query, $options: 'i' } },
      ],
    }).limit(10).lean();
    results.strikes = strikes;

    const reports = await ReportModel.find({
      _id: query,
    }).limit(10).lean();
    results.reports = reports;

    const cases = await CaseModel.find({
      $or: [
        { _id: query },
        { title: { $regex: query, $options: 'i' } },
      ],
    }).limit(10).lean();
    results.cases = cases;

    res.json(results);
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ error: 'Search failed' });
  }
});

export default router;