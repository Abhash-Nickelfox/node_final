import { Module } from '@nestjs/common';
import { UsersService } from '@modules/users/users.service';
import { UsersController } from '@modules/users/users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '@modules/users/entities/user.entity';
import { Role } from '@modules/users/entities/role.entity';
// Removed FileUpload import as it's not directly managed by UsersModule
// import { FileUpload } from '@modules/uploads/entities/file-upload.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Role])], // Removed FileUpload from here
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService, TypeOrmModule], // Export TypeOrmModule to allow other modules to inject User/Role repositories
})
export class UsersModule {}
