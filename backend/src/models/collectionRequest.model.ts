import { Document, Schema, model } from 'mongoose';

export interface ICollectionRequest extends Document {
  user_id: any;
  collector_id?: any;
  dropoff_point_id?: any;
  materials: string[];
  material_notes?: string;
  pickup_location: { type: 'Point'; coordinates: number[] };
  pickup_address: string;
  photo_url?: string;
  estimated_weight?: number;
  pickup_date?: Date;
  pickup_time?: string;
  status: 'pending' | 'assigned' | 'en_route' | 'completed' | 'cancelled';
  notes?: string;
  accepted_at?: Date;
  declined_at?: Date;
  completed_at?: Date;
  created_at?: Date;
  updated_at?: Date;
}

const CollectionRequestSchema = new Schema<ICollectionRequest>({
  user_id: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  collector_id: { type: Schema.Types.ObjectId, ref: 'Collector', index: true },
  dropoff_point_id: { type: Schema.Types.ObjectId, ref: 'DropoffPoint' },
  materials: { type: [String], required: true },
  material_notes: { type: String },
  pickup_location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true }
  },
  pickup_address: { type: String },
  photo_url: { type: String },
  estimated_weight: { type: Number },
  pickup_date: { type: Date },
  pickup_time: { type: String },
  status: { type: String, enum: ['pending', 'assigned', 'en_route', 'completed', 'cancelled'], default: 'pending', index: true },
  notes: { type: String },
  accepted_at: { type: Date },
  declined_at: { type: Date },
  completed_at: { type: Date },
  created_at: { type: Date, default: () => new Date() },
  updated_at: { type: Date, default: () => new Date() }
});

CollectionRequestSchema.index({ pickup_location: '2dsphere' });
CollectionRequestSchema.index({ created_at: -1 });

CollectionRequestSchema.pre('save', function (next) {
  (this as any).updated_at = new Date();
  if (!(this as any).created_at) (this as any).created_at = new Date();
  next();
});

export default model<ICollectionRequest>('CollectionRequest', CollectionRequestSchema);
