import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";
import { TeamsModule } from "./teams/teams.module";
import { PlayersModule } from "./players/players.module";
import { VenuesModule } from "./venues/venues.module";
import { MatchesModule } from "./matches/matches.module";
import { CommentaryModule } from "./commentary/commentary.module";
import { CounterModule } from "./counter/counter.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRoot(
      process.env.MONGODB_URI || "mongodb://localhost:27017/cricket-scoreboard"
    ),
    CounterModule,
    TeamsModule,
    PlayersModule,
    VenuesModule,
    MatchesModule,
    CommentaryModule,
  ],
})
export class AppModule {}
