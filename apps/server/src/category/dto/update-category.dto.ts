import { IsNotEmpty, IsInt, IsString, MaxLength } from "class-validator";
import { Type } from "class-transformer";
import type { UpdateCategoryPayload } from "@weave/types";

export class UpdateCategoryDto implements UpdateCategoryPayload {
  @IsNotEmpty()
  @IsInt()
  id: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30, { message: "分类名称最多30个字符" })
  name: string;

  @IsInt()
  @IsNotEmpty()
  @Type(() => Number)
  sortOrder: number;
}
