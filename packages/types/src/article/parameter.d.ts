// 文章分页查询参数
export interface ArticlePageQuery {
  pageNum: number;
  pageSize: number;
  title?: string;
  categoryId?: number;
}

// 文章最新查询参数
export interface ArticleLatestQuery {
  count: number;
}

// 文章推荐查询参数
export interface ArticleRecommendQuery {
  id: number;
  count: number;
}

// 文章详情查询参数
export interface ArticleDetailQuery {
  id: number;
}

// 删除文章参数
export interface DeleteArticleQuery {
  id: number;
}

// 创建文章参数
export interface CreateArticlePayload {
  categoryId: number;
  title: string;
  summary: string;
  content: string;
  cover: string;
}

// 更新文章参数
export interface UpdateArticlePayload {
  id: number;
  categoryId: number;
  title: string;
  summary: string;
  content: string;
  cover: string;
}

// 文章访问量增加参数
export interface ViewArticlePayload {
  id: number;
}
