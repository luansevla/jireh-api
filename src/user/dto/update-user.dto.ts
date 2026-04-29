import { ApiProperty, PartialType, OmitType } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';
import { IsDateString, IsOptional } from 'class-validator';

export class UpdateUserDto extends PartialType(
  OmitType(CreateUserDto, ['password', 'document'] as const),
) {
  @ApiProperty({ example: '2023-10-27', required: false })
  @IsOptional()
  @IsDateString()
  updateAt?: Date;
}
