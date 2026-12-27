import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import type { Request, Response } from 'express';

// global error handling
@Catch(HttpException)
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const req = ctx.getRequest<Request>();
    const res = ctx.getResponse<Response>();
    const status = exception.getStatus();
    const error = exception.getResponse();

    res.status(status).json({
      success: false,
      statusCode: status,
      message:
        typeof error === 'string'
          ? error
          : (error as { message: unknown }).message,
      path: req.originalUrl,
    });
  }
}
