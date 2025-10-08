import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Player, PlayerDocument } from "./schemas/player.schema";
import { CreatePlayerDto } from "./dto/create-player.dto";
import { UpdatePlayerDto } from "./dto/create-player.dto";
import { CounterService } from "../counter/counter.service";

@Injectable()
export class PlayersService {
  constructor(
    @InjectModel(Player.name) private playerModel: Model<PlayerDocument>,
    private counterService: CounterService
  ) {}

  async create(createPlayerDto: CreatePlayerDto): Promise<Player> {
    const id = await this.counterService.getNextSequence("players");
    const createdPlayer = new this.playerModel({
      ...createPlayerDto,
      id,
    });
    return createdPlayer.save();
  }

  async findAll(): Promise<Player[]> {
    return this.playerModel.find().exec();
  }

  async findOne(id: string): Promise<Player> {
    return this.playerModel.findOne({ id }).exec();
  }

  async findByTeam(teamId: string): Promise<Player[]> {
    return this.playerModel.find({ teamId }).exec();
  }

  async update(id: string, updatePlayerDto: UpdatePlayerDto): Promise<Player> {
    return this.playerModel
      .findOneAndUpdate(
        { id },
        { ...updatePlayerDto, updatedAt: new Date() },
        { new: true }
      )
      .exec();
  }

  async remove(id: string): Promise<Player | null> {
    return this.playerModel
      .findOneAndDelete({ id })
      .exec() as unknown as Promise<Player | null>;
  }
}
