import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  IsDateString,
  IsOptional,
  IsEnum,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateAddressDto } from '../../address/dto/create-address.dto';

export class CreateUserDto {
  @ApiProperty({ example: 'LUAN ALVES' })
  @IsString()
  @IsNotEmpty({ message: 'O nome é obrigatório.' })
  name: string;

  @ApiProperty({ example: 'luan@jireh.com' })
  @IsEmail({}, { message: 'E-mail inválido.' })
  email: string;

  @ApiProperty({ example: '1995-05-15' })
  @IsDateString({}, { message: 'Data de nascimento inválida.' })
  birthday: Date;

  @ApiProperty({ example: '12345678900' })
  @IsString()
  @IsNotEmpty({ message: 'Documento (CPF/CNPJ) é obrigatório.' })
  document: string;

  @ApiProperty({ example: '41999999999' })
  @IsString()
  @IsNotEmpty({ message: 'Telefone é obrigatório.' })
  phoneNumber: string;

  @ApiProperty({ example: 'senha123', minLength: 8 })
  @IsString()
  @MinLength(8, { message: 'A senha deve ter no mínimo 8 caracteres.' })
  password: string;

  @ApiProperty({ type: CreateAddressDto }) // Aponte para o DTO de destino
  @ValidateNested() // Garante validação interna
  @Type(() => CreateAddressDto) // Necessário para o class-transformer
  address: CreateAddressDto;

  @ApiProperty({
    example: 'USER',
    enum: ['ADMIN', 'USER', 'VENDEDOR', 'ESTOQUISTA'],
  })
  @IsOptional()
  @IsEnum(['ADMIN', 'USER', 'VENDEDOR', 'ESTOQUISTA'])
  role?: string;

  @ApiProperty({ example: '2023-10-01', required: false })
  @IsOptional()
  @IsDateString()
  admissionDate?: Date;
}
