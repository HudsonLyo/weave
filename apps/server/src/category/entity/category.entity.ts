import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  Index,
} from "typeorm";
import { ArticleEntity } from "../../article/entity/article.entity.js";
import type { Relation } from "typeorm";

@Entity({ name: "categories" })
export class CategoryEntity {
  @PrimaryGeneratedColumn({ name: "id", comment: "主键，分类ID" })
  id: number;

  @Index("uk__categories__name", { unique: true })
  @Column({
    name: "name",
    type: "varchar",
    length: 50,
    nullable: false,
    comment: "分类名称",
  })
  name: string;

  @Column({
    name: "sort_order",
    type: "int",
    nullable: false,
    default: 0,
    comment: "分类排序，越小越靠前",
  })
  sortOrder: number;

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

  @OneToMany(() => ArticleEntity, (article) => article.category)
  /* 如果是ESM项目，当实体处于关联状态时，请使用Relation包装类，以避免循环依赖问题 */
  articles: Relation<ArticleEntity[]>;
}
