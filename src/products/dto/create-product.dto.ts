import {
  IsBoolean,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @IsString()
  @MinLength(3)
  @ApiProperty({ type: String })
  name: string;

  @IsString()
  @ApiProperty({ type: String })
  sku: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @MinLength(0.01)
  @ApiProperty({ type: Number })
  sellingPrice: number;

  @IsNumber({ maxDecimalPlaces: 2 })
  @IsOptional()
  @ApiProperty({ type: Number })
  costPrice?: number;

  @IsEnum(['UN', 'KG', 'LT', 'PC'])
  @ApiProperty({ type: String })
  unit: string;

  @IsBoolean()
  @IsOptional()
  @ApiProperty({ type: Boolean })
  isActive?: boolean;
}
