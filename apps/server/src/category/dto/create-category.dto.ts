import { IsInt, IsNotEmpty, IsString, MaxLength } from "class-validator";
import { Type } from "class-transformer";
import type { CreateCategoryPayload } from "@weave/types";

export class CreateCategoryDto implements CreateCategoryPayload {
  @IsString()
  @IsNotEmpty()
  @MaxLength(30, { message: "分类名称最多30个字符" })
  name: string;

  @IsInt()
  @IsNotEmpty()
  @Type(() => Number)
  sortOrder: number;
}
