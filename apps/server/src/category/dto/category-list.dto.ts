import { IsOptional, IsString } from "class-validator";
import type { CategoryListQuery } from "@weave/types";

export class CategoryListDto implements CategoryListQuery {
  @IsString()
  @IsOptional()
  name?: string;
}
