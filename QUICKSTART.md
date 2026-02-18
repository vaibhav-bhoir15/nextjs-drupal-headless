# 🚀 Quick Start - Drupal + Next.js

Complete setup in under 10 minutes!

## Step 1: Set Up Drupal Backend (5 min) ⏱️

### Using DDEV (Recommended)

```bash
# Install DDEV (macOS)
brew install ddev/ddev/ddev

# Create Drupal project
mkdir ../drupal-backend
cd ../drupal-backend

# Initialize DDEV
ddev config --project-type=drupal10 --docroot=web --create-docroot
ddev start

# Install Drupal
ddev composer create drupal/recommended-project
ddev drush site:install standard \
  --site-name="Next.js Backend" \
  --account-name=admin \
  --account-pass=admin \
  -y

# Install required modules
ddev composer require drupal/next drupal/simple_oauth
ddev drush en next simple_oauth jsonapi -y
ddev drush cr

# Get your Drupal URL
ddev describe
# Copy the URL (e.g., https://drupal-backend.ddev.site)
```

**📝 Note:** For detailed instructions and other installation methods, see [DRUPAL_SETUP.md](DRUPAL_SETUP.md)

---

## Step 2: Configure Drupal (3 min) ⏱️

### Create OAuth Client

```bash
# Generate OAuth keys
cd ../drupal-backend
mkdir -p keys && chmod 700 keys
openssl genrsa -out keys/private.key 2048
openssl rsa -in keys/private.key -pubout -out keys/public.key
chmod 600 keys/*.key

# Add to sites/default/settings.php:
echo "\$settings['simple_oauth.settings'] = ['public_key' => '../keys/public.key', 'private_key' => '../keys/private.key'];" >> web/sites/default/settings.php

ddev drush cr
```

**Via Drupal UI:**
1. Go to `https://drupal-backend.ddev.site/admin/config/people/simple_oauth/oauth2_client`
2. Click "Add Client"
3. Save and copy the **Client ID** and **Client Secret**

### Create Next.js Site

1. Go to `/admin/config/services/next`
2. Click "Add Next.js site"
3. Fill in:
   - **ID:** `site-a`
   - **Label:** Site A
   - **Base URL:** `http://localhost:3000`
   - **Preview URL:** `http://localhost:3000/api/preview`
4. Save

### Add Sites Field to Content Types

**Quick Drush Method:**
```bash
# Add to Page content type
ddev drush field:create node page \
  --field-name=field_sites \
  --field-type=entity_reference \
  --field-label="Sites" \
  --target-type=next_site \
  --cardinality=-1

# Add to Article content type
ddev drush field:create node article \
  --field-name=field_sites \
  --field-type=entity_reference \
  --field-label="Sites" \
  --target-type=next_site \
  --cardinality=-1

ddev drush cr
```

**Or via UI:** See [DRUPAL_SETUP.md Step 2](DRUPAL_SETUP.md#step-2-add-site-reference-field)

### Configure CORS

Edit `web/sites/default/services.yml`:

```yaml
cors.config:
  enabled: true
  allowedHeaders: ['*']
  allowedMethods: ['*']
  allowedOrigins: ['http://localhost:3000']
  exposedHeaders: false
  maxAge: false
  supportsCredentials: true
```

```bash
ddev drush cr
```

---

## Step 3: Configure Next.js (1 min) ⏱️

```bash
cd /path/to/my-turborepo/apps/web

# Update .env.local
cat > .env.local << 'EOF'
# Drupal Configuration
NEXT_PUBLIC_DRUPAL_BASE_URL=https://drupal-backend.ddev.site
NEXT_IMAGE_DOMAIN=drupal-backend.ddev.site
DRUPAL_SITE_ID=site-a

# OAuth (paste your values from Drupal)
DRUPAL_CLIENT_ID=paste-your-client-id-here
DRUPAL_CLIENT_SECRET=paste-your-client-secret-here

# Revalidation
DRUPAL_REVALIDATE_SECRET=my-local-dev-secret

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=local-development-secret-key
EOF

# Edit .env.local and paste your actual OAuth credentials
```

---

## Step 4: Create Test Content (1 min) ⏱️

1. Go to Drupal: `https://drupal-backend.ddev.site/node/add/page`
2. **Title:** "About Us"
3. **Body:** "Welcome to Site A"
4. **Sites:** Select "Site A"
5. **URL alias:** `/about-us` (under "URL path settings")
6. **Published:** ✅
7. Save

---

## Step 5: Start Next.js & Test (30 sec) ⏱️

```bash
cd /path/to/my-turborepo

# Start dev server
pnpm dev

# Test endpoints
curl http://localhost:3000/api/health
# Should show site configuration

# Visit in browser
open http://localhost:3000/about-us
# Should display your Drupal page!
```

---

## ✅ Success Checklist

- [ ] Drupal running on DDEV
- [ ] Next.js module installed
- [ ] OAuth client created
- [ ] Next.js site "site-a" created in Drupal
- [ ] `field_sites` added to Page and Article
- [ ] CORS configured
- [ ] .env.local updated with credentials
- [ ] Test page created in Drupal
- [ ] Next.js dev server running
- [ ] `/api/health` returns 200
- [ ] Test page visible at `/about-us`

---

## 🐛 Quick Troubleshooting

### "Connection refused"
```bash
# Check Drupal is running
ddev describe

# Restart if needed
ddev restart
```

### "Invalid credentials" / 401 Error
- Verify OAuth Client ID/Secret in `.env.local`
- Check keys exist: `ls ../drupal-backend/keys/`
- Regenerate OAuth client in Drupal UI

### "Page not found" in Next.js
- Verify content is Published in Drupal
- Check Sites field has "Site A" selected
- Verify DRUPAL_SITE_ID=site-a in .env.local
- Restart Next.js: `pnpm dev`

### CORS Errors
- Check `services.yml` has `http://localhost:3000` in allowedOrigins
- Clear Drupal cache: `ddev drush cr`
- Restart DDEV: `ddev restart`

---

## 📚 Full Documentation

- **[DRUPAL_SETUP.md](DRUPAL_SETUP.md)** - Complete Drupal setup guide
- **[SETUP_COMPLETE.md](SETUP_COMPLETE.md)** - Next.js setup details
- **[README.md](README.md)** - Project overview

---

## 🎉 You're All Set!

Your local development environment is ready:

- ✅ **Drupal:** https://drupal-backend.ddev.site
- ✅ **Next.js:** http://localhost:3000
- ✅ **Multi-tenant:** Configured for 5 sites

**Next Steps:**
1. Create more content in Drupal
2. Add more Next.js sites (site-b, site-c, etc.)
3. Build custom components
4. Add Layout Builder paragraphs

Happy coding! 🚀
