import { ConfigModule } from "@nestjs/config";
import { MysqlEnum } from "../enum/mysql.enum.js";
import { JwtEnum } from "../enum/jwt.enum.js";
import { ServerEnum } from "../enum/server.enum.js";
import Joi from "joi";

export default ConfigModule.forRoot({
  isGlobal: true,
  ignoreEnvFile: true,
  validationSchema: Joi.object({
    NODE_ENV: Joi.string().valid("development", "production").required(),
    [MysqlEnum.MYSQL_HOST]: Joi.string().required(),
    [MysqlEnum.MYSQL_PORT]: Joi.number().required(),
    [MysqlEnum.MYSQL_DATABASE]: Joi.string().required(),
    [MysqlEnum.MYSQL_USER_NAME]: Joi.string().required(),
    [MysqlEnum.MYSQL_USER_PASSWORD]: Joi.string().required(),
    [JwtEnum.JWT_SECRET]: Joi.string().required(),
    [JwtEnum.JWT_EXPIRES_IN]: Joi.required().default("7d"),
    [ServerEnum.SERVER_PORT]: Joi.number().default(3000),
    [ServerEnum.CLIENT_CORS_ORIGINS]: Joi.string().required(),
    [ServerEnum.ADMIN_CORS_ORIGINS]: Joi.string().required(),
  }),
});
