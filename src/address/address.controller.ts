import {
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Param,
  UseGuards,
  Req,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiResponse,
  ApiParam,
} from '@nestjs/swagger';
import { AddressService } from './address.service';
import { CreateAddressDto } from './dto/create-address.dto';

@ApiTags('Addresses') // Agrupamento no Swagger
@ApiBearerAuth() // Indica que a rota exige Token JWT
@Controller('addresses')
export class AddressController {
  constructor(private readonly addressService: AddressService) {}

  @Post()
  @ApiOperation({ summary: 'Cadastrar novo endereço para o cliente logado' })
  @ApiResponse({ status: 201, description: 'Endereço criado com sucesso.' })
  async create(@Body() createAddressDto: CreateAddressDto) {
    return this.addressService.create(createAddressDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os endereços do cliente logado' })
  async findAll() {
    return this.addressService.findAll();
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover um endereço específico' })
  @ApiParam({ name: 'id', description: 'ID do endereço' })
  async remove(@Param('id') id: string) {
    return this.addressService.remove(id);
  }
}
