import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';

@WebSocketGateway()
export class ChatGateWay {
  constructor(private readonly chatService: ChatService) {}
  @WebSocketServer()
  server: Server;

  //Client Join Room Chat
  @SubscribeMessage('CLIENT_JOIN_ROOM')
  handleJoinRoom(
    @ConnectedSocket() client: Socket,
    @MessageBody() data:any,
  ) {
    client.join(data.roomId); // cho client vào room
    this.chatService.readedMessage(data);
    console.log("Client đã join vào phòng chat", data.roomId);
  };

  @SubscribeMessage("CLIENT_SEND_MESSAGE")
  handleSendMessage(
    @MessageBody() data:any
  ){
    this.server.to(data.roomId).emit("SERVER_RETURN_MESSAGE", data);
    return this.chatService.createMessage(data.user_id, data.message, data.roomId);
  }

  @SubscribeMessage("CLIENT_ON_KEY")
  handleOnKey(@MessageBody() data:any){
    return this.server.to(data.idRoomChat).emit("SERVER_RETURN_ON_KEY", data);
  }

  @SubscribeMessage("CLIENT_DELETE_MESAGE")
  async handleDeleteMessage(@MessageBody() data:any){
    const res = await this.chatService.deleteMessage(data._id);
    if(res.deletedCount == 1){
      this.server.to(data.roomChat_id).emit("SERVER_RETURN_DELETE_MESSAGE", data);
    };
    return;
  }
}
