import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { PostsService } from './posts.service';
import { NotificationService } from '../notification/notification.service';

@WebSocketGateway()
export class PostsGateway {
  constructor(private readonly postsService: PostsService, private readonly notificationService: NotificationService) {}
  @WebSocketServer()
  sever: Server;

  //CLIENT LIKE POST
  @SubscribeMessage('CLIENT_LIKE_POST')
  async handleLikePost(
    @MessageBody() data: any,
    @ConnectedSocket() client: Socket,
  ) {
    const user_id = data.user._id;
    const user_send = data.user;
    
    const post = await this.postsService.likePost(data.user, data.post_id);
    await this.notificationService.createNotification(post, user_send, "like");
    this.sever.emit('SERVER_RETURN_LIKE', {
      post,
      user_id,
    });
  }
  //END CLIENT LIKE POST

  //CLIENT LIKE POST
  @SubscribeMessage('CLIENT_UNLIKE_POST')
  async handleUnLikePost(
    @MessageBody() data: any,
    @ConnectedSocket() client: Socket,
  ) {
    const user_id = data.user._id;
    const post = await this.postsService.unLikePost(data.user, data.post_id);
    await this.notificationService.removeNotification(post, data.user, "like");
    this.sever.emit('SERVER_RETURN_UNLIKE', {
      post,
      user_id,
    });
  }
  //END CLIENT LIKE POST
}
