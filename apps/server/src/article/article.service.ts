import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ArticleEntity } from "./entity/article.entity.js";
import { FindOptionsWhere, In, Like, Not, Repository } from "typeorm";
import type {
  ArticlePageDto,
  ArticleLatestDto,
  ArticleRecommendDto,
  ArticleDetailDto,
  CreateArticleDto,
  UpdateArticleDto,
  DeleteArticleDto,
} from "./dto/index.js";
import type {
  ArticlePageData,
  ArticleDetailData,
  ArticleLatestData,
  ArticleRecommendData,
} from "@weave/types";
import { ViewArticleDto } from "./dto/view-article.dto.js";

@Injectable()
export class ArticleService {
  constructor(
    @InjectRepository(ArticleEntity)
    private readonly articleRepository: Repository<ArticleEntity>,
  ) {}

  // 获取文章分页
  async page(query: ArticlePageDto): Promise<ArticlePageData> {
    const { pageNum, pageSize, title, categoryId } = query;
    const where: FindOptionsWhere<ArticleEntity> = {};
    if (categoryId) where.categoryId = categoryId;
    if (title) where.title = Like(`%${title}%`);

    const getArticles = async () => {
      return this.articleRepository.find({
        select: {
          id: true,
          categoryId: true,
          title: true,
          summary: true,
          cover: true,
          viewCount: true,
          createdAt: true,
          updatedAt: true,
        },
        where,
        order: { createdAt: "DESC", id: "DESC" },
        skip: (pageNum - 1) * pageSize,
        take: pageSize,
      });
    };

    const getTotal = async () => this.articleRepository.count({ where });

    const [articles, total] = await Promise.all([getArticles(), getTotal()]);

    return {
      rows: articles.map((article) => ({
        ...article,
        createdAt: article.createdAt.toISOString(),
        updatedAt: article.updatedAt.toISOString(),
      })),
      total,
      pageNum,
      pageSize,
    };
  }

  // 获取最新文章
  async latest(query: ArticleLatestDto): Promise<ArticleLatestData> {
    const { count } = query;
    const articles = await this.articleRepository.find({
      select: {
        id: true,
        categoryId: true,
        title: true,
        summary: true,
        cover: true,
        viewCount: true,
        createdAt: true,
        updatedAt: true,
      },
      order: { createdAt: "DESC", id: "DESC" },
      take: Number.isInteger(count) && count > 0 ? count : 10,
    });
    return articles.map((article) => ({
      ...article,
      createdAt: article.createdAt.toISOString(),
      updatedAt: article.updatedAt.toISOString(),
    }));
  }

  // 获取推荐文章
  async recommend(query: ArticleRecommendDto): Promise<ArticleRecommendData> {
    const { id, count } = query;
    const take = Number.isInteger(count) && count > 0 ? count : 10;

    const currentArticle = await this.articleRepository.findOne({
      where: { id },
      select: { categoryId: true },
    });

    if (!currentArticle) throw new NotFoundException(`article ${id} not found`);

    // 只查同分类下的主键 ID，走 idx__articles__category_id 索引，不触碰 longtext content
    const idRows = await this.articleRepository.find({
      where: { categoryId: currentArticle.categoryId, id: Not(id) },
      select: { id: true },
    });
    if (!idRows.length) return [];

    // Fisher-Yates 洗牌取前 N 个，替代 ORDER BY RAND() 的文件排序
    const candidateIds = idRows.map((row) => row.id);
    for (let i = candidateIds.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = candidateIds[i]!;
      candidateIds[i] = candidateIds[j]!;
      candidateIds[j] = temp;
    }
    const randomIds = candidateIds.slice(0, take);

    const articles = await this.articleRepository.find({
      where: { id: In(randomIds) },
      select: {
        id: true,
        categoryId: true,
        title: true,
        summary: true,
        cover: true,
        viewCount: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return articles.map((article) => ({
      ...article,
      createdAt: article.createdAt.toISOString(),
      updatedAt: article.updatedAt.toISOString(),
    }));
  }

  // 获取文章详情
  async detail(query: ArticleDetailDto): Promise<ArticleDetailData> {
    const { id } = query;
    const article = await this.articleRepository.findOneBy({ id });
    if (!article) throw new NotFoundException(`article ${id} not found`);
    return {
      ...article,
      createdAt: article.createdAt.toISOString(),
      updatedAt: article.updatedAt.toISOString(),
    };
  }

  // 创建文章
  async create(body: CreateArticleDto): Promise<void> {
    const article = this.articleRepository.create(body);
    await this.articleRepository.save(article);
  }

  // 更新文章
  async update(body: UpdateArticleDto): Promise<void> {
    const { id, ...rest } = body;
    if (!Object.keys(rest).length) throw new BadRequestException("update fields are required");
    const result = await this.articleRepository.update(id, rest);
    if (result.affected === 0) throw new NotFoundException(`article ${id} not found`);
  }

  // 删除文章
  async delete(query: DeleteArticleDto): Promise<void> {
    const { id } = query;
    const result = await this.articleRepository.delete(id);
    if (!result.affected) throw new NotFoundException(`article ${id} not found`);
  }

  // 文章阅读数增加
  async view(query: ViewArticleDto): Promise<void> {
    const { id } = query;
    const result = await this.articleRepository.increment({ id }, "viewCount", 1);
    if (!result.affected) throw new NotFoundException(`article ${id} not found`);
  }
}
