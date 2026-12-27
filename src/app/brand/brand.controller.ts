import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { ParseObjectIdPipe } from '@nestjs/mongoose';
import { BrandService } from './brand.service.js';
import { CreateBrandDto } from './brand.dto.js';

// url >> /brand
@Controller('/brand')
export class BrandController {
  constructor(private readonly brandService: BrandService) {}

  // url >> /brand/create
  // method >> POST
  @Post('/create')
  async create(@Body() body: CreateBrandDto) {
    const data = await this.brandService.create(body);
    return { message: 'brand created successfully', success: true, data };
  }

  // url >> /brand?page=2&limit=6
  // method >> GET
  @Get()
  async getAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    const data = await this.brandService.getAll(page, limit);
    return { message: 'brands fetched successfully', success: true, data };
  }

  // url >> /brand/:id
  // method >> GET
  @Get('/:id')
  async getOne(@Param('id', ParseObjectIdPipe) id: string) {
    const data = await this.brandService.getOne(id);
    return { message: 'brand fetched successfully', success: true, data };
  }
}
