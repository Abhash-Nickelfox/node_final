import { Module } from '@nestjs/common';
import { MailerModule } from '@nestjs-modules/mailer';
import { HandlebarsAdapter } from '@nestjs-modules/mailer/dist/adapters/handlebars.adapter';
import { MailService } from '@modules/mail/mail.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import * as path from 'path';

@Module({
  imports: [
    MailerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        transport: {
          host: configService.get<string>('MAIL_HOST') || 'smtp.example.com',
          port: configService.get<number>('MAIL_PORT') || 587,
          secure: false, // Use 'true' for 465, 'false' for other ports
          auth: {
            user: configService.get<string>('MAIL_USER') || 'user@example.com',
            pass: configService.get<string>('MAIL_PASSWORD') || 'password',
          },
        },
        defaults: {
          from: configService.get<string>('MAIL_FROM') || '"No Reply" <no-reply@example.com>',
        },
        template: {
          dir: path.join(__dirname, '../../templates/mail'),
          adapter: new HandlebarsAdapter(),
          options: {
            strict: true,
          },
        },
      }),
    }),
  ],
  providers: [MailService],
  exports: [MailService], // Rule 11: MailModule exports MailService
})
export class MailModule {}
