import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());
  const PORT = process.env.PORT || 3005
  const HOST = process.env.HOST || 'localhost'
  await app.listen(PORT, HOST, () => console.log(`server running at http://${HOST}:${PORT}`));
}
bootstrap();
