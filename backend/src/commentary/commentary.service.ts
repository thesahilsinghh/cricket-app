import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import {
  Commentary,
  CommentaryDocument,
  CommentaryEvent,
} from "./schemas/commentary.schema";
import { AddCommentaryEventDto } from "./dto/create-commentary.dto";

@Injectable()
export class CommentaryService {
  constructor(
    @InjectModel(Commentary.name)
    private commentaryModel: Model<CommentaryDocument>
  ) {}

  async createOrUpdate(
    matchId: string,
    eventDto: AddCommentaryEventDto
  ): Promise<Commentary> {
    const event: CommentaryEvent = {
      ...eventDto,
      timestamp: new Date(),
    };
    console.log(matchId);
    const commentary = await this.commentaryModel.findOneAndUpdate(
      { matchId },
      { $push: { events: event }, $set: { updatedAt: new Date() } },
      { upsert: true, new: true }
    );

    return commentary;
  }

  async findByMatch(matchId: string): Promise<Commentary> {
    return this.commentaryModel.findOne({ matchId }).exec();
  }
}
