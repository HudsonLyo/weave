import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity({ name: "users" })
export class UserEntity {
  @PrimaryGeneratedColumn({ name: "id", comment: "主键，用户ID" })
  id: number;

  @Index("uk__users__username", { unique: true })
  @Column({
    name: "username",
    type: "varchar",
    length: 20,
    nullable: false,
    comment: "用户名",
  })
  username: string;

  @Column({
    name: "password",
    type: "varchar",
    length: 100,
    nullable: false,
    select: false,
    comment: "密码哈希(bcrypt)",
  })
  password: string;

  @CreateDateColumn({
    name: "created_at",
    type: "datetime",
    nullable: false,
    comment: "创建时间",
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: "updated_at",
    type: "datetime",
    nullable: false,
    comment: "更新时间",
  })
  updatedAt: Date;
}
