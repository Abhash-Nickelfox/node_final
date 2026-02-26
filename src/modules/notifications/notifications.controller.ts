import {
  Controller,
  Post,
  Body,
  Get,
  Query,
  Param,
  Patch,
  UseGuards,
  Req, // Rule 32
  NotFoundException, // Rule 16
} from '@nestjs/common';
import { NotificationsService } from '@modules/notifications/notifications.service';
import { SendNotificationDto } from '@modules/notifications/dto/send-notification.dto';
import { JwtAuthGuard } from '@modules/auth/guards/jwt-auth.guard';
import { User } from '@modules/users/entities/user.entity';
import { Request as ExpressRequest } from 'express'; // Rule 9
import { Pagination } from 'nestjs-typeorm-paginate';
import { Notification } from '@modules/notifications/entities/notification.entity';

@UseGuards(JwtAuthGuard)
@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Post('send')
  async sendNotification(
    @Body() sendNotificationDto: SendNotificationDto,
    @Req() req: ExpressRequest, // Rule 32
  ): Promise<Notification> {
    const sender = req.user as User;
    return this.notificationsService.sendNotification(sendNotificationDto, sender.id);
  }

  @Get()
  async findAll(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
    @Req() req: ExpressRequest, // Rule 32
  ): Promise<Pagination<Notification>> {
    const user = req.user as User;
    return this.notificationsService.findAll({ page, limit }, user.id);
  }

  @Patch(':id/read')
  async markAsRead(@Param('id') id: string): Promise<Notification> {
    const notification = await this.notificationsService.markAsRead(id);
    if (!notification) {
      throw new NotFoundException(`Notification with ID "${id}" not found`); // Rule 16
    }
    return notification;
  }
}
