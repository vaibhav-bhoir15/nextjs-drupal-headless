# Next.js + Drupal Multi-Tenant Turborepo

A modern headless CMS setup using Next.js 16 and Drupal with multi-tenant support, powered by Turborepo.

## 🏗️ Architecture

- **Frontend:** Next.js 16 (App Router) with TypeScript
- **Backend:** Drupal (JSON:API)  
- **Multi-Tenancy:** Single codebase, config-based site filtering
- **Monorepo:** Turborepo with pnpm workspaces
- **Styling:** Tailwind CSS v4

## 📁 What's inside?

### Apps and Packages

- `web`: Next.js app with Drupal integration via [next-drupal](https://next-drupal.org)
- `ui`: Shared React component library with Tailwind CSS
- `@repo/eslint-config`: ESLint configurations (includes `eslint-config-next` and `eslint-config-prettier`)
- `@repo/typescript-config`: `tsconfig.json`s used throughout the monorepo
- `@repo/tailwind-config`: Shared Tailwind configuration

Each package/app is 100% [TypeScript](https://www.typescriptlang.org/).

## 🚀 Getting Started

**👉 New to this project? Start here: [QUICKSTART.md](QUICKSTART.md)**

The Quick Start guide will have you up and running in under 10 minutes with:
- ✅ Drupal backend setup (DDEV recommended)
- ✅ OAuth authentication configured
- ✅ Multi-tenant site created
- ✅ Next.js connected and serving content

**For detailed documentation:**
- **[QUICKSTART.md](QUICKSTART.md)** - Complete setup in 10 minutes
- **[DRUPAL_SETUP.md](DRUPAL_SETUP.md)** - Comprehensive Drupal backend guide
- **[SETUP_COMPLETE.md](SETUP_COMPLETE.md)** - Next.js implementation details

### Prerequisites

- **Node.js** >= 18
- **pnpm** >= 10
- **Drupal 9.3+** with:
  - JSON:API module enabled
  - [Next.js module](https://www.drupal.org/project/next) installed
  - Simple OAuth module (for authentication)

### Manual Installation

1. **Install dependencies:**

```bash
pnpm install
```

2. **Configure environment variables:**

```bash
cd apps/web
cp .env.example .env.local
```

Edit `apps/web/.env.local` with your Drupal credentials:

```env
NEXT_PUBLIC_DRUPAL_BASE_URL=http://localhost:8080
DRUPAL_SITE_ID=site-a
DRUPAL_CLIENT_ID=your-oauth-client-id
DRUPAL_CLIENT_SECRET=your-oauth-secret
DRUPAL_REVALIDATE_SECRET=your-revalidate-secret
```

3. **Run development server:**

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 Multi-Tenant Architecture

This monorepo supports **multiple sites from a single Drupal instance**.

### How It Works

**Drupal Setup:**
1. Install the [Next.js module](https://www.drupal.org/project/next)
2. Create "Next sites" at `/admin/config/services/next`:
   - `site-a`, `site-b`, `site-c`, `site-d`, `site-e`
3. Add `field_sites` (entity reference) to content types
4. Content editors tag which site(s) content belongs to

**Next.js Deployment:**
- Single codebase deploys 5 times
- Each deployment has different `DRUPAL_SITE_ID` 
- Content auto-filters by site via JSON:API

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  Site A     │     │  Site B     │     │  Site C     │
│  Deploy     │     │  Deploy     │     │  Deploy     │
│             │     │             │     │             │
│ SITE_ID=a   │     │ SITE_ID=b   │     │ SITE_ID=c   │
└──────┬──────┘     └──────┬──────┘     └──────┬──────┘
       │                   │                   │
       └───────────────────┴───────────────────┘
                           │
                  ┌────────▼────────┐
                  │                 │
                  │  Drupal CMS     │
                  │  (Multisite)    │
                  │                 │
                  │  5 Databases    │
                  └─────────────────┘
```

## 🔧 Development Commands

```bash
# Run all apps in dev mode
pnpm dev

# Build all apps
pnpm build

# Lint code
pnpm lint

# Type check
pnpm check-types

# Format code
pnpm format
```

## 📡 API Routes

### Health Check
```bash
GET http://localhost:3000/api/health
```

### On-Demand Revalidation (ISR)
```bash
POST http://localhost:3000/api/revalidate?secret=YOUR_SECRET
Content-Type: application/json

{
  "path": "/about-us",
  "tag": "node:123"
}
```

Configure Drupal to call this webhook when content updates.

## 📦 Project Structure

```
apps/web/
├── app/
│   ├── [...slug]/          # Dynamic pages
│   ├── api/
│   │   ├── health/        # Health check
│   │   └── revalidate/    # ISR webhook
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── node/              # Drupal content components
│       ├── node-page.tsx
│       └── node-article.tsx
├── lib/
│   ├── drupal.ts          # NextDrupal client
│   ├── get-params.ts      # JSON:API query helpers
│   └── types.ts           # TypeScript types
└── .env.example
```

## 🎨 Adding New Content Types

1. Create component in `apps/web/components/node/`:

```tsx
// node-blog.tsx
export function NodeBlog({ node }) {
  return <article>{node.title}</article>
}
```

2. Export from `components/node/index.ts`

3. Add to `app/[...slug]/page.tsx`:

```tsx
case "node--blog":
  return <NodeBlog node={resource} />
```

## 🛠️ Built With

- [Next.js 16](https://nextjs.org) - React framework
- [next-drupal](https://next-drupal.org) - Drupal integration
- [Turborepo](https://turbo.build) - Monorepo build system
- [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS
- [TypeScript](https://typescriptlang.org) - Type safety
- [pnpm](https://pnpm.io) - Fast package manager

## 📚 Resources

- [next-drupal Documentation](https://next-drupal.org)
- [Drupal Next Module](https://www.drupal.org/project/next)
- [Turborepo Docs](https://turbo.build/repo/docs)

## ⏭️ Next Steps

- [ ] Add `packages/themes` for tenant branding
- [ ] Add `packages/layout-resolver` for Layout Builder
- [ ] Add `packages/auth` for Azure AD
- [ ] Integrate shadcn/ui components
- [ ] Set up testing (Jest/Vitest)
- [ ] Add Storybook for component docs

