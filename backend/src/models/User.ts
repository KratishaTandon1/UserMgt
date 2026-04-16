import mongoose, { Document, Schema } from 'mongoose';

export enum Role {
  ADMIN = 'Admin',
  MANAGER = 'Manager',
  USER = 'User'
}

export enum Status {
  ACTIVE = 'Active',
  INACTIVE = 'Inactive'
}

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string; // Optional because we might not send it to client
  role: Role;
  status: Status;
  createdAt: Date;
  updatedAt: Date;
  createdBy?: mongoose.Types.ObjectId;
  updatedBy?: mongoose.Types.ObjectId;
}

const UserSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: Object.values(Role), default: Role.USER },
  status: { type: String, enum: Object.values(Status), default: Status.ACTIVE },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
  updatedBy: { type: Schema.Types.ObjectId, ref: 'User' }
}, {
  timestamps: true 
});

// Remove password from JSON response
UserSchema.methods.toJSON = function() {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

export default mongoose.model<IUser>('User', UserSchema);
