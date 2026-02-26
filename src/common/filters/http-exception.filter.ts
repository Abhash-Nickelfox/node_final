import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Inject,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Logger } from 'winston';
import { isObject } from 'lodash'; // Rule 30

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  constructor(
    private readonly httpAdapterHost: HttpAdapterHost,
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: Logger,
  ) {}

  catch(exception: unknown, host: ArgumentsHost): void {
    const { httpAdapter } = this.httpAdapterHost;

    const ctx = host.switchToHttp();
    const request = ctx.getRequest();
    const response = ctx.getResponse();

    const httpStatus =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const exceptionResponse =
      exception instanceof HttpException
        ? exception.getResponse()
        : 'Internal server error';

    // Rule 30: Use lodash.isObject to verify before spreading
    const errorObj = isObject(exceptionResponse)
      ? (exceptionResponse as Record<string, any>)
      : { message: exceptionResponse };

    const responseBody = {
      statusCode: httpStatus,
      timestamp: new Date().toISOString(),
      path: httpAdapter.getRequestUrl(request),
      method: request.method,
      ...errorObj,
    };

    // Rule 3: Cast error to Error to access stack
    this.logger.error(
      `HTTP Error: ${request.method} ${request.url} - ${httpStatus} - ${JSON.stringify(responseBody)}`,
      (exception as Error).stack,
    ); // Rule 29: Use error() for error messages

    httpAdapter.reply(response, responseBody, httpStatus);
  }
}
