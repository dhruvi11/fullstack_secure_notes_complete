import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global API prefix → all routes start with /api
  app.setGlobalPrefix('api');

  // Global validation → prevents unwanted fields
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  // Swagger setup
  const options = new DocumentBuilder()
    .setTitle('Secure Notes API')
    .setDescription('Auth + notes API')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, options);
  SwaggerModule.setup('api/docs', app, document);

  // ⚠️ IMPORTANT: Listen on 0.0.0.0 for mobile/Postman LAN access
  await app.listen(3000, "0.0.0.0");

  console.log(`Server running on ${await app.getUrl()}`);
}
bootstrap();
