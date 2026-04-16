import mongoose, { Document } from 'mongoose';
export declare enum Role {
    ADMIN = "Admin",
    MANAGER = "Manager",
    USER = "User"
}
export declare enum Status {
    ACTIVE = "Active",
    INACTIVE = "Inactive"
}
export interface IUser extends Document {
    name: string;
    email: string;
    password?: string;
    role: Role;
    status: Status;
    createdAt: Date;
    updatedAt: Date;
    createdBy?: mongoose.Types.ObjectId;
    updatedBy?: mongoose.Types.ObjectId;
}
declare const _default: mongoose.Model<IUser, {}, {}, {}, mongoose.Document<unknown, {}, IUser, {}, mongoose.DefaultSchemaOptions> & IUser & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IUser>;
export default _default;
//# sourceMappingURL=User.d.ts.map