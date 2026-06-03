import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

export async function setupApp(app: NestExpressApplication) {
  app.setGlobalPrefix('api');

  // Serve static files from the 'uploads' directory
  const uploadsPath = process.env.VERCEL ? '/tmp' : join(__dirname, '..', 'uploads');
  app.useStaticAssets(uploadsPath, {
    prefix: '/uploads/',
  });

  // Global Logging Interceptor
  app.useGlobalInterceptors(new LoggingInterceptor());

  // Enable CORS since frontend apps need to connect
  app.enableCors({
    origin: true, 
    credentials: true, 
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
  });

  // Global Validation Pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // strip out non-whitelisted properties
      transform: true, // auto-transform payloads to DTO instances
      transformOptions: {
        enableImplicitConversion: true, // helps with defaults and type casting
      },
      forbidNonWhitelisted: true, // throw error if non-whitelisted property is provided
    }),
  );

  // Swagger Configuration.
  const config = new DocumentBuilder()
    .setTitle('The Wild Oasis API')
    .setDescription('The backend API for The Wild Oasis admin and website applications.')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    customCssUrl:
      'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.11.8/swagger-ui.min.css',
    customJs: [
      'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.11.8/swagger-ui-bundle.js',
      'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.11.8/swagger-ui-standalone-preset.js',
    ],
  });

  return app;
}

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  await setupApp(app);
  await app.listen(process.env.PORT || 3000);
  console.log(`Application is running on: ${await app.getUrl()}`);
}

// Only bootstrap if not running as a serverless function
if (!process.env.VERCEL) {
  bootstrap();
}
