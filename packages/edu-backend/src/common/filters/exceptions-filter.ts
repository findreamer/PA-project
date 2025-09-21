import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { RESPONSE_CODE_MSG } from '../constant/response';

@Catch()
export class ExceptionsFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const exceptionResponse =
      exception instanceof HttpException ? exception?.getResponse() : exception;

    // 统一错误响应格式
    const errorResponse = {
      code: status,
      message:
        typeof exceptionResponse === 'string'
          ? exceptionResponse
          : ((exceptionResponse as any).message ??
            RESPONSE_CODE_MSG[status] ??
            '服务器异常'),
      timestamp: new Date().toISOString(),
      path: request.url,
      data: null,
    };

    response.status(200).json(errorResponse);
  }
}
