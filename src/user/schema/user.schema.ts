import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Address, AddressSchema } from '../../address/schema/address.schema';

@Schema({
  timestamps: true, // Isso já cria createdAt e updatedAt automaticamente
  collection: 'users',
})
export class User extends Document {
  @Prop({ required: true, uppercase: true, trim: true })
  name: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true })
  birthday: Date;

  @Prop({ required: true, unique: true, trim: true })
  document: string;

  @Prop({ required: true })
  phoneNumber: string;

  @Prop({ required: true, select: false })
  password: string;

  @Prop({ type: AddressSchema })
  address: Address;

  @Prop({ default: 'USER', uppercase: true })
  role: string;

  @Prop({ default: true })
  isActive: boolean;

  @Prop()
  admissionDate: Date;

  @Prop({ required: true, default: Date.now })
  updateAt: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
