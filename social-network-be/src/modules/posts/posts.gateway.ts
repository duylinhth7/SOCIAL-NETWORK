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
  constructor(private readonly notificationService: NotificationService) {}
  @WebSocketServer()
  sever: Server;

  //CLIENT LIKE POST
  async handleLikePost(
    post: any,
    user:any
  ) {
    const user_id = post.user_id._id;
    const user_send = user;
    await this.notificationService.createNotification(post, user_send, "like");
    this.sever.emit('SERVER_RETURN_LIKE', {
      post,
      user_id,
    });
  }
  //END CLIENT LIKE POST

  // CLIENT UNLIKE POST
  async handleUnLikePost(
    post: any,
    user:any
  ) {
    const user_unlike = user;
    await this.notificationService.removeNotification(post, user_unlike, "like");
    this.sever.emit('SERVER_RETURN_UNLIKE', {
      post
    });
  }
  // END CLIENT UNLIKE POST

  //Client Post Comment
  async handlePostComment(post:any, user:any){
    const user_send = user;
    await this.notificationService.createNotification(post, user_send, "comment")
    
  }
  //end client post comment
}
