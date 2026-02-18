# Drupal Backend Setup Guide

Complete guide to set up Drupal locally for Next.js development with multi-tenant support.

## 📋 Prerequisites

- **PHP** >= 8.1
- **Composer** >= 2.0
- **MySQL/MariaDB** or **PostgreSQL**
- **Docker** (recommended for easiest setup)

## 🎯 Choose Your Installation Method

### Option 1: DDEV (Recommended - Easiest) ⭐

DDEV provides the easiest local Drupal development experience.

#### Install DDEV

```bash
# macOS (using Homebrew)
brew install ddev/ddev/ddev

# For other OS, see: https://ddev.readthedocs.io/en/stable/
```

#### Create Drupal Project

```bash
# Create a new directory for Drupal
mkdir drupal-backend
cd drupal-backend

# Initialize DDEV
ddev config --project-type=drupal10 --docroot=web --create-docroot

# Start DDEV
ddev start

# Install Drupal using Composer
ddev composer create drupal/recommended-project

# Install Drupal
ddev drush site:install standard \
  --site-name="Next.js Drupal Backend" \
  --account-name=admin \
  --account-pass=admin \
  -y

# Get the URL
ddev describe
# Usually: https://drupal-backend.ddev.site
```

**Benefits:**
- ✅ Automatic HTTPS
- ✅ Pre-configured PHP, MySQL, Mailhog
- ✅ Easy database management
- ✅ No port conflicts

---

### Option 2: Lando (Alternative)

```bash
# Create project directory
mkdir drupal-backend
cd drupal-backend

# Create Drupal project
composer create-project drupal/recommended-project .

# Initialize Lando
lando init \
  --source cwd \
  --recipe drupal10 \
  --webroot web \
  --name drupal-backend

# Start Lando
lando start

# Install Drupal
lando drush site:install standard \
  --site-name="Next.js Drupal Backend" \
  --account-name=admin \
  --account-pass=admin \
  -y
```

---

### Option 3: Docker Compose (Manual Control)

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  drupal:
    image: drupal:10-apache
    ports:
      - "8080:80"
    volumes:
      - ./drupal-data:/var/www/html
    environment:
      - DRUPAL_DATABASE_HOST=mysql
      - DRUPAL_DATABASE_NAME=drupal
      - DRUPAL_DATABASE_USERNAME=drupal
      - DRUPAL_DATABASE_PASSWORD=drupal
    depends_on:
      - mysql

  mysql:
    image: mysql:8.0
    environment:
      - MYSQL_DATABASE=drupal
      - MYSQL_USER=drupal
      - MYSQL_PASSWORD=drupal
      - MYSQL_ROOT_PASSWORD=root
    volumes:
      - db-data:/var/lib/mysql

volumes:
  db-data:
```

```bash
# Start services
docker-compose up -d

# Access Drupal
# Visit: http://localhost:8080
# Complete installation via browser
```

---

### Option 4: Manual Installation (Traditional LAMP/MAMP)

```bash
# Create project
composer create-project drupal/recommended-project drupal-backend

cd drupal-backend

# Configure your web server to point to drupal-backend/web
# Set up database manually
# Visit site in browser to complete installation
```

---

## 📦 Install Required Modules

Once Drupal is installed, add the Next.js module and dependencies:

### Using DDEV

```bash
cd drupal-backend

# Install Next.js module
ddev composer require drupal/next

# Install Simple OAuth for authentication
ddev composer require drupal/simple_oauth

# Enable modules
ddev drush en next simple_oauth jsonapi -y

