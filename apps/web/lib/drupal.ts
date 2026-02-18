import { NextDrupal } from "next-drupal"

/**
 * Create a new NextDrupal client instance
 * 
 * This client handles all communication with the Drupal JSON:API
 * and includes authentication, caching, and multi-site filtering
 */
export const drupal = new NextDrupal(
  process.env.NEXT_PUBLIC_DRUPAL_BASE_URL as string,
  {
    // OAuth authentication
    auth: process.env.DRUPAL_CLIENT_ID && process.env.DRUPAL_CLIENT_SECRET
      ? {
          clientId: process.env.DRUPAL_CLIENT_ID,
          clientSecret: process.env.DRUPAL_CLIENT_SECRET,
        }
      : undefined,

    // Optional: Front page path
    frontPage: process.env.DRUPAL_FRONT_PAGE || "/home",

    // Optional: Debug mode
    debug: process.env.NEXT_PUBLIC_DEBUG === "true",

    // Optional: Custom headers
    headers: {
      "Content-Type": "application/vnd.api+json",
      Accept: "application/vnd.api+json",
    },

    // Optional: Fetch options
    fetcher: async (url, options) => {
      const response = await fetch(url, {
        ...options,
        // Add custom fetch options here if needed
        next: {
          // Next.js 15 revalidation
          revalidate: 60, // Revalidate every 60 seconds by default
        },
      })

      if (!response.ok) {
        // Enhanced error handling
        const error = await response.text()
        console.error(`Drupal API Error: ${response.status}`, error)
        throw new Error(`Drupal API Error: ${response.status}`)
      }

      return response
    },
  }
)

/**
 * Get the current site ID for multi-tenant filtering
 */
export function getSiteId(): string {
  const siteId = process.env.DRUPAL_SITE_ID
  
  if (!siteId) {
    throw new Error(
      "DRUPAL_SITE_ID environment variable is required for multi-tenant setup"
    )
  }

  return siteId
}

/**
 * Validate required environment variables
 */
export function validateDrupalConfig(): void {
  const required = [
    "NEXT_PUBLIC_DRUPAL_BASE_URL",
    "NEXT_IMAGE_DOMAIN",
    "DRUPAL_SITE_ID",
  ]

  const missing = required.filter((key) => !process.env[key])

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}\n` +
      `Please check your .env.local file.`
    )
  }

  // Validate OAuth authentication
  const hasOAuth = process.env.DRUPAL_CLIENT_ID && process.env.DRUPAL_CLIENT_SECRET

  if (!hasOAuth) {
    console.warn(
      "Warning: OAuth authentication not configured. " +
      "Add DRUPAL_CLIENT_ID and DRUPAL_CLIENT_SECRET to enable authentication."
    )
  }
}

// Validate on initialization (only in Node.js environment)
if (typeof window === "undefined") {
  try {
    validateDrupalConfig()
  } catch (error) {
    console.error("Drupal configuration error:", error)
  }
}
