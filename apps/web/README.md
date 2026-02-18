## Getting Started

### Run a Single Site

```bash
# Default (uses DRUPAL_SITE_ID from .env.local)
pnpm dev

# Or run a specific site:
pnpm dev:site-a  # Port 3000 - TechCorp Solutions
pnpm dev:site-b  # Port 3001 - HealthCare Plus
pnpm dev:site-c  # Port 3002 - Riverside University
```

Open the corresponding URL in your browser:
- Site A: [http://localhost:3000](http://localhost:3000)
- Site B: [http://localhost:3001](http://localhost:3001)
- Site C: [http://localhost:3002](http://localhost:3002)

### Multi-Site Development

To run multiple sites simultaneously, open separate terminal windows and run each command:

```bash
# Terminal 1 - TechCorp Solutions
pnpm dev:site-a

# Terminal 2 - HealthCare Plus
pnpm dev:site-b

# Terminal 3 - Riverside University
pnpm dev:site-c
```

Each site uses its own build directory (`.next-site-a`, `.next-site-b`, `.next-site-c`) to avoid lock conflicts, allowing you to run all sites at the same time and compare them side-by-side during development.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn/foundations/about-nextjs) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_source=github.com&utm_medium=referral&utm_campaign=turborepo-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
