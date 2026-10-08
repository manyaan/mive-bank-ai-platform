import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ProductModule } from './modules/product.module.js';

async function bootstrap() {
  const app = await NestFactory.create(ProductModule);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
