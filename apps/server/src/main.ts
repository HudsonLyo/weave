import type { NestExpressApplication } from "@nestjs/platform-express";
import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { RequestInterceptor } from "./interceptors/request.interceptor.js";
import { RequestFilter } from "./filters/request.filter.js";
import { AppModule } from "./app.module.js";
import { ServerEnum } from "./enum/server.enum.js";

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const configService = app.get(ConfigService);
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.useGlobalInterceptors(new RequestInterceptor());
  app.useGlobalFilters(new RequestFilter());
  app.setGlobalPrefix("/api");
  app.enableCors({
    origin: [
      configService.get<string>(ServerEnum.CLIENT_CORS_ORIGINS)!,
      configService.get<string>(ServerEnum.ADMIN_CORS_ORIGINS)!,
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
    credentials: true,
    maxAge: 86400,
  });
  await app.listen(configService.get<number>(ServerEnum.SERVER_PORT)!);
}

await bootstrap();
