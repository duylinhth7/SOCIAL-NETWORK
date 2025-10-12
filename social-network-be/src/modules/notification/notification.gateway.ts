import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { NotificationService } from '../notification/notification.service';

@WebSocketGateway()
export class NotificationGateway {
  constructor() {}
  @WebSocketServer()
  sever: Server;

  //Send Notification to client
  async sendNotification(notification: any, user_receive:string){
    try {
        
    } catch (error) {
        
    }
  }
}
