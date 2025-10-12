import { Module } from '@nestjs/common';
import { PostsService } from './posts.service';
import { PostsController } from './posts.controller';
import { UploadModule } from '../upload/upload.module';
import { Post, PostSchema } from 'src/schemas/post.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { Comment, CommentSchema } from 'src/schemas/comment.schema';
import { PostsGateway } from './posts.gateway';
import { NotificationModule } from '../notification/notification.module';

@Module({
  controllers: [PostsController],
  providers: [PostsService, PostsGateway],
  imports: [
    UploadModule,
    MongooseModule.forFeature([{ name: Post.name, schema: PostSchema }]),
    MongooseModule.forFeature([{ name: Comment.name, schema: CommentSchema }]),
    NotificationModule
  ],
})
export class PostsModule {}
