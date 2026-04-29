import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schema/user.schema';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';
import { EncryptionService } from '../services/encryption/encryption.service';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private encryptionService: EncryptionService,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const userExists = await this.userModel.findOne({
      email: createUserDto.email,
    });
    if (userExists) throw new BadRequestException('E-mail já cadastrado.');

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(createUserDto.password, salt);
    const encryptedDocument = await this.encryptionService.encrypt(
      createUserDto.document,
    );
    const encryptedPhone = await this.encryptionService.encrypt(
      createUserDto.phoneNumber,
    );

    const newUser = new this.userModel({
      ...createUserDto,
      password: hashedPassword,
      document: encryptedDocument,
      phoneNumber: encryptedPhone,
    });

    const savedUser = await newUser.save();
    const userObj = savedUser.toObject();
    delete (userObj as Partial<User>).password;

    return userObj;
  }

  private async decryptUser(user: User): Promise<User> {
    const userObj: User = user;

    if (userObj.document) {
      userObj.document = await this.encryptionService.decrypt(userObj.document);
    }
    if (userObj.phoneNumber) {
      userObj.phoneNumber = await this.encryptionService.decrypt(
        userObj.phoneNumber,
      );
    }

    return userObj;
  }

  async findAll(): Promise<User[]> {
    const users = await this.userModel.find().exec();
    return Promise.all(users.map((user) => this.decryptUser(user)));
  }

  async findOne(id: string): Promise<User> {
    const user = await this.userModel.findById(id).exec();
    if (!user) throw new NotFoundException('Usuário não encontrado');
    return this.decryptUser(user);
  }

  async findByEmail(email: string): Promise<User | null> {
    const user: User | null = await this.userModel
      .findOne({ email })
      .select('+password')
      .exec();
    return this.decryptUser(user!);
  }

  async findByEmailWithPassword(email: string): Promise<User | null> {
    const user: User | null = await this.userModel
      .findOne({ email })
      .select('+password')
      .exec();
    return this.decryptUser(user!);
  }

  async update(id: string, updateData: UpdateUserDto): Promise<User> {
    const updated = await this.userModel
      .findByIdAndUpdate(id, updateData, { new: true })
      .exec();

    if (!updated) throw new NotFoundException('Usuário não encontrado');
    return updated;
  }

  async remove(id: string): Promise<{ message: string }> {
    const result = await this.userModel.findByIdAndUpdate(id, {
      isActive: false,
    });
    if (!result) throw new NotFoundException('Usuário não encontrado');
    return { message: 'Usuário desativado com sucesso' };
  }
}
