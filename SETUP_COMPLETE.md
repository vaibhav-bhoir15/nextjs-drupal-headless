# Next.js + Drupal Setup Complete! ✅

## 📋 What We've Built

### ✅ Completed Tasks

1. ✅ Removed `apps/docs` folder (not needed)
2. ✅ Installed `next-drupal` and `next-auth` in apps/web
3. ✅ Created environment configuration (`.env.example` and `.env.local`)
4. ✅ Created `lib/drupal.ts` - NextDrupal client with multi-tenant support
5. ✅ Created `lib/get-params.ts` - JSON:API query parameter helpers
6. ✅ Created API routes:
   - `/api/revalidate` - On-demand ISR revalidation
   - `/api/health` - Health check endpoint
7. ✅ Created dynamic `[...slug]` pages with static generation
8. ✅ Created node components (`NodePage`, `NodeArticle`)
9. ✅ Updated Turborepo configuration
10. ✅ Updated README with comprehensive documentation

## 📁 Project Structure

```
apps/web/
├── app/
│   ├── [...slug]/page.tsx      # Dynamic pages (SSG)
│   ├── api/
│   │   ├── health/route.ts     # Health check
│   │   └── revalidate/route.ts # ISR webhook
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   └── node/                   # Content type components
│       ├── node-page.tsx       # Page template
│       ├── node-article.tsx    # Article template
│       └── index.ts
│
├── lib/
│   ├── drupal.ts              # NextDrupal client
│   ├── get-params.ts          # JSON:API helpers
│   └── types.ts               # TypeScript types
│
├── .env.example               # Environment template
└── .env.local                 # Your local config
```

## 🎯 Key Features Implemented

### Multi-Tenant Filtering
All queries automatically filter by `DRUPAL_SITE_ID` using `field_sites` in Drupal.

### On-Demand Revalidation
Drupal can trigger ISR revalidation via webhook:
```
POST /api/revalidate?secret=YOUR_SECRET
Body: { "path": "/about-us" }
```

### Static Generation
Pages are pre-rendered at build time with automatic path discovery from Drupal.

### Type Safety
Full TypeScript support with Drupal node types.

## 🚀 Next Steps

### Phase 1: Test Local Development
```bash
# 1. Start your local Drupal (port 8080)
# 2. Update apps/web/.env.local with your Drupal URL
# 3. Run Next.js dev server
pnpm dev

# 4. Test health check
curl http://localhost:3000/api/health
```

### Phase 2: Drupal Configuration

#### Install Required Modules
```bash
composer require drupal/next drupal/simple_oauth
drush en next simple_oauth -y
```

#### Configure Next Sites
1. Go to `/admin/config/services/next`
2. Add a site:
   - **Label:** Site A
   - **Base URL:** http://localhost:3000
   - **Site ID:** site-a (must match DRUPAL_SITE_ID)

#### Add Field to Content Types
1. Go to your content type (e.g., `/admin/structure/types/manage/page/fields`)
2. Add field:
   - **Type:** Entity Reference
   - **Field name:** field_sites
   - **Reference type:** Next site
   - **Allow multiple values:** Yes

#### Create OAuth Client
1. Go to `/admin/config/people/simple_oauth`
2. Generate keys if needed
3. Create a new client:
   - **Label:** Next.js Site A
   - **Client ID:** Copy to DRUPAL_CLIENT_ID
   - **Client Secret:** Copy to DRUPAL_CLIENT_SECRET
   - **Scopes:** Select appropriate scopes

### Phase 3: Create Test Content
1. Create a Page in Drupal
2. Set it as published
3. Select "Site A" in the Sites field
4. Save
5. Visit `http://localhost:3000/[your-page-path]`

### Phase 4: Add New Packages

Create these packages as needed:

```bash
# Theme package for multi-tenant branding
mkdir -p packages/themes
# Create package.json, theme configs per site

# Layout resolver for Drupal paragraphs
mkdir -p packages/layout-resolver
# Map Drupal paragraph types → React components

# Auth package for Azure AD
mkdir -p packages/auth
# NextAuth.js configuration with Azure AD provider

# Drupal helpers for common queries
mkdir -p packages/drupal-helpers
# Reusable query functions shared across apps
```

## 🐛 Troubleshooting

### "Missing required environment variables"
- Copy `.env.example` to `.env.local`
- Fill in all required values

### "Drupal API Error: 401"
- Check OAuth client ID/secret
- Verify client is active in Drupal
- Ensure JSON:API permissions are set

### "No content found"
- Verify `DRUPAL_SITE_ID` matches Drupal site
- Check content has `field_sites` populated
- Ensure content is published

### TypeScript Errors
```bash
# Regenerate TypeScript types
cd apps/web
pnpm check-types
```

## 📚 Important Files Reference

### Environment Variables (.env.local)
```env
NEXT_PUBLIC_DRUPAL_BASE_URL=http://localhost:8080
DRUPAL_SITE_ID=site-a
DRUPAL_CLIENT_ID=xxx
DRUPAL_CLIENT_SECRET=xxx
DRUPAL_REVALIDATE_SECRET=xxx
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=xxx
```

### Drupal Client (lib/drupal.ts)
- NextDrupal instance with auth
- Multi-tenant validation
- Custom fetch options

### Query Params  (lib/get-params.ts)
- `getSiteFilter()` - Auto-filter by tenant
- `getPageParams()` - Page queries
- `getArticleParams()` - Article queries
- `buildParams()` - Custom query builder

### API Routes
- `/api/health` - Check configuration
- `/api/revalidate` - Trigger ISR

## 🎉 You're Ready!

The foundation is complete. You can now:

1. ✅ Connect to your Drupal instance
2. ✅ Fetch content via JSON:API
3. ✅ Render pages with SSG
4. ✅ Handle multiple tenants
5. ✅ Trigger on-demand revalidation

**Next:** Start building your packages (themes, layout-resolver, auth) and content components!

---

### Quick Test Checklist

- [ ] Drupal is running on port 8080
- [ ] Next.js module is installed in Drupal
- [ ] OAuth client is created
- [ ] `.env.local` is configured
- [ ] Site "site-a" exists in Drupal
- [ ] Test page created and assigned to "site-a"
- [ ] `pnpm dev` starts without errors
- [ ] `/api/health` returns site config
- [ ] Test page renders at its path

Good luck! 🚀
