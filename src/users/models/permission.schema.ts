import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type PermissionDocument = HydratedDocument<Permission>;

@Schema()
export class Permission {
    @Prop()
    code: string;

    @Prop()
    module: string;

    @Prop()
    controller: string;

    @Prop()
    action: string;

    @Prop()
    enabled: string;
}

export const PermissionSchema = SchemaFactory.createForClass(Permission);