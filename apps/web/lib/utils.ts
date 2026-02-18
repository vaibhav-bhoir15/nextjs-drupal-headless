/**
 * Utility functions
 */

/**
 * Format a date string to a human-readable format
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date)
}

/**
 * Truncate text to a specific length
 */
export function truncate(text: string, length: number): string {
  if (text.length <= length) return text
  return text.slice(0, length) + "..."
}

/**
 * Get excerpt from HTML content
 */
export function getExcerpt(html: string, length = 160): string {
  const text = html.replace(/<[^>]*>/g, "")
  return truncate(text, length)
}
