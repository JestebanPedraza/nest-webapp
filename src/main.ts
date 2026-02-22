import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      // necesario para excluir campos undefined en el updateDto, ya que el DTO tiene todos los campos como opcionales
      transformOptions: {
        exposeUnsetFields: false
      }
    })
  )
  await app.listen(process.env.PORT ?? 3000);
  
}
bootstrap();
