import type { DrupalNode } from "next-drupal";

/**
 * Mock data type that matches Drupal's JSON:API structure
 * Uses Partial to allow mock data to omit optional fields
 * Ensures required fields (type, id, title) are always present
 */
export type MockNode = Partial<DrupalNode> & {
  type: string;
  id: string;
  title: string;
};

/**
 * Site-specific mock data structure
 */
export interface SiteMockData {
  homepage: MockNode;
  articles: MockNode[];
  pages: Record<string, MockNode>;
}
