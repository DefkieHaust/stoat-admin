import { Schema } from 'mongoose';
import { useDb, DatabaseNames } from '../../config';

export const AccountSchema = new Schema(
  {
    _id: { type: String, required: true },
    email: { type: String, required: true },
    email_normalised: { type: String, required: true },
    verification: { status: { type: String, enum: ['Verified', 'Pending', 'Moving'], default: 'Verified' } },
    deletion: { status: { type: String }, after: { type: String } },
    lockout: { attempts: { type: Number, default: 0 }, expiry: { type: String } },
    mfa: {
      totp_token: { status: { type: String, enum: ['Disabled', 'Pending', 'Enabled'], default: 'Disabled' } },
      recovery_codes: [{ type: String }],
    },
    disabled: { type: Boolean, default: false },
    spam: { type: Boolean, default: false },
  },
  { _id: false, collection: 'accounts' }
);

export const SafetyStrikeSchema = new Schema(
  {
    _id: { type: String, required: true },
    user_id: { type: String, required: true },
    reason: { type: String, required: true },
    case_id: { type: String },
    type: { type: String, enum: ['strike', 'suspension', 'ban'], default: 'strike' },
  },
  { collection: 'safety_strikes' }
);

export const SafetyCaseSchema = new Schema(
  {
    _id: { type: String, required: true },
    title: { type: String, required: true },
    notes: { type: String },
    author: { type: String, required: true },
    status: { type: String, enum: ['Open', 'Closed'], default: 'Open' },
    category: [{ type: String }],
    closed_at: { type: Date },
  },
  { collection: 'safety_cases' }
);

export const SafetyReportSchema = new Schema(
  {
    _id: { type: String, required: true },
    author_id: { type: String, required: true },
    content: {
      _type: { type: String, enum: ['Message', 'Server', 'User'], required: true },
      id: { type: String, required: true },
      channel_id: { type: String },
      server_id: { type: String },
    },
    additional_context: { type: String },
    case_id: { type: String },
    status: { type: String, enum: ['Created', 'Rejected', 'Resolved'], default: 'Created' },
    closed_at: { type: String },
    rejection_reason: { type: String },
  },
  { collection: 'safety_reports' }
);

export const SafetySnapshotSchema = new Schema(
  {
    _id: { type: String, required: true },
    report_id: { type: String, required: true },
    content: { type: Schema.Types.Mixed, required: true },
  },
  { collection: 'safety_snapshots' }
);

export function getAccountModel() {
  const conn = useDb('revolt');
  return conn.models.Account || conn.model('Account', AccountSchema);
}

export function getSafetyStrikeModel() {
  const conn = useDb('revolt');
  return conn.models.SafetyStrike || conn.model('SafetyStrike', SafetyStrikeSchema);
}

export function getSafetyCaseModel() {
  const conn = useDb('revolt');
  return conn.models.SafetyCase || conn.model('SafetyCase', SafetyCaseSchema);
}

export function getSafetyReportModel() {
  const conn = useDb('revolt');
  return conn.models.SafetyReport || conn.model('SafetyReport', SafetyReportSchema);
}

export function getSafetySnapshotModel() {
  const conn = useDb('revolt');
  return conn.models.SafetySnapshot || conn.model('SafetySnapshot', SafetySnapshotSchema);
}

export const ServerSchema = new Schema(
  {
    _id: { type: String, required: true },
    name: { type: String, required: true },
    description: { type: String },
    owner: { type: String, required: true },
    icon: { type: String },
    banner: { type: String },
    category_id: { type: String },
    flags: { type: Number, default: 0 },
    nsfw: { type: Boolean, default: false },
  },
  { collection: 'servers' }
);

export const ChannelSchema = new Schema(
  {
    _id: { type: String, required: true },
    channel_type: { type: String, enum: ['DirectMessage', 'Group', 'TextChannel', 'VoiceChannel'], required: true },
    recipients: [{ type: String }],
    active_irc: { type: Boolean },
    last_message: { type: String },
  },
  { collection: 'channels' }
);

export const MessageSchema = new Schema(
  { _id: { type: String, required: true },
    nonce: { type: String },
    channel: { type: String, required: true },
    author: { type: String, required: true },
    content: { type: String },
    embeds: [{ _id: { type: String }, type: { type: String, enum: ['Website', 'Image', 'Text', 'Video', 'None'], default: 'None' }, title: { type: String }, description: { type: String }, url: { type: String }, image: { type: String }, colour: { type: String } }]
  },
  { collection: 'messages' }
);

export const SessionSchema = new Schema(
  {
    _id: { type: String, required: true },
    last_seen: { type: String },
    name: { type: String },
    token: { type: String },
    user_id: { type: String, required: true },
  },
  { collection: 'sessions' }
);

export function getServerModel() {
  const conn = useDb('revolt');
  return conn.models.Server || conn.model('Server', ServerSchema);
}

export function getChannelModel() {
  const conn = useDb('revolt');
  return conn.models.Channel || conn.model('Channel', ChannelSchema);
}

export function getMessageModel() {
  const conn = useDb('revolt');
  return conn.models.Message || conn.model('Message', MessageSchema);
}

export function getSessionModel() {
  const conn = useDb('revolt');
  return conn.models.Session || conn.model('Session', SessionSchema);
}