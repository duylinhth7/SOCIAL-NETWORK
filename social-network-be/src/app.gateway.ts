import {
  WebSocketGateway,
  SubscribeMessage,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*', // FE nào cũng kết nối được
  },
})
export class AppGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  handleConnection(client: Socket) {
    const user_id = client.handshake.query.user_id as string;
    if (user_id) {
      client.join(user_id); // join vào phòng có tên userId
      console.log(`User ${user_id} đã kết nối và join vào phòng ${user_id}`);
    }
    console.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('ping')
  handlePing(client: Socket, payload: any) {
    console.log('Received:', payload);
    this.server.emit('pong', { msg: 'pong from server' });
  }
}
