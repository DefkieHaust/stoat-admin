import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import swaggerUi from 'swagger-ui-express';
import fs from 'fs';
import path from 'path';
import YAML from 'yaml';

import { config, connectDatabases, useDb, DatabaseNames } from './config';
import { getPersonModel, getRoleModel } from './models/hr';
import { generateId, generateRandomPassword } from './utils';

import authRoutes from './routes/auth';
import usersRoutes from './routes/users';
import serversRoutes from './routes/servers';
import strikesRoutes from './routes/strikes';
import reportsRoutes from './routes/reports';
import casesRoutes from './routes/cases';
import hrRoutes from './routes/hr';
import searchRoutes from './routes/search';
import changelogRoutes from './routes/changelog';

const app = express();

const openApiSpec = YAML.parse(fs.readFileSync(path.join(__dirname, '../openapi.yaml'), 'utf8'));

if (config.publicUrl) {
  openApiSpec.servers = [{ url: config.publicUrl, description: 'Production server' }];
}

app.use(cors());
app.use(express.json());

app.get('/api/config', (_req, res) => {
  res.json({ publicUrl: config.publicUrl });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/servers', serversRoutes);
app.use('/api/strikes', strikesRoutes);
app.use('/api/reports', reportsRoutes);
app.use('/api/cases', casesRoutes);
app.use('/api/hr', hrRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/changelog', changelogRoutes);

const frontendPath = path.join(__dirname, './frontend');
app.use(express.static(frontendPath));

app.get('*', (_req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

app.use('/api-docs', swaggerUi.serve as unknown as express.RequestHandler, swaggerUi.setup(openApiSpec) as express.RequestHandler);

app.get('/api-docs.json', (_req, res) => {
  res.json(openApiSpec);
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

async function initAdminUser(): Promise<void> {
  const PersonModel = await getPersonModel();
  const RoleModel = await getRoleModel();

  const adminEmail = 'admin@stoat.admin';

  let adminPerson = await PersonModel.findOne({ email: adminEmail });

  if (!adminPerson) {
    const adminPassword = generateRandomPassword(32);
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    let adminRole = await RoleModel.findOne({ name: 'Admin' });
    if (!adminRole) {
      adminRole = await RoleModel.create({
        _id: generateId(),
        name: 'Admin',
        permissions: ['*'],
      });
    }

    adminPerson = await PersonModel.create({
      _id: generateId(),
      name: 'Admin',
      email: adminEmail,
      password: hashedPassword,
      status: 'Active',
      positions: [],
      roles: [adminRole._id],
    });

    console.log('========================================');
    console.log('  ADMIN USER CREATED');
    console.log('========================================');
    console.log(`  Email:    ${adminEmail}`);
    console.log(`  Password: ${adminPassword}`);
    console.log('========================================');
    console.log('  Please save this password securely!');
    console.log('========================================');
  } else {
    console.log('Admin user already exists');
  }
}

async function start(): Promise<void> {
  try {
    await connectDatabases();

    await initAdminUser();

    app.listen(config.port, config.host, () => {
      console.log(`Server running on http://${config.host}:${config.port}`);
      console.log(`API Docs: http://${config.host}:${config.port}/api-docs`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

start();