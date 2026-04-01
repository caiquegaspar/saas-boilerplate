import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsInt,
  Min,
  IsArray,
} from 'class-validator';

export class CreateCreatorDto {
  @IsNotEmpty() name!: string;
  @IsEmail() email!: string;
  @IsOptional() phone?: string;
  @IsOptional() platform?: string;
  @IsOptional() @IsInt() @Min(0) audience?: number;
  @IsOptional() niche?: string;
  @IsOptional() currentRevenue?: string;
  @IsOptional() @IsArray() monetization?: string[];
  @IsOptional() availability?: string;
  @IsOptional() goal?: string;
  @IsOptional() commitment?: string;
}
