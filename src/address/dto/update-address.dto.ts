import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateAddressDto } from './create-address.dto';
import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsPostalCode,
  IsString,
} from 'class-validator';

export class UpdateAddressDto extends PartialType(CreateAddressDto) {
  @ApiProperty({
    example: 'Rua das Pizzas',
    description: 'Nome do logradouro',
  })
  @IsString()
  @IsNotEmpty()
  street: string;

  @ApiProperty({
    example: '123',
    description: 'Número da residência ou estabelecimento',
  })
  @IsString()
  @IsNotEmpty()
  number: string;

  @ApiProperty({
    example: 'Apto 42',
    description:
      'Complemento do endereço (será processado pelo Crypto se necessário)',
    required: false,
  })
  @IsString()
  @IsOptional()
  complement?: string;

  @ApiProperty({
    example: 'Bairro Gourmet',
    description: 'Bairro para fins de taxa de entrega',
  })
  @IsString()
  @IsNotEmpty()
  neighborhood: string;

  @ApiProperty({
    example: 'São Paulo',
    description: 'Cidade de entrega',
  })
  @IsString()
  @IsNotEmpty()
  city: string;

  @ApiProperty({
    example: '01234-567',
    description: 'CEP do endereço',
  })
  @IsPostalCode('BR')
  @IsNotEmpty()
  zipCode: string;

  @ApiProperty({
    example: true,
    description: 'Define se este é o endereço principal do cliente',
    default: false,
  })
  @IsBoolean()
  @IsOptional()
  isDefault?: boolean;
}
