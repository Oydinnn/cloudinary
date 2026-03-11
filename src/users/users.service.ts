import { ConflictException, Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './entities/user.entity';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto';
import { CloudinaryService } from 'nestjs-cloudinary';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
    private readonly cloudinaryService: CloudinaryService // Cloudinary qo'shildi
  ) {}

  async register(payload: CreateUserDto, file: Express.Multer.File) {
    // 1. Email borligini tekshirish (Mongoose sintaksisi)
    const existingUser = await this.userModel.findOne({ email: payload.email });
    if (existingUser) {
      throw new ConflictException('Bu email bilan foydalanuvchi allaqachon mavjud');
    }

    // 2. Cloudinary'ga yuklash
    const uploadResult = await this.cloudinaryService.uploadFile(file);
    if (!uploadResult) {
      throw new BadRequestException('Cloudinary-ga yuklashda xatolik');
    }

    // 3. Bazaga saqlash
    const newUser = await this.userModel.create({
      ...payload,
      avatar: uploadResult.secure_url, // Cloudinary-dan kelgan URL
    });

    return {
      success: true,
      message: "Foydalanuvchi yaratildi",
      data: newUser
    };
  }
}