import { Module } from '@nestjs/common';
import { RoomChatService } from './room-chat.service';
import { RoomChatController } from './room-chat.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { RoomChat, RoomChatSchema } from 'src/schemas/roomChat.schema';
import { User, UserSchema } from 'src/schemas/user.schema';
import { Chat, ChatSchema } from 'src/schemas/chat.schema';

@Module({
  controllers: [RoomChatController],
  providers: [RoomChatService],
  imports: [
    MongooseModule.forFeature([
      { name: RoomChat.name, schema: RoomChatSchema },
      { name: User.name, schema: UserSchema },
      { name: Chat.name, schema: ChatSchema }
    ])
  ],
})
export class RoomChatModule {}
