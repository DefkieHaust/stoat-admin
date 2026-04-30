import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getPersonModel, getRoleModel } from '../models/hr';
import { config } from '../config';
import { authenticate, AuthRequest } from '../middleware';

const router = Router();

interface LoginBody {
  username: string;
  password: string;
}

router.post('/login', async (req: Request<unknown, unknown, LoginBody>, res: Response) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      res.status(400).json({ error: 'Username and password required' });
      return;
    }

    const PersonModel = await getPersonModel();
    const RoleModel = await getRoleModel();

    const person = await PersonModel.findOne({ email: username });

    if (!person) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const isValid = await bcrypt.compare(password, person.password);
    if (!isValid) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const roles = await RoleModel.find({ _id: { $in: person.roles } });
    const permissions: string[] = [];
    for (const role of roles) {
      permissions.push(...(role as unknown as { permissions: string[] }).permissions);
    }

    const token = jwt.sign({ userId: person._id, email: person.email, permissions }, config.jwtSecret, { expiresIn: '2h' });

    res.json({ token, user: { id: person._id, name: person.name, email: person.email, status: person.status, permissions } });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/logout', (_req: Request, res: Response) => {
  res.json({ message: 'Logged out successfully' });
});

router.get('/me', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Not authenticated' });
      return;
    }

    const PersonModel = await getPersonModel();
    const RoleModel = await getRoleModel();

    const person = await PersonModel.findOne({ email: req.user.email });
    if (!person) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    const roles = await RoleModel.find({ _id: { $in: person.roles } });
    const permissions: string[] = [];
    for (const role of roles) {
      permissions.push(...(role as unknown as { permissions: string[] }).permissions);
    }

    res.json({ id: person._id, name: person.name, email: person.email, status: person.status, positions: person.positions, roles: person.roles, permissions });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;