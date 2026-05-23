import { Controller, Get, Post, Body } from '@nestjs/common';

@Controller('notification')
export class NotificationController {

  private notifications: any[] = [];

  @Get()
  getNotifications() {
    return this.notifications;
  }

  @Post()
  createNotification(@Body() body: any) {

    const notification = {
      id: this.notifications.length + 1,
      userId: body.userId,
      type: body.type,
      title: body.title,
      message: body.message,
      sourceId: body.sourceId,
      createdAt: new Date(),
    };

    this.notifications.push(notification);

    return {
      message: 'Notification created successfully',
      notification,
    };
  }
}