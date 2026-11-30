import bcrypt from "bcryptjs";
import { MigrationInterface, QueryRunner } from "typeorm";

const DEFAULT_USERNAME = "admin";
const DEFAULT_PASSWORD = "admin_password";

export class SeedAdminUser1795980000000 implements MigrationInterface {
  name = "SeedAdminUser1795980000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    const username = process.env.ADMIN_USERNAME ?? DEFAULT_USERNAME;
    const password = process.env.ADMIN_PASSWORD ?? DEFAULT_PASSWORD;

    if (!process.env.ADMIN_PASSWORD) {
      console.warn(
        `[SeedAdminUser] 未配置 ADMIN_PASSWORD，使用默认密码初始化管理员（${username}/${DEFAULT_PASSWORD}），请务必自行修改`,
      );
    }

    const hash = await bcrypt.hash(password, 10);

    // 幂等：同名用户已存在时跳过，不覆盖已有账号
    await queryRunner.query(
      `INSERT INTO \`users\` (\`username\`, \`password\`)
       SELECT ?, ? FROM DUAL
       WHERE NOT EXISTS (SELECT 1 FROM \`users\` WHERE \`username\` = ?)`,
      [username, hash, username],
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const username = process.env.ADMIN_USERNAME ?? DEFAULT_USERNAME;
    await queryRunner.query(`DELETE FROM \`users\` WHERE \`username\` = ?`, [username]);
  }
}
