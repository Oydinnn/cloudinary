import { Logger, OnModuleInit } from "@nestjs/common";
import mongoose from "mongoose";

export class MongooseService implements OnModuleInit{
  async onModuleInit() {
    try {
      await mongoose.connect(process.env.MONGO_URL as string)
      Logger.log('Mongoose ulandi')
    } catch (error) {
      Logger.log('Mongoose ulanmadi');
    }
  }
}