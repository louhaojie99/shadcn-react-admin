# shadcn React Admin

<img src="https://gw.alipayobjects.com/zos/antfincdn/R8sN%24GNdh6/language.svg" width="18"> [English](./README.en.md) | 简体中文

基于 React、TypeScript、Vite、Tailwind CSS 和 shadcn/ui 的前端项目模板，内置管理后台布局，也适用于其他 Web 产品开发。

## 项目特性

- React 19、TypeScript 7、Vite 8、React Router 7
- Tailwind CSS 4、shadcn/ui、Radix UI
- Oxlint、Oxfmt、lint-staged、Husky、Commitlint

## 快速开始

可以点击仓库页面右上角的 **Use this template** 创建项目，也可以克隆仓库后运行。

### 环境要求

- Node.js 24+
- pnpm 12+

### 克隆仓库

```bash
git clone https://github.com/louhaojie99/shadcn-react-admin.git
cd shadcn-react-admin
pnpm install
pnpm dev
```

开发服务器默认运行在 `http://localhost:5173`。

演示账号与密码均为 `admin`。

### 常用命令

```bash
pnpm dev          # 启动开发服务器
pnpm typecheck    # 检查 TypeScript 类型
pnpm build        # 类型检查并构建
pnpm preview      # 预览构建结果
pnpm lint         # 检查代码
pnpm lint:fix     # 修复可修复问题
pnpm format       # 格式化文件
pnpm format:check # 检查文件格式
```

## 目录结构

```text
.
├── .husky/               # Git Hooks
├── .vscode/              # 编辑器设置与推荐扩展
├── docs/                 # 模板使用与开发文档
├── src/
│   ├── assets/           # 全局静态资源
│   │   ├── fonts/        # 字体文件
│   │   ├── icons/        # SVG 等图标资源
│   │   ├── images/       # 图片资源
│   │   └── videos/       # 视频资源
│   ├── components/       # 跨页面复用的业务组件
│   │   └── ui/           # 与业务无关的基础 UI 组件
│   ├── constants/        # 全局常量
│   ├── hocs/             # 高阶组件
│   ├── hooks/            # 通用 React Hooks
│   ├── layouts/          # 后台页面外壳、页头与导航
│   ├── pages/            # 页面与页面专用模块
│   ├── router/           # 路由模块
│   │   ├── routes/       # 路由级 loader 和 action
│   │   └── index.ts      # 集中注册路由
│   ├── services/         # 接口类型与请求函数
│   │   ├── auth.ts       # 登录演示服务
│   │   └── types.ts      # 统一接口类型定义
│   ├── stores/           # 全局状态仓库预留目录
│   ├── styles/           # 全局样式
│   │   ├── base.css      # 基础样式
│   │   ├── index.css     # Tailwind CSS 入口
│   │   └── theme.css     # 主题变量
│   ├── types/            # 全局类型定义
│   ├── utils/            # 通用工具函数
│   │   ├── request/      # Fetch API 请求封装
│   │   ├── cn.ts         # CSS 类名合并
│   │   ├── date.ts       # 日期处理
│   │   ├── file.ts       # 文件处理
│   │   ├── json.ts       # JSON 处理
│   │   └── sleep.ts      # 异步延时
│   ├── App.tsx           # 应用根组件
│   └── main.tsx          # 应用挂载入口
├── .env.example          # 环境变量示例
├── AGENTS.md             # 项目编码规范
├── DESIGN.md             # 界面与设计规范
├── commitlint.config.ts  # Commitlint 配置
├── components.json       # shadcn/ui 配置
├── index.html            # HTML 入口
├── lint-staged.config.ts # 暂存文件检查配置
├── oxfmt.config.ts       # Oxfmt 配置
├── oxlint.config.ts      # Oxlint 配置
├── package.json          # 项目依赖与命令
├── pnpm-lock.yaml        # 依赖锁定文件
├── pnpm-workspace.yaml   # pnpm 项目配置
├── tsconfig.json         # TypeScript 配置
├── vercel.json           # Vercel 部署配置
└── vite.config.ts        # Vite 配置
```

## 文档索引

- [开发指南](./docs/development.md)：管理后台和 Web 产品的开发提示词。
- [AGENTS.md](./AGENTS.md)：项目编码与开发规范。
- [DESIGN.md](./DESIGN.md)：界面与设计规范。
