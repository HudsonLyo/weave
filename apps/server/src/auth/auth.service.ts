import { Injectable, UnauthorizedException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { UserEntity } from "../user/entity/user.entity.js";
import { Repository } from "typeorm";
import { JwtService } from "@nestjs/jwt";
import type { AuthLoginDto } from "./dto/index.js";
import type { AuthLoginData } from "@weave/types";
import bcrypt from "bcryptjs";

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly jwtService: JwtService,
  ) {}

  async login(payload: AuthLoginDto): Promise<AuthLoginData> {
    const user = await this.userRepository
      .createQueryBuilder("user")
      .addSelect("user.password")
      .where("user.username = :username", { username: payload.username })
      .getOne();

    if (!user || !(await bcrypt.compare(payload.password, user.password))) {
      throw new UnauthorizedException("用户名或密码错误");
    }

    const accessToken = await this.jwtService.signAsync({ sub: user.id, username: user.username });

    return { accessToken };
  }
}
