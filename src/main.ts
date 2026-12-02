import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './helpers/http-exception.filter';
import { TransformInterceptor } from './helpers/transform.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 1. URL Versioning sesuai standar (/api/v1/...)
  app.setGlobalPrefix('api/v1');

  // 2. Global ValidationPipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  // 3. Global Response & Error Envelope
  app.useGlobalInterceptors(new TransformInterceptor());
  app.useGlobalFilters(new AllExceptionsFilter());

  // 4. Swagger Setup
  const config = new DocumentBuilder()
    .setTitle('SYNC API - Latihan')
    .setDescription('Dokumentasi API sesuai standar SYNC API')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(3000);
}
bootstrap();