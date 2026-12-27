import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BrandRepository } from './repository/brand.repository.js';
import { CreateBrandDto } from './brand.dto.js';

@Injectable()
export class BrandService {
  constructor(private readonly brandRepository: BrandRepository) {}

  async create(data: CreateBrandDto) {
    // check brand existence
    const brandExist = await this.brandRepository.getOne({
      name: data.name.trim(),
    });
    if (brandExist) throw new ConflictException('Brand already exists');
    return this.brandRepository.create(data);
  }

  getAll(page: number, limit: number) {
    return this.brandRepository.getAll({}, page, limit);
  }

  async getOne(id: string) {
    const brand = await this.brandRepository.getOne({ _id: id });
    if (!brand) throw new NotFoundException('Brand not found');
    return brand;
  }
}
