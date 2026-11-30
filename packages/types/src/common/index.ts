export interface ApiResponse<T> {
  code: number;
  msg: string;
  data: T | null;
}

export interface Paginated<T> {
  rows: T[];
  total: number;
  pageNum: number;
  pageSize: number;
}
