import { NestFactory, HttpAdapterHost } from '@nestjs/core';
import { AppModule } from '@app/app.module';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import * as cookieParser from 'cookie-parser';
import helmet from 'helmet';
import { AllExceptionsFilter } from '@common/filters/http-exception.filter';
import { ResponseTransformInterceptor } from '@common/interceptors/response-transform.interceptor';
import { LoggingInterceptor } from '@common/interceptors/logging.interceptor';
import { WINSTON_MODULE_NEST_PROVIDER, WINSTON_MODULE_PROVIDER } from 'nest-winston';
import * as path from 'path';
import * as fs from 'fs';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const configService = app.get(ConfigService);

  // Create necessary directories
  const uploadDest = configService.get<string>('UPLOAD_DEST') ?? './uploads';
  if (!fs.existsSync(uploadDest)) {
    fs.mkdirSync(uploadDest, { recursive: true });
  }
  const logDir = configService.get<string>('LOG_DIR') ?? './logs';
  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
  }
  const dbPath = configService.get<string>('DATABASE_URL') ?? './data/my_app11.db';
  const dbDir = path.dirname(dbPath);
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

  // Global Logger (Winston)
  app.useLogger(app.get(WINSTON_MODULE_NEST_PROVIDER));
  const winstonLogger = app.get(WINSTON_MODULE_PROVIDER);

  // Global Pipes
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    transformOptions: {
      enableImplicitConversion: true,
    },
  }));

  // Global Filters
  const httpAdapterHost = app.get(HttpAdapterHost); // Get the full HttpAdapterHost instance
  app.useGlobalFilters(new AllExceptionsFilter(httpAdapterHost, winstonLogger));

  // Global Interceptors
  app.useGlobalInterceptors(
    new ResponseTransformInterceptor(),
    new LoggingInterceptor(winstonLogger),
  );

  // Security
  app.use(helmet());
  app.enableCors({
    origin: true, // Allow all origins for simplicity, configure for production
    credentials: true,
  });

  // Cookie Parser
  app.use(cookieParser());

  // Set global prefix for API
  app.setGlobalPrefix('api/v1');

  const port = configService.get<number>('PORT') ?? 3000;
  await app.listen(port);
  winstonLogger.info(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();
