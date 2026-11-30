import request from "@/utils/request";
import type {
  CategoryPageQuery,
  CategoryListQuery,
  CategoryDetailQuery,
  CreateCategoryPayload,
  UpdateCategoryPayload,
  DeleteCategoryQuery,
  CategoryPageData,
  CategoryListData,
  CategoryDetailData,
} from "@weave/types";

export const fetchCategoryPage = (params: CategoryPageQuery) => {
  return request.get<CategoryPageData>("/category/page", params);
};

export const fetchCategoryList = (params?: CategoryListQuery) => {
  return request.get<CategoryListData>("/category/list", params);
};

export const fetchCategoryDetail = (params: CategoryDetailQuery) => {
  return request.get<CategoryDetailData>("/category/detail", params);
};

export const createCategory = (data: CreateCategoryPayload) => {
  return request.post<null>("/category/create", data);
};

export const updateCategory = (data: UpdateCategoryPayload) => {
  return request.put<null>("/category/update", data);
};

export const deleteCategory = (params: DeleteCategoryQuery) => {
  return request.del<null>("/category/delete", params);
};
