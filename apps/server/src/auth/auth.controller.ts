import { Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service.js";
import { AuthLoginDto } from "./dto/index.js";
import { Public } from "../decorators/public.decorator.js";

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post("login")
  login(@Body() body: AuthLoginDto) {
    return this.authService.login(body);
  }
}
