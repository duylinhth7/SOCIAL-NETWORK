import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { RoomChat } from 'src/schemas/roomChat.schema';
import { Model } from 'mongoose';
import { CreateRoomChatDto } from './dto/create-room-chat.dto';
import { Chat } from 'src/schemas/chat.schema';

@Injectable()
export class RoomChatService {
  constructor(
    @InjectModel(RoomChat.name) private roomChatModel: Model<RoomChat>,
    @InjectModel(Chat.name) private chatModel: Model<Chat>,
  ) {}

  //Create New RoomChat
  async createRoom(req: any, data: CreateRoomChatDto) {
    try {
      const myUser = req.user;
      // If room type room is private:
      if (data.typeRoom === 'private') {
        // Check xem hai người này đã có chat hay chưa
        const existRoom = await this.roomChatModel.findOne({
          typeRoom: 'private',
          'users.user_id': { $all: data.userIds },
          users: { $size: 2 },
        });

        if (existRoom) return existRoom;

        const newRoom = {
          typeRoom: 'private',
          users: [
            {
              user_id: data.userIds[0],
              role: 'admin',
            },
            {
              user_id: data.userIds[1],
              role: 'admin',
            },
          ],
        };
        return await this.roomChatModel.create(newRoom);
      }

      //If type room is group:

      // Nếu id ở index = 0 => người tạo group => admin
      const users = data.userIds.map((item, index) => ({
        user_id: item,
        role: item == myUser._id ? 'admin' : 'member',
      }));

      const newGroupChat = {
        typeRoom: 'group',
        users,
        title: data.title,
      };

      return await this.roomChatModel.create(newGroupChat);
    } catch (error) {
      return error;
    }
  }

  //Get Room Chat;
  async getAllRoomChat(user: any) {
    try {
      const listRoomChat = await this.roomChatModel
        .find({
          'users.user_id': user._id,
          status: 'active',
        })
        .populate('users.user_id', 'fullname avatar');

      const result = await Promise.all(
        listRoomChat.map(async (room) => {
          const unreadCount = await this.chatModel.countDocuments({
            roomChat_id: room._id.toString(),
            user_id: { $ne: user._id }, // không phải tin mình gửi
            isRead: false, // chưa đọc
          });

          return { ...room.toObject(), unreadCount };
        }),
      );

      return result;
    } catch (error) {
      return error;
    }
  }

  //TÌm phòng giữa hai người;
  async findRoom(user: any, idUser: string) {
    const room = await this.roomChatModel.findOne({
      typeRoom: 'private',
      'users.user_id': { $all: [user._id, idUser] },
    });

    if (!room) {
      throw new NotFoundException('Không tìm thấy phòng chat!');
    }

    return room;
  }
}
