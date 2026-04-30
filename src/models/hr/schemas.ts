import { Schema } from 'mongoose';
import { useDb } from '../../config';

export const PersonSchema = new Schema(
  {
    _id: { type: String, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    status: { type: String, enum: ['Active', 'Pending', 'Inactive', 'Retired'], default: 'Pending' },
    positions: [{ type: String }],
    roles: [{ type: String }],
    approvalRequest: { reason: { type: String }, requestee: { type: String } },
    notes: { type: String },
  },
  { collection: 'people' }
);

export const PositionSchema = new Schema(
  {
    _id: { type: String, required: true },
    title: { type: String, required: true },
    roles: [{ type: String }],
    color: { type: String },
  },
  { collection: 'positions' }
);

export const RoleSchema = new Schema(
  {
    _id: { type: String, required: true },
    name: { type: String, required: true },
    permissions: [{ type: String }],
    color: { type: String },
  },
  { collection: 'roles' }
);

export function getPersonModel() {
  const conn = useDb('revolt_hr');
  return conn.models.Person || conn.model('Person', PersonSchema);
}

export function getPositionModel() {
  const conn = useDb('revolt_hr');
  return conn.models.Position || conn.model('Position', PositionSchema);
}

export function getRoleModel() {
  const conn = useDb('revolt_hr');
  return conn.models.Role || conn.model('Role', RoleSchema);
}