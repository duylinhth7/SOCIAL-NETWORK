import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { ChatService } from './chat.service';
import { CreateChatDto } from './dto/create-chat.dto';
import { UpdateChatDto } from './dto/update-chat.dto';
import { JwtAuthGuard } from 'src/guards/jwt-auth.guard';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @UseGuards(JwtAuthGuard)
  @Get(":roomId")
  async getMessages(@Param("roomId") roomId: string, @Req() req: any){
    return this.chatService.getMessages(roomId, req.user);
  }

  @UseGuards(JwtAuthGuard)
  @Delete("/message/:id")
  async deleteMessage(@Param("id") id:string){
    return this.chatService.deleteMessage(id);
  }
}
