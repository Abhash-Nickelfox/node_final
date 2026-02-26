import { Module } from '@nestjs/common';
import { UploadsService } from '@modules/uploads/uploads.service';
import { UploadsController } from '@modules/uploads/uploads.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FileUpload } from '@modules/uploads/entities/file-upload.entity'; // Rule 31
import { UsersModule } from '@modules/users/users.module'; // To get User entity for relations

@Module({
  imports: [TypeOrmModule.forFeature([FileUpload]), UsersModule], // Rule 31
  controllers: [UploadsController],
  providers: [UploadsService],
  exports: [UploadsService],
})
export class UploadsModule {}
