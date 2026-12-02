import {
    CallHandler,
    ExecutionContext,
    Injectable,
    NestInterceptor,
  } from '@nestjs/common';
  import { Observable } from 'rxjs';
  import { map } from 'rxjs/operators';
  
  @Injectable()
  export class TransformInterceptor<T> implements NestInterceptor<T, any> {
    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
      const ctx = context.switchToHttp();
      const request = ctx.getRequest();
      const response = ctx.getResponse();
  
      return next.handle().pipe(
        map((res) => {
          const statusCode = response.statusCode;
  
          // Jika hasil dari service sudah mengandung property 'pagination' (dari Get All)
          if (res && typeof res === 'object' && 'pagination' in res) {
            return {
              success: true,
              statusCode,
              message: res.message || 'Data berhasil diperoleh',
              data: res.data,
              pagination: res.pagination,
              timestamp: new Date().toISOString(),
              path: request.url,
            };
          }
  
          // Untuk Delete yang mengembalikan null atau message
          const isDeleteNull = res === null || res === undefined;
  
          return {
            success: true,
            statusCode,
            message:
              res?.message ||
              (statusCode === 201
                ? 'Data berhasil dibuat'
                : 'Data berhasil diproses'),
            data: isDeleteNull ? null : res?.data !== undefined ? res.data : res,
            timestamp: new Date().toISOString(),
            path: request.url,
          };
        }),
      );
    }
  }