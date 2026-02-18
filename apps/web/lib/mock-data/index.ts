import { siteAData } from "./site-a";
import { siteBData } from "./site-b";
import { siteCData } from "./site-c";
import type { MockNode, SiteMockData } from "./types";

/**
 * Multi-tenant mock data loader
 * Returns site-specific data based on DRUPAL_SITE_ID environment variable
 */
function getSiteData(): SiteMockData {
  const siteId = process.env.DRUPAL_SITE_ID || "site-a";

  switch (siteId) {
    case "site-a":
      return siteAData;
    case "site-b":
      return siteBData;
    case "site-c":
      return siteCData;
    default:
      console.warn(`Unknown DRUPAL_SITE_ID: ${siteId}, falling back to site-a`);
      return siteAData;
  }
}

// Get current site data
const currentSiteData = getSiteData();

/**
 * Export site-specific mock data
 * This data matches Drupal's JSON:API response structure
 */
export const mockHomepage = currentSiteData.homepage;
export const mockArticles = currentSiteData.articles;
export const mockPages = currentSiteData.pages;

/**
 * Get mock node by path
 * Mimics Drupal's getResourceByPath behavior
 */
export function getMockNodeByPath(path: string): MockNode | null {
  // Homepage
  if (path === "/" || path === "/home") {
    return mockHomepage;
  }

  // Check if it's in mockPages
  if (mockPages[path]) {
    return mockPages[path];
  }

  // Check if it's an article
  const article = mockArticles.find((a) => a.path?.alias === path);
  if (article) {
    return article;
  }

  return null;
}

/**
 * Get all mock path segments for static generation
 * Used in generateStaticParams()
 */
export function getMockPathSegments(): string[] {
  const paths = [
    ...Object.keys(mockPages).filter((p) => p !== "/"),
    ...mockArticles.map((a) => a.path?.alias || "").filter(Boolean),
  ];

  return paths;
}

// Re-export types for convenience
export type { MockNode, SiteMockData } from "./types";