# Clear cache
ddev drush cr
```

### Using Lando

```bash
lando composer require drupal/next
lando composer require drupal/simple_oauth
lando drush en next simple_oauth jsonapi -y
lando drush cr
```

### Using Docker/Manual

```bash
composer require drupal/next
composer require drupal/simple_oauth
drush en next simple_oauth jsonapi -y
drush cr
```

---

## 🔧 Configure Drupal for Next.js

### Step 1: Enable Required Modules

Ensure these modules are enabled:
- ✅ JSON:API (core module)
- ✅ Next.js
- ✅ Simple OAuth

```bash
# Verify modules are enabled
ddev drush pm:list --status=enabled | grep -E 'jsonapi|next|simple_oauth'
```

### Step 2: Configure CORS (Important!)

Edit `sites/default/services.yml`:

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
# Clear cache after editing
ddev drush cr
```

### Step 3: Set up OAuth Keys

```bash
# Generate OAuth keys
cd drupal-backend

# Create keys directory
mkdir -p keys
chmod 700 keys

# Generate private key
openssl genrsa -out keys/private.key 2048

# Generate public key
openssl rsa -in keys/private.key -pubout -out keys/public.key

# Set permissions
chmod 600 keys/*.key
```

Update `settings.php`:

```php
// Add to sites/default/settings.php
$settings['simple_oauth.settings'] = [
  'public_key' => '../keys/public.key',
  'private_key' => '../keys/private.key',
];
```

### Step 4: Create OAuth Client

**Via Drush:**

```bash
# Create OAuth client
ddev drush simple-oauth:generate-keys ../keys

# Or via UI: /admin/config/people/simple_oauth
```

**Via Drupal UI:**

1. Go to `/admin/config/people/simple_oauth`
2. Click "Add Client"
3. Fill in:
   - **Label:** Next.js Site A
   - **New Secret:** (auto-generated)
   - **Scopes:** Select `authenticated`
4. Save
5. Copy the **Client ID** and **Client Secret** for your `.env.local`

---

## 🌐 Configure Multi-Tenant Setup

### Step 1: Create Next.js Sites

1. Go to `/admin/config/services/next`
2. Click "Add Next.js site"
3. Create 5 sites:

**Site A:**
- ID: `site-a`
- Label: `Site A`
- Base URL: `http://localhost:3001`
- Preview URL: `http://localhost:3001/api/preview`
- Preview Secret: (generate a random string)

**Repeat for Site B-E:**
- `site-b` → `http://localhost:3002`
- `site-c` → `http://localhost:3003`
- `site-d` → `http://localhost:3004`
- `site-e` → `http://localhost:3005`

### Step 2: Add Site Reference Field

Add `field_sites` to content types:

```bash
# Using Drush
ddev drush field:create node article \
  --field-name=field_sites \
  --field-type=entity_reference \
  --field-label="Sites" \
  --target-type=next_site \
  --cardinality=-1

ddev drush field:create node page \
  --field-name=field_sites \
  --field-type=entity_reference \
  --field-label="Sites" \
  --target-type=next_site \
  --cardinality=-1
```

**Or via UI:**

1. Go to `/admin/structure/types/manage/page/fields`
2. "Add field" → "Reference" → "Other"
3. **Field name:** Sites
4. **Type of item to reference:** Next site
5. **Allowed number of values:** Unlimited
6. Save
7. Repeat for Article content type

### Step 3: Configure JSON:API Permissions

1. Go to `/admin/people/permissions`
2. For "Anonymous user":
   - ✅ Access GET on JSON:API for nodes
   - ✅ View published content
3. Save permissions

---

## 🎨 Create Sample Content

### Create a Test Page

1. Go to `/node/add/page`
2. **Title:** "About Us"
3. **Body:** Add some content
4. **Sites:** Select "Site A"
5. **Published:** Yes
6. Save

### Create a Test Article

1. Go to `/node/add/article`
2. **Title:** "Welcome to Site A"
3. **Body:** Add content
4. **Sites:** Select "Site A"
5. Published
6. Save

---

## 🔐 Get Your Credentials

### OAuth Client Credentials

1. Go to `/admin/config/people/simple_oauth/oauth2_client`
2. Edit your client
3. Copy:
   - **Client ID** (UUID format)
   - **Client Secret** (hover to reveal)

Update `apps/web/.env.local`:

