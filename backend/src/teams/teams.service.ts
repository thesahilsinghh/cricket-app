import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Team, TeamDocument } from "./schemas/team.schema";
import { CreateTeamDto } from "./dto/create-team.dto";
import { UpdateTeamDto } from "./dto/create-team.dto";
import { CounterService } from "../counter/counter.service";

@Injectable()
export class TeamsService {
  constructor(
    @InjectModel(Team.name) private teamModel: Model<TeamDocument>,
    private counterService: CounterService
  ) {}

  async create(createTeamDto: CreateTeamDto): Promise<Team> {
    const id = await this.counterService.getNextSequence("teams");
    const createdTeam = new this.teamModel({
      ...createTeamDto,
      id,
    });
    return createdTeam.save();
  }

  async findAll(): Promise<Team[]> {
    return this.teamModel.find().exec();
  }

  async findOne(id: string): Promise<Team> {
    return this.teamModel.findOne({ id }).exec();
  }

  async update(id: string, updateTeamDto: UpdateTeamDto): Promise<Team> {
    return this.teamModel
      .findOneAndUpdate(
        { id },
        { ...updateTeamDto, updatedAt: new Date() },
        { new: true }
      )
      .exec();
  }

  async remove(id: string): Promise<Team | null> {
    return this.teamModel
      .findOneAndDelete({ id })
      .exec() as unknown as Promise<Team | null>;
  }
}
