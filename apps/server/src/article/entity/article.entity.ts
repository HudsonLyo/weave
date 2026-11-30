import {
  Entity,
  PrimaryGeneratedColumn,
  Index,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { CategoryEntity } from "../../category/entity/category.entity.js";
import type { Relation } from "typeorm";

@Entity({ name: "articles" })
@Index("idx__articles__category_id__created_at__id", ["categoryId", "createdAt", "id"])
@Index("idx__articles__created_at__id", ["createdAt", "id"])
export class ArticleEntity {
  @PrimaryGeneratedColumn({ name: "id", comment: "主键，文章ID" })
  id: number;

  @Column({
    name: "category_id",
    type: "int",
    nullable: false,
    comment: "所属分类ID",
  })
  categoryId: number;

  @Column({
    name: "title",
    type: "varchar",
    length: 200,
    nullable: false,
    comment: "文章标题",
  })
  title: string;

  @Column({
    name: "cover",
    type: "varchar",
    length: 200,
    nullable: false,
    comment: "文章封面",
  })
  cover: string;

  @Column({
    name: "summary",
    type: "varchar",
    length: 500,
    nullable: false,
    comment: "文章摘要",
  })
  summary: string;

  @Column({
    name: "content",
    type: "longtext",
    nullable: false,
    comment: "文章内容",
  })
  content: string;

  @Column({
    name: "view_count",
    type: "int",
    nullable: false,
    default: 0,
    comment: "阅读量",
  })
  viewCount: number;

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

  @ManyToOne(() => CategoryEntity, (category) => category.articles, {
    onDelete: "RESTRICT",
    onUpdate: "CASCADE",
  })
  @JoinColumn({ name: "category_id", referencedColumnName: "id" })
  /* 如果是ESM项目，当实体处于关联状态时，请使用Relation包装类，以避免循环依赖问题 */
  category: Relation<CategoryEntity>;
}
