import { MysqlEnum } from "../enum/mysql.enum.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ConfigService } from "@nestjs/config";
import { CategoryEntity } from "../category/entity/category.entity.js";
import { ArticleEntity } from "../article/entity/article.entity.js";
import { VisitEntity } from "../statistics/entity/visit.entity.js";
import { UserEntity } from "../user/entity/user.entity.js";

export default TypeOrmModule.forRootAsync({
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => ({
    type: "mysql",
    host: configService.get(MysqlEnum.MYSQL_HOST)!,
    port: Number(configService.get(MysqlEnum.MYSQL_PORT)),
    database: configService.get(MysqlEnum.MYSQL_DATABASE)!,
    username: configService.get(MysqlEnum.MYSQL_USER_NAME)!,
    password: configService.get(MysqlEnum.MYSQL_USER_PASSWORD)!,
    entities: [CategoryEntity, ArticleEntity, VisitEntity, UserEntity],
    synchronize: false,
    logging: configService.get("NODE_ENV") === "development",
    extra: { allowPublicKeyRetrieval: true },
  }),
});
