import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";

export type CommentDocument = HydratedDocument<Comment>;

@Schema({timestamps: true})
export class Comment{
    @Prop()
    post_id: string;

    @Prop({ type: Types.ObjectId, ref: 'User', required: true })
    user_id: string;    

    @Prop()
    content: string;

    @Prop({type: [String], default: []})
    image: string[];

    @Prop({type: [String], default: []})
    likes: String[]

    @Prop({ default: false })
    toxic: Boolean;
}

export const CommentSchema = SchemaFactory.createForClass(Comment)