import { Type } from "class-transformer";
import { IsNotEmpty, IsInt, Min } from "class-validator";
import type { ArticleRecommendQuery } from "@weave/types";

export class ArticleRecommendDto implements ArticleRecommendQuery {
  @Type(() => Number)
  @IsNotEmpty()
  @IsInt()
  id: number;

  @Type(() => Number)
  @IsNotEmpty()
  @IsInt()
  @Min(1)
  count: number;
}
