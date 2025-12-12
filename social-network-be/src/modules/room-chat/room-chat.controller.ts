import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { RoomChatService } from './room-chat.service';
import { CreateRoomChatDto } from './dto/create-room-chat.dto';
import { UpdateRoomChatDto } from './dto/update-room-chat.dto';
import { JwtAuthGuard } from 'src/guards/jwt-auth.guard';

@Controller('room-chat')
export class RoomChatController {
  constructor(private readonly roomChatService: RoomChatService) {}

  //Create Room
  @UseGuards(JwtAuthGuard)
  @Post("/create")
  async createRoom(@Req() req:any, @Body() data:CreateRoomChatDto){
    return this.roomChatService.createRoom(req, data);
  }

  //Get all Room;
  @UseGuards(JwtAuthGuard)
  @Get()
  async getAllRoomChat(@Req() req:any){
    return this.roomChatService.getAllRoomChat(req.user)
  }

  //Tìm id phòng chat giữa hai người;
  @UseGuards(JwtAuthGuard)
  @Get("/findRoom/:idUser")
  async findRoom(@Req() req:any, @Param("idUser") idUser:string){
    return this.roomChatService.findRoom(req.user, idUser)
  }

  @UseGuards(JwtAuthGuard)
  @Delete("/delete/:id")
  async deleteRoomChat(@Param("id") id:string){
    return this.roomChatService.deleteRoomChat(id);
  }

}
