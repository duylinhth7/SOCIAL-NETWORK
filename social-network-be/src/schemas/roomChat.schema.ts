import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";

export type RoomChatDocument = HydratedDocument<RoomChat>;

@Schema({ timestamps: true })
export class RoomChat {
  @Prop()
  title: string;

  @Prop()
  avatar: string;

  @Prop({ enum: ['private', 'group'], default: 'private' })
  typeRoom: string;

  @Prop({ default: 'active' })
  status: string;

  @Prop({
    type: [
      {
        user_id: { type: String, ref: 'User', required: true },
        role: { type: String, enum: ['admin', 'member'], default: 'member' },
      },
    ],
    _id: false,
  })
  users: { user_id: Types.ObjectId; role: string }[];
}

export const RoomChatSchema = SchemaFactory.createForClass(RoomChat);
