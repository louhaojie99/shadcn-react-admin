# shadcn React Admin

<img src="https://gw.alipayobjects.com/zos/antfincdn/R8sN%24GNdh6/language.svg" width="18"> English | [简体中文](./README.md)

A frontend project template built with React, TypeScript, Vite, Tailwind CSS and shadcn/ui. It includes an admin dashboard layout and can also serve as a starting point for other web products.

## Features

- React 19, TypeScript 7, Vite 8 and React Router 7
- Tailwind CSS 4, shadcn/ui and Radix UI
- Oxlint, Oxfmt, lint-staged, Husky and Commitlint

## Quick Start

Use **Use this template** to create a new repository, or clone the repository and run it locally.

### Requirements

- Node.js 24+
- pnpm 12+

### Clone

```bash
git clone https://github.com/louhaojie99/shadcn-react-admin.git
cd shadcn-react-admin
pnpm install
pnpm dev
```

The development server runs at `http://localhost:5173` by default.

Use `admin` as both the demo username and password.

### Commands

```bash
pnpm dev          # Start the development server
pnpm typecheck    # Check TypeScript types
pnpm build        # Type-check and build
pnpm preview      # Preview the production build
pnpm lint         # Check code quality
pnpm lint:fix     # Fix lint issues
pnpm format       # Format files
pnpm format:check # Check formatting
```

## Project Structure

```text
.
├── .husky/               # Git hooks
├── .vscode/              # Editor settings and recommended extensions
├── docs/                 # Template usage and development documentation
├── src/
│   ├── assets/           # Global static assets
│   │   ├── fonts/        # Font files
│   │   ├── icons/        # SVG and other icon assets
│   │   ├── images/       # Image assets
│   │   └── videos/       # Video assets
│   ├── components/       # Business components shared across pages
│   │   └── ui/           # Business-agnostic base UI components
│   ├── constants/        # Global constants
│   ├── hocs/             # Higher-order components
│   ├── hooks/            # Shared React hooks
│   ├── layouts/          # Admin page shell, header and navigation
│   ├── pages/            # Pages and page-specific modules
│   ├── router/           # Routing modules
│   │   ├── routes/       # Route loaders and actions
│   │   └── index.ts      # Central route registration
│   ├── services/         # API types and request functions
│   │   ├── auth.ts       # Demo authentication service
│   │   └── types.ts      # Shared API type definitions
│   ├── stores/           # Reserved for global state stores
│   ├── styles/           # Global styles
│   │   ├── base.css      # Base styles
│   │   ├── index.css     # Tailwind CSS entry point
│   │   └── theme.css     # Theme variables
│   ├── types/            # Global type definitions
│   ├── utils/            # Shared utilities
│   │   ├── request/      # Fetch API wrapper
│   │   ├── cn.ts         # CSS class merging
│   │   ├── date.ts       # Date utilities
│   │   ├── file.ts       # File utilities
│   │   ├── json.ts       # JSON utilities
│   │   └── sleep.ts      # Asynchronous delay
│   ├── App.tsx           # Root application component
│   └── main.tsx          # Application entry point
├── .env.example          # Example environment variables
├── AGENTS.md             # Coding guidelines
├── DESIGN.md             # UI and design guidelines
├── commitlint.config.ts  # Commitlint configuration
├── components.json       # shadcn/ui configuration
├── index.html            # HTML entry point
├── lint-staged.config.ts  # Staged-file checks
├── oxfmt.config.ts       # Oxfmt configuration
├── oxlint.config.ts      # Oxlint configuration
├── package.json          # Dependencies and scripts
├── pnpm-lock.yaml        # Dependency lockfile
├── pnpm-workspace.yaml   # pnpm project configuration
├── tsconfig.json         # TypeScript configuration
├── vercel.json           # Vercel deployment configuration
└── vite.config.ts        # Vite configuration
```

## Documentation

- [Development guide](./docs/development.en.md): AI coding prompts for admin dashboards and web products.
- [AGENTS.md](./AGENTS.md): coding and development guidelines.
- [DESIGN.md](./DESIGN.md): UI and design guidelines.
