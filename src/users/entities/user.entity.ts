import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema({ timestamps: true }) // timestamps: true - yaratilgan va tahrirlangan vaqtni avtomat saqlaydi
export class User extends Document { // Document-dan vorislik olish foydali
  @Prop({ required: true, trim: true })
  fullname: string;

  @Prop({ trim: true })
  phoneNumber: string;

  @Prop({ min: 0 }) // Yosh manfiy bo'lishi mumkin emas
  age: number;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ default: 'https://example.com/default-avatar.png' }) // Standart rasm manzili
  avatar: string;

  @Prop({ required: true })
  password: string;
}

export const UserSchema = SchemaFactory.createForClass(User);