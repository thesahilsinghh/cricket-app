import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Series, SeriesDocument } from "./schemas/series.schema";
import { CreateSeriesDto } from "./dto/create-series.dto";
import { UpdateSeriesDto } from "./dto/create-series.dto";
import { CounterService } from "../counter/counter.service";

@Injectable()
export class SeriesService {
  constructor(
    @InjectModel(Series.name) private seriesModel: Model<SeriesDocument>,
    private counterService: CounterService
  ) {}

  async create(createSeriesDto: CreateSeriesDto): Promise<Series> {
    const id = await this.counterService.getNextSequence("series");
    const createdSeries = new this.seriesModel({
      ...createSeriesDto,
      id,
    });
    return createdSeries.save();
  }

  async findAll(): Promise<Series[]> {
    return this.seriesModel.find().exec();
  }

  async findOne(id: string): Promise<Series> {
    return this.seriesModel.findOne({ id }).exec();
  }

  async update(id: string, updateSeriesDto: UpdateSeriesDto): Promise<Series> {
    return this.seriesModel
      .findOneAndUpdate(
        { id },
        { ...updateSeriesDto, updatedAt: new Date() },
        { new: true }
      )
      .exec();
  }

  async remove(id: string): Promise<Series | null> {
    return this.seriesModel
      .findOneAndDelete({ id })
      .exec() as unknown as Promise<Series | null>;
  }
}
