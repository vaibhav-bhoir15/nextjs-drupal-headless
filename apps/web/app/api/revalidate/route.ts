import { revalidatePath, revalidateTag } from "next/cache"
import { type NextRequest, NextResponse } from "next/server"

/**
 * API Route for On-Demand Revalidation (ISR)
 * 
 * This endpoint is called by Drupal webhooks when content is updated
 * to trigger revalidation of specific paths or tags.
 * 
 * Drupal webhook should POST to:
 * https://yoursite.com/api/revalidate?secret=YOUR_SECRET
 * 
 * Body:
 * {
 *   "path": "/about-us",
 *   "tag": "node:123" // optional
 * }
 */

export async function POST(request: NextRequest) {
  try {
    // Validate secret from query parameter
    const secret = request.nextUrl.searchParams.get("secret")
    
    if (!secret || secret !== process.env.DRUPAL_REVALIDATE_SECRET) {
      console.error("Revalidation failed: Invalid or missing secret")
      return NextResponse.json(
        { message: "Invalid secret" },
        { status: 401 }
      )
    }

    // Parse request body
    const body = await request.json()
    const { path, tag, paths, tags } = body

    // Validate that at least one revalidation target is provided
    if (!path && !tag && !paths && !tags) {
      return NextResponse.json(
        { message: "Missing path, tag, paths, or tags parameter" },
        { status: 400 }
      )
    }

    // Revalidate by path(s)
    if (path) {
      await revalidatePath(path, 'page')
      console.log(`Revalidated path: ${path}`)
    }

    if (paths && Array.isArray(paths)) {
      await Promise.all(
        paths.map(async (p) => {
          await revalidatePath(p, 'page')
          console.log(`Revalidated path: ${p}`)
        })
      )
    }

    // Revalidate by tag(s)
    if (tag) {
      revalidateTag(tag, 'page')
      console.log(`Revalidated tag: ${tag}`)
    }

    if (tags && Array.isArray(tags)) {
      tags.forEach((t) => {
        revalidateTag(t, 'page')
        console.log(`Revalidated tag: ${t}`)
      })
    }

    return NextResponse.json({
      revalidated: true,
      now: Date.now(),
      path: path || paths,
      tag: tag || tags,
    })
  } catch (error) {
    console.error("Revalidation error:", error)
    return NextResponse.json(
      {
        message: "Error revalidating",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    )
  }
}

/**
 * GET method for local testing/debugging only
 * TODO: Remove this in production - use POST for security
 * 
 * Test with: http://localhost:3001/api/revalidate?secret=YOUR_SECRET&path=/about-us
 * 
 * WARNING: GET exposes secrets in URLs (can leak in logs/proxies)
 * Production should only use POST method
 */
export async function GET(request: NextRequest) {
  try {
    // Validate secret from query parameter
    const secret = request.nextUrl.searchParams.get("secret")
    
    if (!secret || secret !== process.env.DRUPAL_REVALIDATE_SECRET) {
      return NextResponse.json(
        { message: "Invalid secret" },
        { status: 401 }
      )
    }

    // Get path from query parameter
    const path = request.nextUrl.searchParams.get("path")
    const tag = request.nextUrl.searchParams.get("tag")

    if (!path && !tag) {
      return NextResponse.json(
        { message: "Missing path or tag parameter" },
        { status: 400 }
      )
    }

    // Revalidate
    if (path) {
      await revalidatePath(path, 'page')
      console.log(`Revalidated path: ${path}`)
    }

    if (tag) {
      revalidateTag(tag, 'page')
      console.log(`Revalidated tag: ${tag}`)
    }

    return NextResponse.json({
      revalidated: true,
      now: Date.now(),
      path,
      tag,
    })
  } catch (error) {
    console.error("Revalidation error:", error)
    return NextResponse.json(
      {
        message: "Error revalidating",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    )
  }
}
