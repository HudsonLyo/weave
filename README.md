# Weave

Weave 是一个采用 pnpm monorepo 架构的全栈博客 / 内容平台，包含前台站点、管理后台和后端 API 三个应用，以及共享组件与共享类型两个内部包。

## 项目简介

| 应用 / 包             | 说明                                                                            |
| --------------------- | ------------------------------------------------------------------------------- |
| `apps/client`         | 前台站点，基于 Nuxt 4（SSR），提供首页、文章详情、分类浏览等页面                |
| `apps/admin`          | 管理后台，基于 Vue 3 + Element Plus，提供登录、文章管理、分类管理等功能         |
| `apps/server`         | 后端 API，基于 NestJS + TypeORM + MySQL，提供认证、文章、分类、统计、用户等模块 |
| `packages/components` | 共享 Vue 动效组件库（GSAP、ogl、matter-js、lenis、motion-v 等）                 |
| `packages/types`      | 共享 TypeScript 类型定义                                                        |

## 技术栈

**前端（client）**

- Nuxt 4 / Vue 3 / vue-router
- Tailwind CSS 4
- md-editor-v3（Markdown 渲染）

**管理后台（admin）**

- Vue 3 + Vite 8
- Element Plus
- Tailwind CSS 4
- Axios、md-editor-v3

**后端（server）**

- NestJS 12（Express 平台）
- TypeORM + MySQL 9（mysql2 驱动）
- JWT 认证（@nestjs/jwt）+ bcryptjs 密码加密
- class-validator / class-transformer 参数校验
- @nestjs/throttler 限流、Joi 环境变量校验

**工程化工具**

- pnpm workspace（monorepo）
- TypeScript 6
- ESLint 10（扁平配置）+ Prettier
- cspell 拼写检查
- commitlint + commitizen（cz-git）提交规范
- lefthook Git 钩子
- dotenv-cli 多环境变量管理
- tsdown 构建 packages
- Docker Compose（MySQL）

## 环境要求

- Node.js >= 24.21.0
- pnpm >= 12.4.1
- Docker（用于运行 MySQL，也可使用自有 MySQL 实例）

## 快速开始

### 1. 克隆并安装依赖

```bash
git clone <repository-url>
cd weave
pnpm install
pnpm build:packages
```

### 2. 准备环境变量

参考 `.env.example` 自行创建 `.env.dev` / `.env.prod`。

主要配置项：

| 变量                                         | 说明                                           |
| -------------------------------------------- | --------------------------------------------  |
| `MYSQL_*`                                    | MySQL 连接信息（主机、端口、库名、账号密码）      |
| `JWT_SECRET` / `JWT_EXPIRES_IN`              | JWT 密钥与过期时间                              |
| `NITRO_PORT`                                 | 前台端口                                       |
| `VITE_PORT`                                  | 管理后台端口                                    |
| `SERVER_PORT`                                | 后端端口                                       |
| `CLIENT_CORS_ORIGINS` / `ADMIN_CORS_ORIGINS` | CORS 白名单                                    |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD`          | 管理后台登录账号                                |

### 3. 启动 MySQL

使用 Docker Compose 启动 MySQL（读取 `.env` 中的数据库配置）：

```bash
docker compose up -d
```

### 4. 执行数据库迁移

```bash
pnpm --filter "./apps/server" run migration:run:dev
```

### 5. 启动开发服务

```bash
# 后端（http://localhost:8082）
pnpm server:dev

# 前台（http://localhost:8080）
pnpm client:dev

# 管理后台（http://localhost:8081）
pnpm admin:dev
```

## 构建与部署

### 构建

```bash
# 构建所有应用（client / admin / server）
pnpm build:apps

# 构建 packages（components / types）
pnpm build:packages

# 单独构建
pnpm client:build
pnpm admin:build
pnpm server:build
```

### 生产部署

1. 修改 `.env.prod` 中的生产环境配置（数据库、JWT、CORS 等）。
2. 构建产物：

```bash
pnpm build:apps
```

3. 执行生产数据库迁移并启动后端：

```bash
pnpm --filter "./apps/server" run migration:run:prod
pnpm --filter "./apps/server" run start:prod   # node dist/main
```

4. 前台与管理后台为静态 / SSR 产物：
   - client：`nuxt build` 产物，可配合 Node 服务或 `nuxt generate` 生成静态站点后交给 Nginx / CDN。
   - admin：Vite 构建的静态文件（`dist/`），可直接部署到任意静态服务器或 CDN，需将 API 请求反代到后端。

### MySQL 部署

生产环境可继续使用 `docker-compose.yml` 部署 MySQL（数据持久化在 `weave-volume` 卷，端口仅绑定本机 `127.0.0.1:3306`），或使用自建数据库。

## 常用脚本

| 命令                                                   | 说明                           |
| ------------------------------------------------------ | ------------------------------ |
| `pnpm client:dev`                                      | 启动前台开发服务               |
| `pnpm admin:dev`                                       | 启动管理后台开发服务           |
| `pnpm server:dev`                                      | 启动后端开发服务（watch 模式） |
| `pnpm build:apps`                                      | 构建所有应用                   |
| `pnpm build:packages`                                  | 构建所有共享包                 |
| `pnpm lint:eslint`                                     | ESLint 检查                    |
| `pnpm lint:prettier`                                   | Prettier 格式化                |
| `pnpm lint:cspell`                                     | 拼写检查                       |
| `pnpm commit`                                          | 以 commitizen 交互式提交       |
| `pnpm --filter "./apps/server" run migration:generate` | 生成数据库迁移                 |
| `pnpm --filter "./apps/server" run migration:revert`   | 回滚迁移                       |
