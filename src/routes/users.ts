import { Router, Response } from 'express';
import { authenticate, AuthRequest, requirePermission } from '../middleware';
import { getAccountModel, getSafetyStrikeModel, getSessionModel } from '../models/revolt';
import { generateId } from '../utils';
import { config } from '../config';
import { sendStrikeEmail, sendSuspendEmail } from '../utils/email';

interface VerifyBody {
  verified: boolean;
}

const router = Router();

router.get('/', authenticate, async (_req: AuthRequest, res: Response) => {
  try {
    const AccountModel = await getAccountModel();
    const accounts = await AccountModel.find().limit(100).lean();
    res.json(accounts);
  } catch (error) {
    console.error('List users error:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

router.get('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const AccountModel = await getAccountModel();
    const account = await AccountModel.findById(id).lean();
    if (!account) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    res.json(account);
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

router.get('/:id/strikes', authenticate, requirePermission('moderation.agent'), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const StrikeModel = await getSafetyStrikeModel();
    const strikes = await StrikeModel.find({ user_id: id }).lean();
    res.json(strikes);
  } catch (error) {
    console.error('Get strikes error:', error);
    res.status(500).json({ error: 'Failed to fetch strikes' });
  }
});

router.post('/:id/strikes', authenticate, requirePermission('moderation.agent'), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { reason, case_id, type = 'strike' } = req.body;
    const StrikeModel = await getSafetyStrikeModel();
    const AccountModel = await getAccountModel();
    const SessionModel = await getSessionModel();

    const strike = await StrikeModel.create({
      _id: generateId(),
      user_id: id,
      reason,
      case_id,
      type,
    });

    const account = await AccountModel.findById(id).lean() as { email?: string; disabled?: boolean } | null;
    const userStrikes = await StrikeModel.countDocuments({ user_id: id });

    if (account?.email && !account?.disabled) {
      await sendStrikeEmail(account.email, userStrikes, reason || 'No reason provided');
    }

    if (account && !account.disabled && userStrikes >= config.strikesSuspendThreshold) {
      await AccountModel.findByIdAndUpdate(id, { disabled: true });
      await SessionModel.deleteMany({ user_id: id });
      console.log(`[Strike] Auto-suspended user ${id} after ${userStrikes} strikes`);

      if (account.email) {
        await sendSuspendEmail(account.email, userStrikes);
      }

      res.json({ ...strike.toObject(), auto_suspended: true });
      return;
    }

    res.json(strike);
  } catch (error) {
    console.error('Create strike error:', error);
    res.status(500).json({ error: 'Failed to create strike' });
  }
});

router.put('/:id/strikes/:strikeId', authenticate, requirePermission('moderation.agent'), async (req: AuthRequest, res: Response) => {
  try {
    const { id, strikeId } = req.params;
    const { reason, case_id } = req.body;
    const StrikeModel = await getSafetyStrikeModel();
    const strike = await StrikeModel.findOneAndUpdate(
      { _id: strikeId, user_id: id },
      { reason, case_id },
      { new: true }
    );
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

router.delete('/:id/strikes/:strikeId', authenticate, requirePermission('moderation.agent'), async (req: AuthRequest, res: Response) => {
  try {
    const { id, strikeId } = req.params;
    const StrikeModel = await getSafetyStrikeModel();
    await StrikeModel.deleteOne({ _id: strikeId, user_id: id });
    res.json({ message: 'Strike deleted' });
  } catch (error) {
    console.error('Delete strike error:', error);
    res.status(500).json({ error: 'Failed to delete strike' });
  }
});

router.put('/:id/suspend', authenticate, requirePermission('moderation.agent'), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;
    const AccountModel = await getAccountModel();
    const SessionModel = await getSessionModel();

    const account = await AccountModel.findById(id).lean() as { email?: string } | null;
    if (!account) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    await AccountModel.findByIdAndUpdate(id, { disabled: true });
    await SessionModel.deleteMany({ user_id: id });

    if (account.email) {
      const userStrikes = await (await import('../models/revolt')).getSafetyStrikeModel().countDocuments({ user_id: id });
      await sendSuspendEmail(account.email, userStrikes);
    }

    res.json({ message: 'User suspended', reason });
  } catch (error) {
    console.error('Suspend error:', error);
    res.status(500).json({ error: 'Failed to suspend user' });
  }
});

router.put('/:id/unsuspend', authenticate, requirePermission('moderation.agent'), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const AccountModel = await getAccountModel();

    const account = await AccountModel.findByIdAndUpdate(
      id,
      { disabled: false },
      { new: true }
    );

    if (!account) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    res.json({ message: 'User unsuspended' });
  } catch (error) {
    console.error('Unsuspend error:', error);
    res.status(500).json({ error: 'Failed to unsuspend user' });
  }
});

router.put('/:id/verify', authenticate, requirePermission('moderation.agent'), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { verified = true } = req.body as VerifyBody;
    const AccountModel = await getAccountModel();

    const account = await AccountModel.findByIdAndUpdate(
      id,
      { verification: { status: verified ? 'Verified' : 'Pending' } },
      { new: true }
    );

    if (!account) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    res.json({ message: verified ? 'User verified' : 'User unverified', verification: account.verification });
  } catch (error) {
    console.error('Verify error:', error);
    res.status(500).json({ error: 'Failed to verify user' });
  }
});

export default router;