import { IsNotEmpty, IsOptional, IsString, Length } from 'class-validator';
import { z } from 'zod';

export class CreateBrandDto {
  @IsString()
  @IsNotEmpty()
  @Length(2, 20)
  name: string;

  @IsString()
  @IsNotEmpty()
  @Length(2, 2000)
  description: string;

  @IsString()
  @IsOptional()
  logo?: string;
}

// same rules with zod >> @UsePipes(new ZodValidationPipe(createBrandSchema))
export const createBrandSchema = z.object({
  name: z.string().trim().min(2).max(20),
  description: z.string().trim().min(2).max(2000),
  logo: z.string().optional(),
});
