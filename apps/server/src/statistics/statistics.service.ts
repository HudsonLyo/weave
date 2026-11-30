import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { VisitEntity } from "./entity/visit.entity.js";
import { ArticleEntity } from "../article/entity/article.entity.js";
import { Repository } from "typeorm";
import type { StatisticsMergeData } from "@weave/types";

@Injectable()
export class StatisticsService {
  constructor(
    @InjectRepository(VisitEntity) private readonly visitRepository: Repository<VisitEntity>,
    @InjectRepository(ArticleEntity) private readonly articleRepository: Repository<ArticleEntity>,
  ) {}

  async visit(ip: string): Promise<void> {
    await this.visitRepository.insert({ ip });
  }

  async merge(): Promise<StatisticsMergeData> {
    const [views, articles, visits, visitors] = await Promise.all([
      this.articleRepository.sum("viewCount"),
      this.articleRepository.count(),
      this.visitRepository.count(),
      this.visitRepository
        .createQueryBuilder("visit")
        .select("COUNT(DISTINCT visit.ip)", "count")
        .getRawOne<{ count: number }>(),
    ]);

    return {
      views: Number(views ?? 0),
      articles,
      visits,
      visitors: Number(visitors?.count ?? 0),
    };
  }
}
