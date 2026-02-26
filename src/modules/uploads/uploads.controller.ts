import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
  ParseFilePipe,
  MaxFileSizeValidator,
  FileTypeValidator,
  Req, // Rule 32
  BadRequestException, // Rule 16
  Get,
  Param,
  Res,
  NotFoundException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { Request as ExpressRequest, Response as ExpressResponse } from 'express'; // Rule 9
import { UploadsService } from '@modules/uploads/uploads.service';
import { JwtAuthGuard } from '@modules/auth/guards/jwt-auth.guard';
import { UseGuards } from '@nestjs/common';
import { User } from '@modules/users/entities/user.entity';

@UseGuards(JwtAuthGuard)
@Controller('uploads')
export class UploadsController {
  constructor(private readonly uploadsService: UploadsService) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: process.env.UPLOAD_DEST ?? './uploads', // Rule 22
        filename: (req: ExpressRequest, file: Express.Multer.File, cb: (err: Error | null, name: string) => void) => { // Rule 12
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, `${file.fieldname}-${uniqueSuffix}-${file.originalname}`);
        },
      }),
    }),
  )
  async uploadFile(
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 1024 * 1024 * 5 }), // 5MB
          new FileTypeValidator({ fileType: /(jpg|jpeg|png|gif|pdf|doc|docx|xls|xlsx)$/ }),
        ],
      }),
    )
    file: Express.Multer.File,
    @Req() req: ExpressRequest, // Rule 32
  ) {
    if (!file) {
      throw new BadRequestException('No file uploaded'); // Rule 16
    }

    const user = req.user as User;
    const fileRecord = await this.uploadsService.createFileRecord(
      file.filename,
      file.mimetype,
      file.size,
      file.path,
      user.id,
    );

    return {
      message: 'File uploaded successfully', // Rule 42
      file: {
        id: fileRecord.id,
        filename: fileRecord.filename,
        mimetype: fileRecord.mimetype,
        size: fileRecord.size,
        path: fileRecord.path,
      },
    };
  }

  @Get(':id')
  async getFile(@Param('id') id: string, @Res() res: ExpressResponse) {
    const fileRecord = await this.uploadsService.findFileById(id); // Rule 6
    if (!fileRecord) {
      throw new NotFoundException(`File with ID "${id}" not found`); // Rule 16
    }

    res.set({
      'Content-Type': fileRecord.mimetype,
      'Content-Disposition': `inline; filename="${fileRecord.filename}"`,
    });
    return res.sendFile(fileRecord.path, { root: './' });
  }
}
