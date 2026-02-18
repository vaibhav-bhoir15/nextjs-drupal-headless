import { DrupalJsonApiParams } from "drupal-jsonapi-params"
import { getSiteId } from "./drupal"

/**
 * JSON:API query parameter builder utilities
 * Uses drupal-jsonapi-params for clean parameter construction
 */

/**
 * Get base filter for multi-tenant site filtering
 * All content queries should include this to filter by current site
 */
export function getSiteFilter(): [string, string] {
  const siteId = getSiteId()
  
  return ["field_sites.meta.drupal_internal__target_id", siteId]
}

/**
 * Get parameters for fetching a page node
 * Includes paragraphs, media, and images
 */
export function getPageParams() {
  const params = new DrupalJsonApiParams()

  return params
    .addFilter("status", "1") // Only published
    .addFilter(...getSiteFilter()) // Filter by site
    .addInclude([
      "field_image",
      "field_image.field_media_image",
      "field_paragraphs",
      "field_paragraphs.field_image",
      "field_paragraphs.field_image.field_media_image",
    ])
    .getQueryObject()
}

/**
 * Get parameters for fetching an article node
 * Includes author, tags, categories, and images
 */
export function getArticleParams() {
  const params = new DrupalJsonApiParams()

  return params
    .addFilter("status", "1") // Only published
    .addFilter(...getSiteFilter()) // Filter by site
    .addInclude([
      "uid",
      "field_image",
      "field_image.field_media_image",
      "field_tags",
      "field_category",
    ])
    .addSort("created", "DESC") // Newest first
    .getQueryObject()
}

/**
 * Get parameters for fetching article collection (listing)
 */
export function getArticlesParams(page = 0, limit = 10) {
  const params = new DrupalJsonApiParams()

  return params
    .addFilter("status", "1")
    .addFilter(...getSiteFilter())
    .addInclude([
      "field_image",
      "field_image.field_media_image",
      "field_tags",
    ])
    .addSort("created", "DESC")
    .addPageLimit(limit)
    .addPageOffset(page * limit)
    .getQueryObject()
}

/**
 * Get parameters for fetching menu items
 * Note: Menu name filtering should be done at the resource level
 */
export function getMenuParams() {
  const params = new DrupalJsonApiParams()

  return params
    .addFilter("enabled", "1")
    .addSort("weight", "ASC")
    .getQueryObject()
}

/**
 * Get parameters for search (if using Search API)
 */
export function getSearchParams(query: string, page = 0, limit = 10) {
  const params = new DrupalJsonApiParams()

  return params
    .addFilter("keys", query)
    .addFilter(...getSiteFilter())
    .addPageLimit(limit)
    .addPageOffset(page * limit)
    .getQueryObject()
}

/**
 * Get parameters for fetching paragraph/component data
 * Used for Layout Builder components
 */
export function getParagraphParams() {
  const params = new DrupalJsonApiParams()

  return params
    .addInclude([
      "field_image",
      "field_image.field_media_image",
      "field_link",
      "field_items",
    ])
    .getQueryObject()
}

/**
 * Generic helper to build custom params with site filtering
 */
export function buildParams(config: {
  include?: string[]
  filters?: Record<string, string>
  sort?: { field: string; direction: "ASC" | "DESC" }[]
  page?: { limit: number; offset: number }
}) {
  const params = new DrupalJsonApiParams()

  // Always add site filter
  params.addFilter(...getSiteFilter())

  // Add status filter by default (only published)
  if (!config.filters?.status) {
    params.addFilter("status", "1")
  }

  // Add custom filters
  if (config.filters) {
    Object.entries(config.filters).forEach(([key, value]) => {
      params.addFilter(key, value)
    })
  }

  // Add includes
  if (config.include) {
    params.addInclude(config.include)
  }

  // Add sorting
  if (config.sort) {
    config.sort.forEach(({ field, direction }) => {
      params.addSort(field, direction)
    })
  }

  // Add pagination
  if (config.page) {
    params.addPageLimit(config.page.limit)
    params.addPageOffset(config.page.offset)
  }

  return params.getQueryObject()
}

/**
 * Helper to get base params with site filtering
 * Used for fetching content specific to the current site
 */
export function getSiteFilterParams() {
  return {
    filter: getSiteFilter(),
  }
}
