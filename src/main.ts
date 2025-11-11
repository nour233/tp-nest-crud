// main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Activer la validation globale
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,       // Supprime les propriétés non déclarées dans le DTO
      forbidNonWhitelisted: true, // Renvoie une erreur si des propriétés non autorisées sont envoyées
      transform: true,       // Transforme automatiquement les payloads en instances de classes
    }),
  );

  await app.listen(3000);
}
bootstrap();
