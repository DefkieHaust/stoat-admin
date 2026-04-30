import nodemailer from 'nodemailer';
import { config } from '../config';

let transporter: nodemailer.Transporter | null = null;

function getTransporter(): nodemailer.Transporter | null {
  if (!config.smtp.host) {
    console.log('[Email] SMTP not configured, skipping email');
    return null;
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.port === 465,
      auth: {
        user: config.smtp.user,
        pass: config.smtp.pass,
      },
    });
  }
  return transporter;
}

function formatTemplate(template: string, data: { count?: number; reason?: string }): string {
  return template
    .replace('{count}', String(data.count || ''))
    .replace('{reason}', data.reason || '');
}

export async function sendEmail(
  to: string,
  subject: string,
  body: string
): Promise<boolean> {
  const transport = getTransporter();
  if (!transport) {
    return false;
  }

  try {
    await transport.sendMail({
      from: config.smtp.from,
      to,
      subject,
      text: body,
    });
    console.log(`[Email] Sent to ${to}: ${subject}`);
    return true;
  } catch (error) {
    console.error('[Email] Failed to send:', error);
    return false;
  }
}

export async function sendStrikeEmail(
  to: string,
  count: number,
  reason: string
): Promise<boolean> {
  const body = formatTemplate(config.emailTemplates.strike, { count, reason });
  return sendEmail(to, 'Strike Notice', body);
}

export async function sendSuspendEmail(
  to: string,
  count: number
): Promise<boolean> {
  const body = formatTemplate(config.emailTemplates.suspend, { count });
  return sendEmail(to, 'Account Suspended', body);
}