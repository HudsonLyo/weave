import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ArticleEntity } from "./entity/article.entity.js";
import { ArticleService } from "./article.service.js";
import { ArticleController } from "./article.controller.js";

@Module({
  imports: [TypeOrmModule.forFeature([ArticleEntity])],
  providers: [ArticleService],
  controllers: [ArticleController],
  exports: [TypeOrmModule],
})
export class ArticleModule {}
