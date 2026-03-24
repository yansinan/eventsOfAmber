# eventsOfAmber

基于 Node.js + Egg.js + Mongoose 的事件管理/知识管理系统。

## 项目简介

eventsOfAmber 旨在为个人或团队提供灵活的事件、标签、知识、关系等信息的管理能力。系统采用 Egg.js 作为服务端框架，Mongoose 进行 MongoDB 数据建模，支持高度可扩展的数据结构。

## 框架结构

- `init/`：主应用目录
  - `app/`
    - `controller/`：路由控制器，处理 HTTP 请求
    - `service/`：业务逻辑层，封装具体操作
    - `model/`：Mongoose 数据模型（如 Tag、Meta、Event 等）
    - `router.js`：路由定义
    - `middleware/`：中间件
    - `public/`、`view/`：静态资源与模板
  - `config/`：配置文件（数据库、插件、全局参数等）
  - `package.json`：依赖与脚本

## 数据建模思路

- 采用 Mongoose 的 discriminator 机制实现模型继承，基础模型为 `Meta`，如 `Tag`、`Event`、`Person` 等均为其子类。
- 每个模型可根据实际需求扩展字段，支持灵活的标签、关系、属性等。
- 通过索引优化常用查询（如 type、时间、关联 id 等）。

## 主要功能
- 事件（Event）管理：记录、查询、归档各类事件
- 标签（Tag）系统：多维度分类与检索
- 关系（Relation）建模：支持实体间的多种关联
- 支持 RESTful API，便于前端或第三方系统集成

## 快速开始

1. 安装依赖：
   ```bash
   npm install
   ```
2. 启动服务：
   ```bash
   npm run dev
   ```
3. 访问默认端口（如 http://localhost:7001/）

## 设计亮点
- 统一的元数据（Meta）基类，便于扩展
- 事件、标签、关系等均为可继承的模型
- 结构清晰，易于二次开发

## 贡献
欢迎提交 issue 或 PR 以完善本项目。

## License
MIT
