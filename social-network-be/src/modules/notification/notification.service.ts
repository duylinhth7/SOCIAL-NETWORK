import { Injectable } from '@nestjs/common';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { UpdateNotificationDto } from './dto/update-notification.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Notification } from 'src/schemas/notification.schema';
import { Model } from 'mongoose';
import { NotificationGateway } from './notification.gateway';

@Injectable()
export class NotificationService {
  constructor(
    @InjectModel(Notification.name)
    private notificationModel: Model<Notification>,
    private readonly notificationGateway: NotificationGateway,
  ) {}

  // Get all Noti
  async getNotification(user: any) {
    try {
      const user_id: string = user._id;
      const notifications = await this.notificationModel.find({
        user_id: user_id,
      }).sort({createdAt: -1});
      return notifications;
    } catch (error) {
      throw error;
    }
  }

  //Create new noti
  async createNotification(
    post: any,
    user_send: any,
    typeNotification: string,
  ) {
    try {
      enum type {
        LIKE = 'like',
        COMMENT = 'comment',
        FOLLOW = "follow",
        MESSAGE = "message"
        //....
      }
      const user_receive: string = post.user_id._id;
      const post_id: string = post._id;

      switch (typeNotification) {
        case type.LIKE:
          const data = {
            user_id: user_receive,
            user_send_id: user_send._id,
            post_id: post_id,
            type: type.LIKE,
            message: `${user_send.fullname} vừa thích một bài viết của bạn.`,
          };
          const notification = await this.notificationModel.create(data);
          await this.notificationGateway.sendNotification(
            notification,
            user_receive,
          );
          break;

        case type.COMMENT:
          const dataComment = {
            user_id: post.user_id,
            user_send_id: user_send._id,
            post_id: post_id,
            type: type.COMMENT,
            message: `${user_send.fullname} vừa bình luận một bài viết của bạn.`,
          };
          const notificationCmt = await this.notificationModel.create(dataComment);
          await this.notificationGateway.sendNotification(notificationCmt, dataComment.user_id);
          break;

        case type.FOLLOW:
          const dataFollow = {
            user_id: post.user_id,
            user_send_id: user_send._id,
            type: type.LIKE,
            message: `${user_send.fullname} vừa mới theo dõi bạn!.`,
          }
          const notificationFollow = await this.notificationModel.create(dataFollow);
          await this.notificationGateway.sendNotification(notificationFollow, dataFollow.user_id);
          break;

      }
    } catch (error) {
      return error;
    }
  }

  //Remove notification - Dùng tạm, cần fix lại
  async removeNotification(
    post: any,
    user_send: any,
    typeRemoveNotification: string,
  ) {
    try {
      await this.notificationModel.deleteOne({
        post_id: post._id,
        user_send_id: user_send._id,
        type: typeRemoveNotification,
      });
    } catch (error) {
      throw new error();
    }
  }

  //Delete Notification
  async deleteNotification(id:string){
    try {
      return await this.notificationModel.deleteOne({
        _id: id
      });
    } catch (error) {
      return error;
    }
  }
}
