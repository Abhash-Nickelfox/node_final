import { Injectable, NotFoundException } from '@nestjs/common'; // Rule 16
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notification } from '@modules/notifications/entities/notification.entity';
import { SendNotificationDto } from '@modules/notifications/dto/send-notification.dto';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { NotificationEvent } from '@modules/notifications/events/notification.event';
import { IPaginationOptions, Pagination, paginate } from 'nestjs-typeorm-paginate';

@Injectable()
export class NotificationsService {
  constructor(
    @InjectRepository(Notification)
    private readonly notificationsRepository: Repository<Notification>,
    private eventEmitter: EventEmitter2,
  ) {}

  async create(
    title: string,
    message: string,
    userId?: string,
  ): Promise<Notification> {
    const notification = this.notificationsRepository.create({ // Rule 7
      title,
      message,
      userId: userId ?? undefined, // Rule 18
    });
    return this.notificationsRepository.save(notification);
  }

  async sendNotification(sendNotificationDto: SendNotificationDto, senderId?: string): Promise<Notification> {
    const notification = await this.create(
      sendNotificationDto.title,
      sendNotificationDto.message,
      sendNotificationDto.userId,
    );

    this.eventEmitter.emit(
      'notification.sent',
      new NotificationEvent({ // Rule 39
        notificationId: notification.id,
        userId: notification.userId,
        title: notification.title,
        message: notification.message,
        sendEmail: sendNotificationDto.sendEmail ?? false, // Rule 44
        senderId: senderId ?? undefined, // Rule 18
      }),
    );

    return notification;
  }

  async findAll(options: IPaginationOptions, userId?: string): Promise<Pagination<Notification>> {
    const queryBuilder = this.notificationsRepository.createQueryBuilder('notification');
    if (userId) {
      queryBuilder.where('notification.userId = :userId', { userId });
    }
    queryBuilder.orderBy('notification.createdAt', 'DESC');
    return paginate<Notification>(queryBuilder, options);
  }

  async findOne(id: string): Promise<Notification | null> { // Rule 6
    return this.notificationsRepository.findOne({ where: { id } });
  }

  async markAsRead(id: string): Promise<Notification> {
    let notification: Notification | null = await this.notificationsRepository.findOne({ where: { id } }); // Rule 33
    if (!notification) {
      throw new NotFoundException(`Notification with ID "${id}" not found`); // Rule 16
    }
    if (!notification.readAt) {
      notification.readAt = new Date();
      await this.notificationsRepository.save(notification);
    }
    return notification;
  }
}
