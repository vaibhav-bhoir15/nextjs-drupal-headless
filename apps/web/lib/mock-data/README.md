# Mock Data for Multi-Tenant Development

This directory contains mock data that mimics Drupal's JSON:API response structure. It enables frontend development and testing without requiring a Drupal backend.

## Directory Structure

```
mock-data/
├── index.ts       # Main entry point - exports site-specific data
├── types.ts       # TypeScript types matching Drupal's JSON:API
├── site-a.ts      # TechCorp Solutions (Technology/Software)
├── site-b.ts      # HealthCare Plus (Healthcare/Medical)
└── site-c.ts      # Riverside University (Education)
```

## Multi-Tenant Sites

Each site has unique content to demonstrate multi-tenancy:

### Site A - TechCorp Solutions
**Industry:** Technology/Software  
**Content:**
- Homepage: Enterprise software solutions
- Articles: Microservices, Cloud-Native Development, AI Integration
- Pages: About (company), Services (tech consulting), Contact

### Site B - HealthCare Plus
**Industry:** Healthcare/Medical  
**Content:**
- Homepage: Comprehensive healthcare services
- Articles: Heart Health, Telemedicine, Nutrition, Health Screenings
- Pages: About (medical center), Services (medical services), Contact

### Site C - Riverside University
**Industry:** Education  
**Content:**
- Homepage: University academics and research
- Articles: Admissions, Research, Campus News, Study Abroad
- Pages: About (university), Services (academic programs), Contact

## How to Switch Sites

1. **Update environment variable** in `apps/web/.env.local`:
   ```bash
   DRUPAL_SITE_ID=site-b  # Change to site-a, site-b, or site-c
   ```

2. **Restart the dev server**:
   ```bash
   cd apps/web && pnpm dev
   ```

3. Visit `http://localhost:3000` to see the site-specific content

## Data Format

The mock data matches Drupal's JSON:API structure using the `DrupalNode` type from `next-drupal`:

```typescript
{
  type: "node--page" | "node--article",
  id: string,
  drupal_internal__nid: number,
  title: string,
  created: string,  // ISO date
  changed: string,  // ISO date
  status: boolean,
  path: {
    alias: string,
    pid: number,
    langcode: string
  },
  body: {
    value: string,
    format: string,
    processed: string,  // HTML content
    summary?: string
  }
}
```

## Adding More Sites

To add a new site (e.g., site-d):

1. Create `site-d.ts` following the same structure as existing sites
2. Import and export in `index.ts`
3. Add case in `getSiteData()` switch statement
4. Update this README with the new site details

## Switching to Real Drupal

When ready to connect to Drupal:

1. Set `USE_MOCK_DATA=false` in `.env.local`
2. Configure Drupal connection (NEXT_PUBLIC_DRUPAL_BASE_URL, OAuth credentials)
3. Ensure Drupal has field_site taxonomy with matching site IDs

The application will seamlessly switch from mock to real data!
