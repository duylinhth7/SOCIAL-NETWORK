import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { UpdateNotificationDto } from './dto/update-notification.dto';
import { JwtAuthGuard } from 'src/guards/jwt-auth.guard';

@Controller('notification')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  //Get all Notification
  @UseGuards(JwtAuthGuard)
  @Get("/")
  getNotification(@Req() req:any){
    return this.notificationService.getNotification(req.user)
  }

  //Delete Notification
  @UseGuards(JwtAuthGuard)
  @Delete("/delete/:id")
  deleteNotification(@Req() req:any, @Param("id") id:string){
    return this.notificationService.deleteNotification(id);
  }
}
