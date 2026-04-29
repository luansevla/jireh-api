import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Address } from './schema/address.schema';
import { CreateAddressDto } from './dto/create-address.dto';
import { EncryptionService } from '../services/encryption/encryption.service';

@Injectable()
export class AddressService {
  constructor(
    @InjectModel(Address.name) private addressModel: Model<Address>,
    private encryptionService: EncryptionService,
  ) {}

  async create(
    createAddressDto: CreateAddressDto,
  ): Promise<Address> {
    const encryptedComplement = createAddressDto.complement
      ? await this.encryptionService.encrypt(createAddressDto.complement)
      : null;

    const createdAddress = new this.addressModel({
      ...createAddressDto,
      complement: encryptedComplement,
    });

    return createdAddress.save();
  }

  async findAll(): Promise<Address[]> {
    const addresses = await this.addressModel.find().lean().exec();

    // 1. Criamos um array de promessas
    const decryptedAddresses = await Promise.all(
      addresses.map(async (addr) => {
        if (addr.complement) {
          // 2. Agora podemos usar o await aqui dentro
          addr.complement = await this.encryptionService.decrypt(
            addr.complement,
          );
        }
        return addr;
      }),
    );

    return decryptedAddresses;
  }

  async remove(addressId: string) {
    const result = await this.addressModel
      .deleteOne({ _id: addressId })
      .exec();
    if (result.deletedCount === 0)
      throw new NotFoundException('Endereço não encontrado');
    return { message: 'Endereço removido com sucesso' };
  }
}
