// 分类分页查询参数
export interface CategoryPageQuery {
  name?: string;
  pageNum: number;
  pageSize: number;
}

// 分类列表查询参数
export interface CategoryListQuery {
  name?: string;
}

// 分类详情查询参数
export interface CategoryDetailQuery {
  id: number;
}

// 删除分类查询参数
export interface DeleteCategoryQuery {
  id: number;
}

// 创建分类请求体
export interface CreateCategoryPayload {
  name: string;
  sortOrder: number;
}

// 更新分类请求体
export interface UpdateCategoryPayload {
  id: number;
  name: string;
  sortOrder: number;
}
