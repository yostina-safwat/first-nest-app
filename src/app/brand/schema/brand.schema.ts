// act as Schema
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class Brand {
  @Prop({
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 20,
  })
  name: string;

  @Prop({
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 2000,
  })
  description: string;

  @Prop({
    type: String,
  })
  logo: string;

  @Prop({
    type: Boolean,
    default: true,
  })
  isActive: boolean;
}

export const brandSchema = SchemaFactory.createForClass(Brand);
