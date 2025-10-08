import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { CommentaryService } from "./commentary.service";
import { CommentaryGateway } from "./commentary.gateway";
import { Commentary, CommentarySchema } from "./schemas/commentary.schema";
import { CounterModule } from "../counter/counter.module";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Commentary.name, schema: CommentarySchema },
    ]),
    CounterModule,
  ],
  providers: [CommentaryService, CommentaryGateway],
  exports: [CommentaryService, CommentaryGateway],
})
export class CommentaryModule {}
