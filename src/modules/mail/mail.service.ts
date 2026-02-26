import { Injectable, Logger } from '@nestjs/common'; // Rule 29
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name); // Rule 29

  constructor(private readonly mailerService: MailerService) {}

  async sendWelcome(to: string, name: string): Promise<void> {
    try {
      await this.mailerService.sendMail({
        to,
        subject: 'Welcome to my_app11!',
        template: 'welcome', // Corresponds to welcome.hbs
        context: {
          name,
          appName: 'my_app11',
        },
      });
      this.logger.log(`Welcome email sent to ${to}`); // Rule 29
    } catch (error) {
      this.logger.error(`Failed to send welcome email to ${to}: ${(error as Error).message}`, (error as Error).stack); // Rule 3
    }
  }

  async sendPasswordReset(to: string, name: string, resetLink: string): Promise<void> {
    try {
      await this.mailerService.sendMail({
        to,
        subject: 'Password Reset Request for my_app11',
        template: 'password-reset', // Corresponds to password-reset.hbs
        context: {
          name,
          resetLink,
          appName: 'my_app11',
        },
      });
      this.logger.log(`Password reset email sent to ${to}`); // Rule 29
    } catch (error) {
      this.logger.error(`Failed to send password reset email to ${to}: ${(error as Error).message}`, (error as Error).stack); // Rule 3
    }
  }

  async sendNotification(to: string, subject: string, message: string): Promise<void> {
    try {
      await this.mailerService.sendMail({
        to,
        subject,
        html: `<p>${message}</p><p>This is an automated notification from my_app11.</p>`,
      });
      this.logger.log(`Notification email sent to ${to} with subject: ${subject}`); // Rule 29
    } catch (error) {
      this.logger.error(`Failed to send notification email to ${to}: ${(error as Error).message}`, (error as Error).stack); // Rule 3
    }
  }
}
