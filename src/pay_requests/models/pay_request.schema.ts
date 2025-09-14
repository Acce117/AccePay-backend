import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument, ObjectId } from "mongoose";

export type PayRequestDocument = HydratedDocument<PayRequest>;

@Schema()
export class PayRequest {
    @Prop()
    amount: number;

    @Prop()
    method: string;

    @Prop({ default: 'pendent' })
    status: 'pendent' | 'accepted' | 'rejected';

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User' })
    user: ObjectId;
}


export const PayRequestSchema = SchemaFactory.createForClass(PayRequest);
