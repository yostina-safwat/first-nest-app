import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, QueryFilter, UpdateQuery } from 'mongoose';
import { Brand } from '../schema/brand.schema.js';

@Injectable()
export class BrandRepository {
  constructor(
    @InjectModel(Brand.name) private readonly brandModel: Model<Brand>,
  ) {}

  create(data: Partial<Brand>) {
    return this.brandModel.create(data);
  }

  update(filter: QueryFilter<Brand>, update: UpdateQuery<Brand>) {
    return this.brandModel.findOneAndUpdate(filter, update, {
      returnDocument: 'after',
    });
  }

  deleteOne(filter: QueryFilter<Brand>) {
    return this.brandModel.deleteOne(filter);
  }

  getOne(filter: QueryFilter<Brand>) {
    return this.brandModel.findOne(filter);
  }

  getAll(filter: QueryFilter<Brand>, page: number, limit: number) {
    return this.brandModel
      .find(filter)
      .skip((page - 1) * limit)
      .limit(limit);
  }
}
