import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { userHookFactory } from "./user.hooks";
import mongoose, { HydratedDocument, ObjectId } from "mongoose";
import { Permission } from "./permission.schema";

export type UserDocument = HydratedDocument<User>;

@Schema()
export class Role {
    @Prop()
    name: string;

    @Prop()
    description: string;

    @Prop({ type: [mongoose.Schema.Types.ObjectId], ref: 'Permission'})
    permissions: Permission[];
}

export const RoleSchema = SchemaFactory.createForClass(Role);

@Schema()
export class User {
    _id: ObjectId;
    
    @Prop({ required: true })
    name: string;

    @Prop({ required: true })
    last_name: string;

    @Prop({ required: true, unique: true })
    email: string;

    @Prop({ required: true })
    password: string;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Role' })
    role: Role;
}

export const UserSchema = SchemaFactory.createForClass(User);
userHookFactory();