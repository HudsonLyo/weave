import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { VisitEntity } from "./entity/visit.entity.js";
import { ArticleEntity } from "../article/entity/article.entity.js";
import { StatisticsService } from "./statistics.service.js";
import { StatisticsController } from "./statistics.controller.js";

@Module({
  imports: [TypeOrmModule.forFeature([VisitEntity, ArticleEntity])],
  providers: [StatisticsService],
  controllers: [StatisticsController],
})
export class StatisticsModule {}
