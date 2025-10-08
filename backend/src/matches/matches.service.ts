import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Match, MatchDocument } from "./schemas/match.schema";
import {
  CreateMatchDto,
  UpdateMatchDto,
  RecordBallDto,
} from "./dto/create-match.dto";
import { CounterService } from "../counter/counter.service";

@Injectable()
export class MatchesService {
  constructor(
    @InjectModel(Match.name) private matchModel: Model<MatchDocument>,
    private counterService: CounterService
  ) {}

  async create(createMatchDto: CreateMatchDto): Promise<Match> {
    const id = await this.counterService.getNextSequence("matches");
    const createdMatch = new this.matchModel({
      ...createMatchDto,
      id,
      totalOvers: createMatchDto.totalOvers || 3,
      team1Score: { runs: 0, wickets: 0, overs: 0, balls: 0 },
      team2Score: { runs: 0, wickets: 0, overs: 0, balls: 0 },
    });
    return createdMatch.save();
  }

  async findAll(): Promise<Match[]> {
    return this.matchModel.find().exec();
  }

  async findOne(id: string): Promise<Match> {
    return this.matchModel.findOne({ id }).exec();
  }

  async update(id: string, updateMatchDto: UpdateMatchDto): Promise<Match> {
    return this.matchModel
      .findOneAndUpdate(
        { id },
        { ...updateMatchDto, updatedAt: new Date() },
        { new: true }
      )
      .exec();
  }

  async remove(id: string): Promise<Match | null> {
    return this.matchModel
      .findOneAndDelete({ id })
      .exec() as unknown as Promise<Match | null>;
  }

  async startMatch(
    id: string,
    data: {
      currentBatsman1: string;
      currentBatsman2: string;
      currentBowler: string;
      striker: string;
    }
  ): Promise<Match> {
    return this.matchModel
      .findOneAndUpdate(
        { id },
        {
          status: "live",
          isLive: true,
          ...data,
          updatedAt: new Date(),
        },
        { new: true }
      )
      .exec();
  }

  async recordBall(id: string, ballData: RecordBallDto): Promise<Match> {
    const match = await this.findOne(id);
    if (!match) {
      throw new Error("Match not found");
    }

    const isFirstInnings = match.currentInnings === 1;
    const scoreKey = isFirstInnings ? "team1Score" : "team2Score";
    const currentScore = match[scoreKey];

    let runs = 0;
    let wickets = currentScore.wickets;
    let balls = currentScore.balls;
    let overs = currentScore.overs;

    // Handle different ball types
    if (ballData.eventType === "W") {
      wickets += 1;
      balls += 1;
    } else if (ballData.eventType === "NB" || ballData.eventType === "WD") {
      runs = currentScore.runs + ballData.runs + 1;
      // No ball count increment for extras
    } else {
      runs = currentScore.runs + ballData.runs;
      balls += 1;
    }

    // Update overs (6 valid balls = 1 over)
    if (balls >= 6) {
      overs += 1;
      balls = 0;
    }

    const updates: any = {
      [scoreKey]: {
        runs: runs || currentScore.runs,
        wickets,
        overs,
        balls,
      },
      updatedAt: new Date(),
    };

    // Check if innings should end
    const totalBallsInInnings = overs * 6 + balls;
    const maxBalls = match.totalOvers * 6;

    if (wickets >= 10 || totalBallsInInnings >= maxBalls) {
      if (match.currentInnings === 1) {
        updates.currentInnings = 2;
        updates.status = "innings-break";
      } else {
        updates.status = "completed";
        // Determine winner
        const team1Total = match.team1Score.runs;
        const team2Total = runs || currentScore.runs;
        updates.winner =
          team2Total > team1Total
            ? match.team2Id
            : team1Total > team2Total
              ? match.team1Id
              : "tie";
      }
    }

    return this.matchModel
      .findOneAndUpdate({ id }, updates, { new: true })
      .exec();
  }

  async updatePlayers(
    id: string,
    data: {
      currentBatsman1?: string;
      currentBatsman2?: string;
      currentBowler?: string;
      striker?: string;
    }
  ): Promise<Match> {
    return this.matchModel
      .findOneAndUpdate(
        { id },
        { ...data, updatedAt: new Date() },
        { new: true }
      )
      .exec();
  }

  async resumeInnings(
    id: string,
    data: {
      currentBatsman1: string;
      currentBatsman2: string;
      currentBowler: string;
      striker: string;
    }
  ): Promise<Match> {
    return this.matchModel
      .findOneAndUpdate(
        { id },
        {
          currentInnings: 2,
          status: "live",
          ...data,
          updatedAt: new Date(),
        },
        { new: true }
      )
      .exec();
  }
}
