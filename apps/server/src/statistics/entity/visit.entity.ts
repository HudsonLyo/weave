import { Entity, PrimaryGeneratedColumn, Index, Column, CreateDateColumn } from "typeorm";

@Entity({ name: "visits" })
@Index("idx__visits__ip", ["ip"])
@Index("idx__visits__visited_at", ["visitedAt"])
export class VisitEntity {
  @PrimaryGeneratedColumn({ name: "id", comment: "主键，访问ID" })
  id: number;

  @Column({
    name: "ip",
    type: "varchar",
    length: 45,
    nullable: false,
    comment: "访问者IP，45长度兼容IPv6",
  })
  ip: string;

  @CreateDateColumn({
    name: "visited_at",
    type: "datetime",
    nullable: false,
    comment: "访问时间",
  })
  visitedAt: Date;
}
