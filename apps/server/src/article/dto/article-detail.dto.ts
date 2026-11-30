import { Type } from "class-transformer";
import { IsNotEmpty, IsInt } from "class-validator";
import type { ArticleDetailQuery } from "@weave/types";

export class ArticleDetailDto implements ArticleDetailQuery {
  @IsNotEmpty()
  @IsInt()
  @Type(() => Number)
  id: number;
}
