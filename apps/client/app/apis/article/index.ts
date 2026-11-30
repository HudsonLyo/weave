import type {
  ApiResponse,
  ArticlePageQuery,
  ArticleLatestQuery,
  ArticleRecommendQuery,
  ArticleDetailQuery,
  ArticlePageData,
  ArticleLatestData,
  ArticleRecommendData,
  ArticleDetailData,
  ViewArticlePayload,
} from "@weave/types";

// 文章分页查询
export const fetchArticlePage = async (query: ArticlePageQuery) => {
  return useRequest()<ApiResponse<ArticlePageData>>("/article/page", {
    method: "GET",
    query,
  });
};

// 文章最新查询
export const fetchArticleLatest = async (query: ArticleLatestQuery) => {
  return useRequest()<ApiResponse<ArticleLatestData>>("/article/latest", {
    method: "GET",
    query,
  });
};

// 文章推荐查询
export const fetchArticleRecommend = async (query: ArticleRecommendQuery) => {
  return useRequest()<ApiResponse<ArticleRecommendData>>("/article/recommend", {
    method: "GET",
    query,
  });
};

// 文章详情查询
export const fetchArticleDetail = async (query: ArticleDetailQuery) => {
  return useRequest()<ApiResponse<ArticleDetailData>>(`/article/detail`, {
    method: "GET",
    query,
  });
};

// 文章查看统计
export const articleView = async (payload: ViewArticlePayload) => {
  return useRequest()<ApiResponse<void>>("/article/view", {
    method: "POST",
    body: payload,
  });
};
