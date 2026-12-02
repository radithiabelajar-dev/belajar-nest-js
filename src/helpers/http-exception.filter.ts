import {
    ArgumentsHost,
    Catch,
    ExceptionFilter,
    HttpException,
    HttpStatus,
  } from '@nestjs/common';
  import { Request, Response } from 'express';
  
  @Catch()
  export class AllExceptionsFilter implements ExceptionFilter {
    catch(exception: unknown, host: ArgumentsHost) {
      const ctx = host.switchToHttp();
      const response = ctx.getResponse<Response>();
      const request = ctx.getRequest<Request>();
  
      let status = HttpStatus.INTERNAL_SERVER_ERROR;
      let message = 'Terjadi kesalahan pada server';
      let code = 'INTERNAL_SERVER_ERROR';
      let details: any = null;
  
      if (exception instanceof HttpException) {
        status = exception.getStatus();
        const exceptionResponse = exception.getResponse() as any;
  
        if (status === HttpStatus.BAD_REQUEST && Array.isArray(exceptionResponse?.message)) {
          // Format khusus VALIDATION_ERROR dari class-validator
          code = 'VALIDATION_ERROR';
          message = 'Validasi request gagal';
          details = exceptionResponse.message.map((msg: string) => {
            const field = msg.split(' ')[0];
            return { field, messages: [msg] };
          });
        } else {
          message =
            typeof exceptionResponse === 'string'
              ? exceptionResponse
              : exceptionResponse?.message || exception.message;
          code = this.mapStatusToCode(status);
        }
      } else {
        // Log error internal hanya di terminal server, jangan kirim ke client
        console.error('Unhandled Exception:', exception);
      }
  
      response.status(status).json({
        success: false,
        statusCode: status,
        message,
        error: {
          code,
          details,
        },
        timestamp: new Date().toISOString(),
        path: request.url,
      });
    }
  
    private mapStatusToCode(status: number): string {
      const map: Record<number, string> = {
        400: 'BAD_REQUEST',
        401: 'UNAUTHORIZED',
        403: 'FORBIDDEN',
        404: 'NOT_FOUND',
        409: 'CONFLICT',
        422: 'UNPROCESSABLE_ENTITY',
        429: 'TOO_MANY_REQUESTS',
      };
      return map[status] || 'INTERNAL_SERVER_ERROR';
    }
  }