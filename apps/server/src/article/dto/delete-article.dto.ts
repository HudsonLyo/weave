import { Type } from "class-transformer";
import { IsNotEmpty, IsInt } from "class-validator";
import type { DeleteArticleQuery } from "@weave/types";

export class DeleteArticleDto implements DeleteArticleQuery {
  @IsNotEmpty()
  @IsInt()
  @Type(() => Number)
  id: number;
}
