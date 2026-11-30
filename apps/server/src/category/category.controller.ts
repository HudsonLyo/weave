import { Body, Controller, Delete, Get, Post, Put, Query } from "@nestjs/common";
import { Public } from "../decorators/public.decorator.js";
import { CategoryService } from "./category.service.js";
import {
  CategoryPageDto,
  CategoryListDto,
  CategoryDetailDto,
  DeleteCategoryDto,
  CreateCategoryDto,
  UpdateCategoryDto,
} from "./dto/index.js";

@Controller("category")
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Public()
  @Get("page")
  getCategoryPage(@Query() query: CategoryPageDto) {
    return this.categoryService.page(query);
  }

  @Public()
  @Get("list")
  getCategoryList(@Query() query: CategoryListDto) {
    return this.categoryService.list(query);
  }

  @Public()
  @Get("detail")
  getCategoryDetail(@Query() query: CategoryDetailDto) {
    return this.categoryService.detail(query);
  }

  @Post("create")
  createCategory(@Body() body: CreateCategoryDto) {
    return this.categoryService.create(body);
  }

  @Put("update")
  updateCategory(@Body() body: UpdateCategoryDto) {
    return this.categoryService.update(body);
  }

  @Delete("delete")
  deleteCategory(@Query() query: DeleteCategoryDto) {
    return this.categoryService.delete(query);
  }
}
