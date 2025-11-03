import { Document, Schema, model } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  phone?: string;
  password: string;
  role: 'citizen' | 'collector' | 'admin';
  otp?: string;
  otp_expires?: Date;
  created_at?: Date;
  updated_at?: Date;
}

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, index: true },
  phone: { type: String, index: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['citizen', 'collector', 'admin'], default: 'citizen' },
  otp: { type: String },
  otp_expires: { type: Date },
  created_at: { type: Date, default: () => new Date() },
  updated_at: { type: Date, default: () => new Date() }
});

UserSchema.pre('save', function (next) {
  // update timestamps
  (this as any).updated_at = new Date();
  if (!(this as any).created_at) (this as any).created_at = new Date();
  next();
});

export default model<IUser>('User', UserSchema);
