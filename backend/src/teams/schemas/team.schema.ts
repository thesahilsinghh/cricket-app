import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type TeamDocument = Team & Document;

@Schema()
export class Team {
  @Prop({ required: true, unique: true })
  id: string;

  @Prop({ required: true })
  name: string;

  @Prop()
  logo: string;

  @Prop({ type: [String], default: [] })
  players: string[];

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const TeamSchema = SchemaFactory.createForClass(Team);
