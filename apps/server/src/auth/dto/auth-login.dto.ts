import { IsNotEmpty, IsString, MinLength } from "class-validator";

export class AuthLoginDto {
  @IsString()
  @IsNotEmpty({ message: "用户名不能为空" })
  username: string;

  @IsString()
  @MinLength(6, { message: "密码长度不能小于6位" })
  password: string;
}
