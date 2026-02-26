import { IsString, IsNotEmpty, IsOptional, IsUUID, IsBoolean } from 'class-validator'; // Rule 36

export class SendNotificationDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  message: string;

  @IsOptional()
  @IsUUID()
  userId?: string; // Target user for the notification. If null, it's a system-wide notification.

  @IsOptional()
  @IsBoolean()
  sendEmail?: boolean; // Whether to send an email notification as well
}
