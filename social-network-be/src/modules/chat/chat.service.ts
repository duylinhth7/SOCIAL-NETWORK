import { Injectable } from '@nestjs/common';
import { CreateChatDto } from './dto/create-chat.dto';
import { UpdateChatDto } from './dto/update-chat.dto';
import { Model } from 'mongoose';
import { Chat } from 'src/schemas/chat.schema';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class ChatService {
  constructor(@InjectModel(Chat.name) private chatModel: Model<Chat>) {}

  //Get tin nhắn
  async getMessages(roomId: string, user: any) {
    try {
      return this.chatModel
        .find({
          roomChat_id: roomId,
        })
        .sort({ createdAt: 1 }).populate("user_id", "fullname avatar")
    } catch (error) {
      return error;
    }
  }

  //Tạo tin nhắn
  async createMessage(user_id: string, message: string, roomChat_id: string) {
    try {
      return await this.chatModel.create({user_id, message, roomChat_id})
    } catch (error) {
      console.log(error);
    }
  }

  //Xóa tin nhắn
  async deleteMessage(id: string){
    try {
      return await this.chatModel.updateOne({_id: id}, {deleted: true});
    } catch (error) {
      return error;
    }
  }

  //Đổi trang thái đã đọc tin nhắn
  async readedMessage(data: any){
    try {
      return await this.chatModel.updateMany(
        { roomChat_id: data.roomId,
          user_id: {$ne: data.user_id}
         },
        { $set: { isRead: true } }
      )
    } catch (error) {
      return error;
    }
  }
}
