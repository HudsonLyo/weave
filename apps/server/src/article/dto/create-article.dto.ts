import { IsNotEmpty, IsInt, IsString, MaxLength } from "class-validator";
import type { CreateArticlePayload } from "@weave/types";

export class CreateArticleDto implements CreateArticlePayload {
  @IsInt()
  @IsNotEmpty()
  categoryId: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30, { message: "标题最多30个字符" })
  title: string;

  @IsString()
  @IsNotEmpty()
  content: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(200, { message: "摘要最多200个字符" })
  summary: string;

  @IsString()
  @IsNotEmpty()
  cover: string;
}
