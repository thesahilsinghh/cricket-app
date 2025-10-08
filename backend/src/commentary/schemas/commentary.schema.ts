import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export interface CommentaryEvent {
  innings: number;
  over: number;
  ball: number;
  eventType: string;
  runs: number;
  batsmanId: string;
  bowlerId: string;
  description?: string;
  timestamp: Date;
}

export type CommentaryDocument = Commentary & Document;

@Schema()
export class Commentary {
  @Prop({ required: true, unique: true })
  matchId: string;

  @Prop({ type: Array, default: [] })
  events: CommentaryEvent[];

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const CommentarySchema = SchemaFactory.createForClass(Commentary);
