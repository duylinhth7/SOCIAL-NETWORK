import { Module } from '@nestjs/common';
import { ChatService } from './chat.service';
import { ChatController } from './chat.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Chat, ChatSchema } from 'src/schemas/chat.schema';
import { ChatGateWay } from './chat.gateway';
import { User, UserSchema } from 'src/schemas/user.schema';

@Module({
  controllers: [ChatController],
  providers: [ChatService, ChatGateWay],
  imports: [
    MongooseModule.forFeature([
      { name: Chat.name, schema: ChatSchema },
      { name: User.name, schema: UserSchema },
    ]),
  ],
})
export class ChatModule {}
