import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { FindOptionsWhere, Like, Repository } from "typeorm";
import { CategoryEntity } from "./entity/category.entity.js";
import type {
  CategoryPageDto,
  CategoryListDto,
  CategoryDetailDto,
  CreateCategoryDto,
  UpdateCategoryDto,
  DeleteCategoryDto,
} from "./dto/index.js";
import type { CategoryPageData, CategoryListData, CategoryDetailData } from "@weave/types";

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(CategoryEntity)
    private readonly categoryRepository: Repository<CategoryEntity>,
  ) {}

  // 获取分类分页
  async page(query: CategoryPageDto): Promise<CategoryPageData> {
    const { pageNum, pageSize, name } = query;
    const where: FindOptionsWhere<CategoryEntity> = {};
    if (name) where.name = Like(`%${name}%`);

    const getCategories = async () => {
      return this.categoryRepository.find({
        where,
        order: { sortOrder: "ASC", id: "ASC" },
        skip: (pageNum - 1) * pageSize,
        take: pageSize,
      });
    };

    const getTotal = async () => this.categoryRepository.count({ where });

    const [categories, total] = await Promise.all([getCategories(), getTotal()]);

    return {
      rows: categories.map((category) => ({
        ...category,
        createdAt: category.createdAt.toISOString(),
        updatedAt: category.updatedAt.toISOString(),
      })),
      total,
      pageNum,
      pageSize,
    };
  }

  // 获取分类列表
  async list(query: CategoryListDto): Promise<CategoryListData> {
    const { name } = query;
    const where: FindOptionsWhere<CategoryEntity> = {};
    if (name) where.name = Like(`%${name}%`);
    const result = await this.categoryRepository.find({
      where,
      order: { sortOrder: "ASC", id: "ASC" },
    });
    return result.map((item) => ({
      ...item,
      createdAt: item.createdAt.toISOString(),
      updatedAt: item.updatedAt.toISOString(),
    }));
  }

  // 获取分类详情
  async detail(query: CategoryDetailDto): Promise<CategoryDetailData> {
    const { id } = query;
    const category = await this.categoryRepository.findOneBy({ id });
    if (!category) throw new NotFoundException(`category ${id} not found`);
    return {
      ...category,
      createdAt: category.createdAt.toISOString(),
      updatedAt: category.updatedAt.toISOString(),
    };
  }

  // 创建分类
  async create(body: CreateCategoryDto): Promise<void> {
    const category = this.categoryRepository.create(body);
    await this.categoryRepository.save(category);
  }

  // 更新分类
  async update(body: UpdateCategoryDto): Promise<void> {
    const { id, ...rest } = body;
    if (!Object.keys(rest).length) throw new BadRequestException("update fields are required");
    const result = await this.categoryRepository.update(id, rest);
    if (result.affected === 0) throw new NotFoundException(`category ${id} not found`);
  }

  // 删除分类
  async delete(query: DeleteCategoryDto): Promise<void> {
    const { id } = query;
    const result = await this.categoryRepository.delete(id);
    if (result.affected === 0) throw new NotFoundException(`category ${id} not found`);
  }
}
