import type { Paginated } from "../common";
import type { Category } from "./domain";

// 分类分页响应体
export type CategoryPageData = Paginated<Category>;

// 分类列表响应体
export type CategoryListData = Category[];

// 分类详情响应体
export type CategoryDetailData = Category;
