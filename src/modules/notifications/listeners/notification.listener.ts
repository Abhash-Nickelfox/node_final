import { Injectable, Logger } from '@nestjs/common'; // Rule 29
import { OnEvent } from '@nestjs/event-emitter';
import { NotificationEvent } from '@modules/notifications/events/notification.event';
import { MailService } from '@modules/mail/mail.service';
import { UsersService } from '@modules/users/users.service';

@Injectable()
export class NotificationListener {
  private readonly logger = new Logger(NotificationListener.name); // Rule 29

  constructor(
    private readonly mailService: MailService,
    private readonly usersService: UsersService,
  ) {}

  @OnEvent('notification.sent')
  async handleNotificationSentEvent(event: NotificationEvent) {
    this.logger.log(`Notification event received: ${JSON.stringify(event.payload)}`); // Rule 29

    if (event.payload.sendEmail && event.payload.userId) {
      const user = await this.usersService.findOne(event.payload.userId); // Rule 6
      if (user && user.email) {
        await this.mailService.sendNotification(
          user.email,
          `[my_app11] ${event.payload.title}`,
          event.payload.message,
        );
        this.logger.log(`Email notification dispatched for user ${user.id}`); // Rule 29
      } else {
        this.logger.warn(`Could not send email notification: User ${event.payload.userId} not found or has no email.`); // Rule 29
      }
    }
  }
}
