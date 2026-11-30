import { Module } from "@nestjs/common";
import { APP_GUARD } from "@nestjs/core";
import TypeormConfig from "./config/typeorm.config.js";
import EnvConfig from "./config/env.config.js";
import JwtConfig from "./config/jwt.config.js";
import ThrottlerConfig from "./config/throttler.config.js";
import { AuthModule } from "./auth/auth.module.js";
import { CategoryModule } from "./category/category.module.js";
import { ArticleModule } from "./article/article.module.js";
import { StatisticsModule } from "./statistics/statistics.module.js";
import { JwtGuard } from "./guards/jwt.guard.js";
import { ThrottlerGuard } from "@nestjs/throttler";

@Module({
  imports: [
    EnvConfig,
    TypeormConfig,
    JwtConfig,
    ThrottlerConfig,
    AuthModule,
    CategoryModule,
    ArticleModule,
    StatisticsModule,
  ],
  controllers: [],
  providers: [
    { provide: APP_GUARD, useClass: JwtGuard },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}
