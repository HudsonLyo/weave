import { Type } from "class-transformer";
import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from "class-validator";
import type { CategoryPageQuery } from "@weave/types";

export class CategoryPageDto implements CategoryPageQuery {
  @IsString()
  @IsOptional()
  name?: string;

  @IsNotEmpty()
  @IsInt()
  @Min(1)
  @Type(() => Number)
  pageNum: number;

  @IsNotEmpty()
  @IsInt()
  @Min(1)
  @Type(() => Number)
  pageSize: number;
}
