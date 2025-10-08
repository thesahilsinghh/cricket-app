import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type MatchDocument = Match & Document;

@Schema()
export class Match {
  @Prop({ required: true, unique: true })
  id: string;

  @Prop({ required: true })
  team1Id: string;

  @Prop({ required: true })
  team2Id: string;

  @Prop({ required: true })
  venueId: string;

  @Prop({ required: true, default: 3 })
  totalOvers: number;

  @Prop({ default: "scheduled" })
  status: string;

  @Prop({ default: false })
  isLive: boolean;

  @Prop({ default: 1 })
  currentInnings: number;

  @Prop({ type: Object, default: {} })
  team1Score: {
    runs: number;
    wickets: number;
    overs: number;
    balls: number;
  };

  @Prop({ type: Object, default: {} })
  team2Score: {
    runs: number;
    wickets: number;
    overs: number;
    balls: number;
  };

  @Prop()
  currentBatsman1: string;

  @Prop()
  currentBatsman2: string;

  @Prop()
  currentBowler: string;

  @Prop()
  striker: string;

  @Prop()
  winner: string;

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const MatchSchema = SchemaFactory.createForClass(Match);
