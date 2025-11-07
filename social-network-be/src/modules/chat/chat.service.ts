import { Injectable } from '@nestjs/common';
import { CreateChatDto } from './dto/create-chat.dto';
import { UpdateChatDto } from './dto/update-chat.dto';
import { Model } from 'mongoose';
import { Chat } from 'src/schemas/chat.schema';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class ChatService {
  constructor( @InjectModel(Chat.name) private chatModel: Model<Chat>,){}

  //Get tin nhắn
  async getMessages(roomId: string, user:any){
    try {
      return this.chatModel.find({
        roomChat_id: roomId
      }).sort({createdAt: 1})
    } catch (error) {
      return error
    }
  }

  //Tạo tin nhắn
  async createMessage(){
    
  }
}
