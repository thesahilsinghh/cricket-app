import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Counter, CounterDocument } from './schemas/counter.schema';

@Injectable()
export class CounterService {
  constructor(
    @InjectModel(Counter.name) private counterModel: Model<CounterDocument>,
  ) {}

  async getNextSequence(collectionName: string): Promise<string> {
    const counter = await this.counterModel.findOneAndUpdate(
      { collection: collectionName },
      { $inc: { sequence: 1 } },
      { upsert: true, new: true }
    );
    
    return counter.sequence.toString().padStart(4, '0');
  }
}
