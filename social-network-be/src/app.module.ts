import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './modules/users/users.module';
import { UploadModule } from './modules/upload/upload.module';
import { PostsModule } from './modules/posts/posts.module';
import { AppGateway } from './app.gateway';
import { NotificationModule } from './modules/notification/notification.module';
import { RoomChatModule } from './modules/room-chat/room-chat.module';
import { ChatModule } from './modules/chat/chat.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // phải load trước
    MongooseModule.forRoot(process.env.DB as any),
    AuthModule,
    UsersModule,
    UploadModule,
    PostsModule,
    NotificationModule,
    RoomChatModule,
    ChatModule,
  ],
  controllers: [AppController],
  providers: [AppService, AppGateway],
})
export class AppModule {}