```env
NEXT_PUBLIC_DRUPAL_BASE_URL=https://drupal-backend.ddev.site
NEXT_IMAGE_DOMAIN=drupal-backend.ddev.site
DRUPAL_SITE_ID=site-a
DRUPAL_CLIENT_ID=your-client-id-here
DRUPAL_CLIENT_SECRET=your-client-secret-here
DRUPAL_REVALIDATE_SECRET=some-random-secret
```

---

## ✅ Verify Installation

### Test JSON:API

```bash
# Test if JSON:API is accessible
curl https://drupal-backend.ddev.site/jsonapi

# Should return JSON with available resources
```

### Test OAuth

```bash
# Get OAuth token
curl -X POST https://drupal-backend.ddev.site/oauth/token \
  -d "grant_type=client_credentials" \
  -d "client_id=YOUR_CLIENT_ID" \
  -d "client_secret=YOUR_CLIENT_SECRET"

# Should return access token
```

### Test Content

```bash
# Fetch pages
curl https://drupal-backend.ddev.site/jsonapi/node/page

# Should return your test page
```

---

## 🧪 Test with Next.js

```bash
# In your Next.js project
cd /path/to/my-turborepo
pnpm dev

# Visit health check
curl http://localhost:3001/api/health

# Visit your page
# http://localhost:3001/about-us
```

---

## 🐛 Troubleshooting

### CORS Errors

If you see CORS errors in browser console:

1. Check `services.yml` has correct CORS config
2. Ensure `http://localhost:3001` is in `allowedOrigins`
3. Clear Drupal cache: `ddev drush cr`

### OAuth Errors (401)

1. Verify keys exist in `keys/` directory
2. Check `settings.php` has correct key paths
3. Regenerate OAuth client if needed
4. Ensure client is active

### No Content Returned

1. Check content is published
2. Verify `field_sites` is populated
3. Check DRUPAL_SITE_ID matches your Next site ID
4. Verify JSON:API permissions for anonymous users

### SSL Certificate Errors

For DDEV HTTPS:

```bash
# Trust DDEV certificate
ddev config global --web-environment="HTTPS=true"
mkcert -install
```

Or use HTTP in `.env.local`:
```env
NEXT_PUBLIC_DRUPAL_BASE_URL=http://drupal-backend.ddev.site
```

---

## 📚 Useful Commands

### DDEV

```bash
ddev start              # Start project
ddev stop               # Stop project
ddev restart            # Restart
ddev drush cr           # Clear cache
ddev drush uli          # Admin login link
ddev describe           # Show URLs and info
ddev logs               # View logs
ddev ssh                # SSH into container
ddev exec               # Run commands
```

### Drush

```bash
ddev drush status       # Drupal status
ddev drush cr           # Clear cache
ddev drush uli          # One-time login
ddev drush cex          # Export config
ddev drush cim          # Import config
ddev drush updb         # Update database
ddev drush pm:list      # List modules
```

---

## 🎯 Quick Start Checklist

- [ ] Install DDEV (or alternative)
- [ ] Create Drupal project
- [ ] Install Drupal with Standard profile
- [ ] Install Next.js + Simple OAuth modules
- [ ] Configure CORS in services.yml
- [ ] Generate OAuth keys
- [ ] Create OAuth client
- [ ] Create 5 Next.js sites
- [ ] Add field_sites to content types
- [ ] Set JSON:API permissions
- [ ] Create test content
- [ ] Update .env.local with credentials
- [ ] Test API connection
- [ ] Run Next.js app

---

## 🚀 You're Ready!

Your Drupal backend is now configured for multi-tenant Next.js development!

**Next steps:**
1. Start Next.js: `pnpm dev`
2. Visit: http://localhost:3001/api/health
3. Browse your content pages

Need help? Check:
- [next-drupal.org](https://next-drupal.org)
- [Drupal Next Module](https://www.drupal.org/project/next)
- [DDEV Documentation](https://ddev.readthedocs.io)
