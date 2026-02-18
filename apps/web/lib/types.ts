import type { DrupalNode } from "next-drupal"

/**
 * Extended Drupal node types with common fields
 */

export interface DrupalNodePage extends DrupalNode {
  field_summary?: string
  field_paragraphs?: any[]
}

export interface DrupalNodeArticle extends DrupalNode {
  field_image?: {
    field_media_image?: {
      uri: {
        url: string
      }
      resourceIdObjMeta?: {
        alt?: string
        title?: string
        width?: number
        height?: number
      }
    }
  }
  field_tags?: Array<{
    id: string
    name: string
    drupal_internal__tid: number
  }>
  field_category?: {
    id: string
    name: string
  }
}

/**
 * Common Drupal field types
 */
export interface DrupalTextField {
  value?: string
  processed?: string
  summary?: string
  format?: string
}

export interface DrupalMediaImage {
  id: string
  type: string
  field_media_image: {
    uri: {
      url: string
    }
    resourceIdObjMeta?: {
      alt?: string
      title?: string
      width?: number
      height?: number
    }
  }
}

export interface DrupalParagraph {
  id: string
  type: string
  [key: string]: any
}

/**
 * Drupal menu item type
 */
export interface DrupalMenuItem {
  id: string
  title: string
  url: string
  enabled: boolean
  weight: number
  expanded: boolean
  items?: DrupalMenuItem[]
}
