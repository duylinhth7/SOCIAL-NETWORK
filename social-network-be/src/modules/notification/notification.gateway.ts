import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { NotificationService } from '../notification/notification.service';
import { AppGateway } from 'src/app.gateway';

@WebSocketGateway()
export class NotificationGateway {
  constructor() {}
  @WebSocketServer()
  server: Server;

  //Send Notification to client
  async sendNotification(notification: any, user_receive:string){
    try {
      console.log(user_receive);
      
      this.server.to(user_receive.toString()).emit("SERVER_SEND_NOTIFICATION", notification)
    } catch (error) {
        console.log(error)
    }
  }
}
