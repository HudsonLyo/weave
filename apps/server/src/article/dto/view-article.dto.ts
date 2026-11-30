import { ViewArticlePayload } from "@weave/types";
import { Type } from "class-transformer";
import { IsInt, IsNotEmpty } from "class-validator";

export class ViewArticleDto implements ViewArticlePayload {
  @IsNotEmpty()
  @IsInt()
  @Type(() => Number)
  id: number;
}
