import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1795199396949 implements MigrationInterface {
  name = "InitSchema1795199396949";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`articles\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT '主键，文章ID', \`category_id\` int NOT NULL COMMENT '所属分类ID', \`title\` varchar(200) NOT NULL COMMENT '文章标题', \`cover\` varchar(200) NOT NULL COMMENT '文章封面', \`summary\` varchar(500) NOT NULL COMMENT '文章摘要', \`content\` longtext NOT NULL COMMENT '文章内容', \`view_count\` int NOT NULL COMMENT '阅读量' DEFAULT '0', \`created_at\` datetime(6) NOT NULL COMMENT '创建时间' DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL COMMENT '更新时间' DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), INDEX \`idx__articles__created_at__id\` (\`created_at\`, \`id\`), INDEX \`idx__articles__category_id__created_at__id\` (\`category_id\`, \`created_at\`, \`id\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`categories\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT '主键，分类ID', \`name\` varchar(50) NOT NULL COMMENT '分类名称', \`sort_order\` int NOT NULL COMMENT '分类排序，越小越靠前' DEFAULT '0', \`created_at\` datetime(6) NOT NULL COMMENT '创建时间' DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL COMMENT '更新时间' DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), UNIQUE INDEX \`uk__categories__name\` (\`name\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`visits\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT '主键，访问ID', \`ip\` varchar(45) NOT NULL COMMENT '访问者IP，45长度兼容IPv6', \`visited_at\` datetime(6) NOT NULL COMMENT '访问时间' DEFAULT CURRENT_TIMESTAMP(6), INDEX \`idx__visits__visited_at\` (\`visited_at\`), INDEX \`idx__visits__ip\` (\`ip\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`users\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT '主键，用户ID', \`username\` varchar(20) NOT NULL COMMENT '用户名', \`password\` varchar(100) NOT NULL COMMENT '密码哈希(bcrypt)', \`created_at\` datetime(6) NOT NULL COMMENT '创建时间' DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL COMMENT '更新时间' DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), UNIQUE INDEX \`uk__users__username\` (\`username\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `ALTER TABLE \`articles\` ADD CONSTRAINT \`FK_e025eeefcdb2a269c42484ee43f\` FOREIGN KEY (\`category_id\`) REFERENCES \`categories\`(\`id\`) ON DELETE RESTRICT ON UPDATE CASCADE`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`articles\` DROP FOREIGN KEY \`FK_e025eeefcdb2a269c42484ee43f\``,
    );
    await queryRunner.query(`DROP INDEX \`uk__users__username\` ON \`users\``);
    await queryRunner.query(`DROP TABLE \`users\``);
    await queryRunner.query(`DROP INDEX \`idx__visits__ip\` ON \`visits\``);
    await queryRunner.query(`DROP INDEX \`idx__visits__visited_at\` ON \`visits\``);
    await queryRunner.query(`DROP TABLE \`visits\``);
    await queryRunner.query(`DROP INDEX \`uk__categories__name\` ON \`categories\``);
    await queryRunner.query(`DROP TABLE \`categories\``);
    await queryRunner.query(
      `DROP INDEX \`idx__articles__category_id__created_at__id\` ON \`articles\``,
    );
    await queryRunner.query(`DROP INDEX \`idx__articles__created_at__id\` ON \`articles\``);
    await queryRunner.query(`DROP TABLE \`articles\``);
  }
}
