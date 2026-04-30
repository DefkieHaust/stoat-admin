import dotenv from 'dotenv';
import crypto from 'crypto';
import mongoose from 'mongoose';

dotenv.config();

export const config = {
  host: process.env.HOST || '0.0.0.0',
  port: parseInt(process.env.PORT || '3001', 10),
  publicUrl: process.env.PUBLIC_URL || null,
  mongodbUri: process.env.MONGODB_URI || 'mongodb://localhost:27017',
  jwtSecret: process.env.JWT_SECRET || crypto.randomBytes(32).toString('hex'),

  // Strike automation
  strikesSuspendThreshold: parseInt(process.env.STRIKES_SUSPEND_THRESHOLD || '3', 10),

  // SMTP configuration
  smtp: {
    host: process.env.SMTP_HOST || '',
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    from: process.env.SMTP_FROM || 'noreply@stoat.admin',
  },

  // Email templates (placeholders: {count}, {reason})
  emailTemplates: {
    strike: process.env.SMTP_TEMPLATE_STRIKE || 'Your account has received a strike ({count}). Reason: {reason}',
    suspend: process.env.SMTP_TEMPLATE_SUSPEND || 'Your account has been suspended after {count} strikes.',
  },
};

export const DatabaseNames = {
  revolt: 'revolt',
  revolt_hr: 'revolt_hr',
  revolt_admin: 'revolt_admin',
} as const;

export type DatabaseName = keyof typeof DatabaseNames;

const connections: Map<string, mongoose.Connection> = new Map();

export async function connectDatabases(): Promise<void> {
  console.log('Connecting to MongoDB...');
  for (const db of Object.values(DatabaseNames)) {
    const conn = mongoose.createConnection();
    await conn.openUri(`${config.mongodbUri}/${db}?directConnection=true`);
    connections.set(db, conn);
    console.log(`Connected to ${db}`);
  }
}

export function useDb(name: DatabaseName): mongoose.Connection {
  const conn = connections.get(DatabaseNames[name]);
  if (!conn) throw new Error(`Database ${name} not connected`);
  return conn;
}