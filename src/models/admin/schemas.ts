import { Schema } from 'mongoose';
import { useDb } from '../../config';

export const ChangelogSchema = new Schema(
  {
    _id: { type: String, required: true },
    userEmail: { type: String, required: true },
    object: {
      type: { type: String, enum: ['Server', 'Bot', 'User', 'Case'], required: true },
      id: { type: String, required: true },
    },
    type: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { collection: 'changelog' }
);

export function getChangelogModel() {
  const conn = useDb('revolt_admin');
  return conn.models.Changelog || conn.model('Changelog', ChangelogSchema);
}