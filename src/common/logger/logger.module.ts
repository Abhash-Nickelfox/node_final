import { Module } from '@nestjs/common';
import { WinstonModule } from 'nest-winston';
import { winstonConfig } from '@common/logger/winston.config';

@Module({
  imports: [
    WinstonModule.forRootAsync({
      useFactory: () => winstonConfig,
    }),
  ],
  exports: [WinstonModule],
})
export class LoggerModule {}
