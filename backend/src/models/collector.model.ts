import { Document, Schema, model } from 'mongoose';

export interface ICollector extends Document {
  application_id?: any;
  user_id?: any;
  email?: string;
  status: 'approved' | 'pending' | 'suspended' | 'rejected';
  active_status?: 'online' | 'offline' | 'on_job';
  current_location?: { type: 'Point'; coordinates: number[] };
  last_active?: Date;
  rating?: number;
  total_collections?: number;
  total_earnings?: number;
  vehicle_type?: string;
  vehicle_registration?: string;
  materials_collected?: string[];
  service_areas?: string[];
  created_at?: Date;
  updated_at?: Date;
}

const CollectorSchema = new Schema<ICollector>({
  application_id: { type: Schema.Types.ObjectId, ref: 'collector_applications' },
  user_id: { type: Schema.Types.ObjectId, ref: 'User', unique: false },
  email: { type: String, unique: true, sparse: true },
  status: { type: String, enum: ['approved', 'pending', 'suspended', 'rejected'], default: 'pending' },
  active_status: { type: String, enum: ['online', 'offline', 'on_job'], default: 'offline' },
  current_location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], default: [0, 0] }
  },
  last_active: { type: Date },
  rating: { type: Number, default: 0 },
  total_collections: { type: Number, default: 0 },
  total_earnings: { type: Number, default: 0 },
  vehicle_type: { type: String },
  vehicle_registration: { type: String },
  materials_collected: { type: [String] },
  service_areas: { type: [String] },
  created_at: { type: Date, default: () => new Date() },
  updated_at: { type: Date, default: () => new Date() }
});

CollectorSchema.index({ current_location: '2dsphere' });

CollectorSchema.pre('save', function (next) {
  (this as any).updated_at = new Date();
  if (!(this as any).created_at) (this as any).created_at = new Date();
  next();
});

export default model<ICollector>('Collector', CollectorSchema);
