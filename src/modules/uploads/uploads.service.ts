import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FileUpload } from '@modules/uploads/entities/file-upload.entity'; // Rule 31

@Injectable()
export class UploadsService {
  constructor(
    @InjectRepository(FileUpload)
    private readonly fileUploadRepository: Repository<FileUpload>,
  ) {}

  async createFileRecord(
    filename: string,
    mimetype: string,
    size: number,
    path: string,
    userId?: string,
  ): Promise<FileUpload> {
    const fileRecord = this.fileUploadRepository.create({ // Rule 7
      filename,
      mimetype,
      size,
      path,
      userId: userId ?? undefined, // Rule 18
    });
    return this.fileUploadRepository.save(fileRecord);
  }

  async findFileById(id: string): Promise<FileUpload | null> { // Rule 6
    return this.fileUploadRepository.findOne({ where: { id } });
  }
}
