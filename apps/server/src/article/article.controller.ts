import { Body, Controller, Delete, Get, Post, Put, Query } from "@nestjs/common";
import { ArticleService } from "./article.service.js";
import { Public } from "../decorators/public.decorator.js";
import {
  ArticlePageDto,
  ArticleLatestDto,
  ArticleDetailDto,
  DeleteArticleDto,
  ArticleRecommendDto,
  CreateArticleDto,
  UpdateArticleDto,
} from "./dto/index.js";
import { ViewArticleDto } from "./dto/view-article.dto.js";
import { Throttle } from "@nestjs/throttler";

@Controller("article")
export class ArticleController {
  constructor(private readonly articleService: ArticleService) {}

  @Public()
  @Get("page")
  async getArticlePage(@Query() query: ArticlePageDto) {
    return this.articleService.page(query);
  }

  @Public()
  @Get("latest")
  async getArticleLatest(@Query() query: ArticleLatestDto) {
    return this.articleService.latest(query);
  }

  @Public()
  @Get("recommend")
  async getArticleRecommend(@Query() query: ArticleRecommendDto) {
    return this.articleService.recommend(query);
  }

  @Public()
  @Get("detail")
  async getArticleDetail(@Query() query: ArticleDetailDto) {
    return this.articleService.detail(query);
  }

  @Post("create")
  async createArticle(@Body() body: CreateArticleDto) {
    return this.articleService.create(body);
  }

  @Put("update")
  async updateArticle(@Body() body: UpdateArticleDto) {
    return this.articleService.update(body);
  }

  @Delete("delete")
  async deleteArticle(@Query() query: DeleteArticleDto) {
    return this.articleService.delete(query);
  }

  @Public()
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @Post("view")
  async viewArticle(@Body() body: ViewArticleDto) {
    return this.articleService.view(body);
  }
}
