import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type PlayerDocument = Player & Document;

@Schema()
export class Player {
  @Prop({ required: true, unique: true })
  id: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  teamId: string;

  @Prop({
    required: true,
    enum: ["batsman", "bowler", "allrounder", "wicketkeeper"],
  })
  role: string;

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const PlayerSchema = SchemaFactory.createForClass(Player);
