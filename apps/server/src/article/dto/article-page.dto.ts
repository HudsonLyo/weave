import { Type } from "class-transformer";
import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from "class-validator";
import type { ArticlePageQuery } from "@weave/types";

export class ArticlePageDto implements ArticlePageQuery {
  @IsString()
  @IsOptional()
  title?: string;

  @IsInt()
  @IsOptional()
  @Type(() => Number)
  categoryId?: number;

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
