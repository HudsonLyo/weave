// 文章类型
export interface Article {
  id: number;
  categoryId: number;
  title: string;
  summary: string;
  content: string;
  cover: string;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
}
