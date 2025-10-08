import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Venue, VenueDocument } from "./schemas/venue.schema";
import { CreateVenueDto } from "./dto/create-venue.dto";
import { UpdateVenueDto } from "./dto/create-venue.dto";
import { CounterService } from "../counter/counter.service";

@Injectable()
export class VenuesService {
  constructor(
    @InjectModel(Venue.name) private venueModel: Model<VenueDocument>,
    private counterService: CounterService
  ) {}

  async create(createVenueDto: CreateVenueDto): Promise<Venue> {
    const id = await this.counterService.getNextSequence("venues");
    const createdVenue = new this.venueModel({
      ...createVenueDto,
      id,
    });
    return createdVenue.save();
  }

  async findAll(): Promise<Venue[]> {
    return this.venueModel.find().exec();
  }

  async findOne(id: string): Promise<Venue> {
    return this.venueModel.findOne({ id }).exec();
  }

  async update(id: string, updateVenueDto: UpdateVenueDto): Promise<Venue> {
    return this.venueModel
      .findOneAndUpdate(
        { id },
        { ...updateVenueDto, updatedAt: new Date() },
        { new: true }
      )
      .exec();
  }

  async remove(id: string): Promise<Venue | null> {
    return this.venueModel
      .findOneAndDelete({ id })
      .exec() as unknown as Promise<Venue | null>;
  }
}
