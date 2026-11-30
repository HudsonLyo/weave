import { Type } from "class-transformer";
import { IsNotEmpty, IsInt } from "class-validator";
import type { CategoryDetailQuery } from "@weave/types";

export class CategoryDetailDto implements CategoryDetailQuery {
  @IsNotEmpty()
  @IsInt()
  @Type(() => Number)
  id: number;
}
