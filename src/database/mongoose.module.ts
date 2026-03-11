import { Global, Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { MongooseService } from "./mongoose.service";

@Global()
@Module({
  imports:[MongooseModule.forRoot(process.env.MONGO_URL as string)],
  providers:[MongooseService],
  exports:[MongoosModule, MongooseService]
})
export class MongoosModule{}
