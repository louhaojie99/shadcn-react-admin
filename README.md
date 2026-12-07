# shadcn React Admin

<img src="https://gw.alipayobjects.com/zos/antfincdn/R8sN%24GNdh6/language.svg" width="18"> [English](./README.en.md) | 简体中文

基于 React、TypeScript、Vite、Tailwind CSS 和 shadcn/ui 的后台管理模板。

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
│   ├── layouts/          # 后台布局
│   ├── pages/            # 页面与页面私有模块
│   ├── router/           # 路由配置
│   ├── services/         # 接口类型与服务封装
│   ├── stores/           # 按业务域拆分的全局状态仓库
│   ├── styles/           # Tailwind 入口与主题变量
│   ├── types/            # 全局类型定义
│   └── utils/
│       ├── lib/          # 通用工具函数
│       └── request/      # Fetch API 请求封装
├── AGENTS.md             # 项目编码规范
├── DESIGN.md             # 界面与设计规范
├── components.json       # shadcn/ui 配置
├── commitlint.config.ts  # Commitlint 配置
├── lint-staged.config.ts # 暂存文件检查配置
├── oxfmt.config.ts       # Oxfmt 配置
├── oxlint.config.ts      # Oxlint 配置
├── package.json          # 项目依赖与命令
├── vercel.json           # Vercel 部署配置
└── vite.config.ts        # Vite 配置
```

## 文档索引

- [AGENTS.md](./AGENTS.md)：项目编码与开发规范。
- [DESIGN.md](./DESIGN.md)：界面与设计规范。
