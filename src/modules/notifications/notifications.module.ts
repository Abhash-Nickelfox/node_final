import { Module } from '@nestjs/common';
import { NotificationsService } from '@modules/notifications/notifications.service';
import { NotificationsController } from '@modules/notifications/notifications.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Notification } from '@modules/notifications/entities/notification.entity';
import { NotificationListener } from '@modules/notifications/listeners/notification.listener';
import { MailModule } from '@modules/mail/mail.module';
import { UsersModule } from '@modules/users/users.module'; // To get User entity for relations

@Module({
  imports: [TypeOrmModule.forFeature([Notification]), MailModule, UsersModule],
  controllers: [NotificationsController],
  providers: [NotificationsService, NotificationListener],
  exports: [NotificationsService],
})
export class NotificationsModule {}
