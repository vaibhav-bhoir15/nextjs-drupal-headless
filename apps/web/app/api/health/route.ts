import { getSiteId } from "@/lib/drupal"
import { NextResponse } from "next/server"

/**
 * Health check endpoint to verify Next.js configuration
 * 
 * GET /api/health
 */
export async function GET() {
  try {
    const siteId = getSiteId()
    const drupalUrl = process.env.NEXT_PUBLIC_DRUPAL_BASE_URL

    return NextResponse.json({
      status: "ok",
      timestamp: new Date().toISOString(),
      config: {
        siteId,
        drupalUrl,
        hasAuth: !!(process.env.DRUPAL_CLIENT_ID && process.env.DRUPAL_CLIENT_SECRET),
        hasRevalidateSecret: !!process.env.DRUPAL_REVALIDATE_SECRET,
      },
    })
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    )
  }
}
