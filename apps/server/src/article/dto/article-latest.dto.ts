import { Type } from "class-transformer";
import { IsNotEmpty, IsInt } from "class-validator";
import type { ArticleLatestQuery } from "@weave/types";

export class ArticleLatestDto implements ArticleLatestQuery {
  @IsNotEmpty()
  @IsInt()
  @Type(() => Number)
  count: number;
}
