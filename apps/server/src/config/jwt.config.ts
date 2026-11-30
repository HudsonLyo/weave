import { ConfigService } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { JwtEnum } from "../enum/jwt.enum.js";

export default JwtModule.registerAsync({
  global: true,
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => ({
    secret: configService.get(JwtEnum.JWT_SECRET)!,
    signOptions: { expiresIn: configService.get(JwtEnum.JWT_EXPIRES_IN) ?? "7d" },
  }),
});
