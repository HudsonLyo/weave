import type { Article } from "./domain";
import type { Paginated } from "../common";

// 文章分页响应体
export type ArticlePageData = Paginated<Omit<Article, "content">>;

// 最新文章响应体
export type ArticleLatestData = Omit<Article, "content">[];

// 推荐文章响应体
export type ArticleRecommendData = Omit<Article, "content">[];

// 文章详情响应体
export type ArticleDetailData = Article;
