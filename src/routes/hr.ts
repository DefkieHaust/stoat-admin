import { Router, Response } from 'express';
import { authenticate, AuthRequest, requirePermission } from '../middleware';
import { getPersonModel, getPositionModel, getRoleModel } from '../models/hr';
import { generateId } from '../utils';
import bcrypt from 'bcryptjs';

const router = Router();

router.get('/people', authenticate, requirePermission('hr.people.create'), async (_req: AuthRequest, res: Response) => {
  try {
    const PersonModel = await getPersonModel();
    const people = await PersonModel.find().limit(100).lean();
    res.json(people);
  } catch (error) {
    console.error('List people error:', error);
    res.status(500).json({ error: 'Failed to fetch people' });
  }
});

router.post('/people', authenticate, requirePermission('hr.people.create'), async (req: AuthRequest, res: Response) => {
  try {
    const { name, email, password, positions, roles, notes } = req.body;
    const PersonModel = await getPersonModel();
    const hashedPassword = await bcrypt.hash(password, 10);

    const person = await PersonModel.create({
      _id: generateId(),
      name,
      email,
      password: hashedPassword,
      positions: positions || [],
      roles: roles || [],
      notes,
      status: 'Pending',
    });

    res.json(person);
  } catch (error) {
    console.error('Create person error:', error);
    res.status(500).json({ error: 'Failed to create person' });
  }
});

router.get('/people/:id', authenticate, requirePermission('hr.people.create'), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const PersonModel = await getPersonModel();
    const person = await PersonModel.findById(id).lean();
    if (!person) {
      res.status(404).json({ error: 'Person not found' });
      return;
    }
    res.json(person);
  } catch (error) {
    console.error('Get person error:', error);
    res.status(500).json({ error: 'Failed to fetch person' });
  }
});

router.put('/people/:id', authenticate, requirePermission('hr.people.create'), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { name, email, status, positions, roles, notes } = req.body;
    const PersonModel = await getPersonModel();

    const person = await PersonModel.findByIdAndUpdate(
      id,
      { name, email, status, positions, roles, notes },
      { new: true }
    );

    if (!person) {
      res.status(404).json({ error: 'Person not found' });
      return;
    }
    res.json(person);
  } catch (error) {
    console.error('Update person error:', error);
    res.status(500).json({ error: 'Failed to update person' });
  }
});

router.delete('/people/:id', authenticate, requirePermission('hr.people.create'), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const PersonModel = await getPersonModel();
    const person = await PersonModel.findByIdAndDelete(id);
    if (!person) {
      res.status(404).json({ error: 'Person not found' });
      return;
    }
    res.json({ message: 'Person deleted' });
  } catch (error) {
    console.error('Delete person error:', error);
    res.status(500).json({ error: 'Failed to delete person' });
  }
});

router.post('/people/:id/approve', authenticate, requirePermission('hr.people.approve'), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;
    const PersonModel = await getPersonModel();

    const person = await PersonModel.findByIdAndUpdate(
      id,
      { status: 'Active', approvalRequest: undefined },
      { new: true }
    );

    if (!person) {
      res.status(404).json({ error: 'Person not found' });
      return;
    }
    res.json({ message: 'Person approved', person });
  } catch (error) {
    console.error('Approve person error:', error);
    res.status(500).json({ error: 'Failed to approve person' });
  }
});

router.get('/positions', authenticate, requirePermission('hr.people.create'), async (_req: AuthRequest, res: Response) => {
  try {
    const PositionModel = await getPositionModel();
    const positions = await PositionModel.find().lean();
    res.json(positions);
  } catch (error) {
    console.error('List positions error:', error);
    res.status(500).json({ error: 'Failed to fetch positions' });
  }
});

router.post('/positions', authenticate, requirePermission('hr.people.create'), async (req: AuthRequest, res: Response) => {
  try {
    const { title, roles, color } = req.body;
    const PositionModel = await getPositionModel();

    const position = await PositionModel.create({
      _id: generateId(),
      title,
      roles: roles || [],
      color,
    });

    res.json(position);
  } catch (error) {
    console.error('Create position error:', error);
    res.status(500).json({ error: 'Failed to create position' });
  }
});

router.get('/roles', authenticate, requirePermission('hr.people.create'), async (_req: AuthRequest, res: Response) => {
  try {
    const RoleModel = await getRoleModel();
    const roles = await RoleModel.find().lean();
    res.json(roles);
  } catch (error) {
    console.error('List roles error:', error);
    res.status(500).json({ error: 'Failed to fetch roles' });
  }
});

export default router;