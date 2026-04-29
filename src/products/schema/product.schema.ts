// src/products/schemas/product.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ApiProperty } from '@nestjs/swagger';

export type ProductDocument = Product & Document;

@Schema({ timestamps: true })
export class Product {
  @ApiProperty({ example: 'SKU-12345' })
  @Prop({ required: true, unique: true, type: String })
  sku: string;

  @ApiProperty({ example: 'Cadeira Gamer Jireh' })
  @Prop({ required: true, type: String })
  name: string;

  @ApiProperty({ example: 'Marca Própria', required: false })
  @Prop({ type: String })
  brand: string;

  @ApiProperty({ example: 150.5 })
  @Prop({ required: true, min: 0, type: Number })
  costPrice: number;

  @ApiProperty({ example: 299.9 })
  @Prop({ required: true, min: 0, type: Number })
  sellingPrice: number;

  @ApiProperty({ example: 'UN' })
  @Prop({ default: 'UN', type: String })
  unit: string;

  @ApiProperty({ example: true })
  @Prop({ default: true, type: Boolean })
  isActive: boolean;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
