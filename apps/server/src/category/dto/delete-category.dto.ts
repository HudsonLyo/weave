import { IsNotEmpty, IsInt } from "class-validator";
import { Type } from "class-transformer";
import type { DeleteCategoryQuery } from "@weave/types";

export class DeleteCategoryDto implements DeleteCategoryQuery {
  @IsNotEmpty()
  @IsInt()
  @Type(() => Number)
  id: number;
}
