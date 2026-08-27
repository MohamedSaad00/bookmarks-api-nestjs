import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Bookmark extends Document {
  @Prop({ required: true })
  title: string;

  @Prop()
  url: string;

  @Prop()
  userId: string;
}

export const BookmarkSchema = SchemaFactory.createForClass(Bookmark);