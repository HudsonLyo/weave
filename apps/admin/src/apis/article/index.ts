import request from "@/utils/request";
import type {
  ArticlePageQuery,
  ArticleDetailQuery,
  CreateArticlePayload,
  UpdateArticlePayload,
  DeleteArticleQuery,
  ArticleDetailData,
  ArticlePageData,
} from "@weave/types";

export const fetchArticlePage = (params: ArticlePageQuery) => {
  return request.get<ArticlePageData>("/article/page", params);
};

export const fetchArticleDetail = (params: ArticleDetailQuery) => {
  return request.get<ArticleDetailData>("/article/detail", params);
};

export const createArticle = (data: CreateArticlePayload) => {
  return request.post<null>("/article/create", data);
};

export const updateArticle = (data: UpdateArticlePayload) => {
  return request.put<null>("/article/update", data);
};

export const deleteArticle = (params: DeleteArticleQuery) => {
  return request.del<null>("/article/delete", params);
};
