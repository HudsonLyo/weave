import type { ApiResponse, CategoryListQuery, CategoryListData } from "@weave/types";

export const fetchCategoryList = async (query?: CategoryListQuery) => {
  return useRequest()<ApiResponse<CategoryListData>>("/category/list", {
    method: "GET",
    query,
  });
};
