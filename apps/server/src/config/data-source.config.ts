import { DataSource } from "typeorm";
import { MysqlEnum } from "../enum/mysql.enum.js";
import { CategoryEntity } from "../category/entity/category.entity.js";
import { ArticleEntity } from "../article/entity/article.entity.js";
import { VisitEntity } from "../statistics/entity/visit.entity.js";
import { UserEntity } from "../user/entity/user.entity.js";

export const DataSourceModule = new DataSource({
  type: "mysql",
  host: process.env[MysqlEnum.MYSQL_HOST]!,
  port: Number(process.env[MysqlEnum.MYSQL_PORT]),
  database: process.env[MysqlEnum.MYSQL_DATABASE]!,
  username: process.env[MysqlEnum.MYSQL_USER_NAME]!,
  password: process.env[MysqlEnum.MYSQL_USER_PASSWORD]!,
  entities: [CategoryEntity, ArticleEntity, VisitEntity, UserEntity],
  migrations: ["src/migrations/*{.ts,.js}"],
  synchronize: false,
  logging: process.env.NODE_ENV === "development",
  extra: { allowPublicKeyRetrieval: true },
});
