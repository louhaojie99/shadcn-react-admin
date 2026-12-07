# shadcn React Admin

<img src="https://gw.alipayobjects.com/zos/antfincdn/R8sN%24GNdh6/language.svg" width="18"> English | [简体中文](./README.md)

An admin dashboard template built with React, TypeScript, Vite, Tailwind CSS and shadcn/ui.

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
│   ├── layouts/          # Admin layouts
│   ├── pages/            # Pages and page-private modules
│   ├── router/           # Router configuration
│   ├── services/         # API types and services
│   ├── stores/           # Global stores organized by business domain
│   ├── styles/           # Tailwind entry and theme variables
│   ├── types/            # Global type definitions
│   └── utils/
│       ├── lib/          # Shared utilities
│       └── request/      # Fetch API wrapper
├── AGENTS.md             # Coding guidelines
├── DESIGN.md             # UI and design guidelines
├── components.json       # shadcn/ui configuration
├── commitlint.config.ts  # Commitlint configuration
├── lint-staged.config.ts # Staged-file checks
├── oxfmt.config.ts       # Oxfmt configuration
├── oxlint.config.ts      # Oxlint configuration
├── package.json          # Dependencies and scripts
├── vercel.json           # Vercel deployment configuration
└── vite.config.ts        # Vite configuration
```

## Documentation

- [AGENTS.md](./AGENTS.md): coding and development guidelines.
- [DESIGN.md](./DESIGN.md): UI and design guidelines.
