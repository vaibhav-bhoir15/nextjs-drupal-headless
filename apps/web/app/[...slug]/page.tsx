import { NodeArticle, NodePage } from "@/components/node"
import { drupal } from "@/lib/drupal"
import { getSiteFilterParams } from "@/lib/get-params"
import { getMockNodeByPath, getMockPathSegments } from "@/lib/mock-data/index"
import { type Metadata } from "next"
import type { DrupalNode } from "next-drupal"
import { notFound } from "next/navigation"

interface PageProps {
  params: Promise<{
    slug?: string[]
  }>
}

/**
 * Generate static params for all pages in Drupal
 * This runs at build time to pre-render all pages
 * Uses mock data when USE_MOCK_DATA=true
 */
export async function generateStaticParams() {
  const useMockData = process.env.USE_MOCK_DATA === "true"

  try {
    if (useMockData) {
      // Use mock data paths
      const paths = getMockPathSegments()
      return paths.map((path) => ({
        slug: path.replace(/^\//, "").split("/"),
      }))
    }

    // Fetch path segments for all pages and articles
    const paths = await drupal.getResourceCollectionPathSegments(
      ["node--page", "node--article"],
      {
        params: getSiteFilterParams(),
      }
    )

    return paths.map((path) => ({
      slug: path.segments,
    }))
  } catch (error) {
    console.error("Error generating static params:", error)
    return []
  }
}

/**
 * Generate metadata for SEO
 */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const useMockData = process.env.USE_MOCK_DATA === "true"
  const { slug } = await params
  const path = slug ? `/${slug.join("/")}` : "/"

  try {
    let resource: DrupalNode | null = null

    if (useMockData) {
      resource = getMockNodeByPath(path) as DrupalNode | null
    } else {
      resource = await drupal.getResourceByPath<DrupalNode>(path, {
        params: getSiteFilterParams(),
      }).catch(() => null)
    }

    if (!resource) {
      return {
        title: "Page Not Found",
      }
    }

    // Extract metadata from Drupal
    const title = resource.title
    const description = resource.field_meta_description || resource.body?.summary || ""
    
    return {
      title,
      description,
      openGraph: {
        title,
        description,
        type: "website",
      },
    }
  } catch (error) {
    console.error("Error generating metadata:", error)
    return {
      title: "Error",
    }
  }
}

/**
 * Dynamic page component
 * Fetches and renders content from Drupal
 * Uses mock data when USE_MOCK_DATA=true
 */
export default async function Page({ params }: PageProps) {
  const useMockData = process.env.USE_MOCK_DATA === "true"
  const { slug } = await params
  const path = slug ? `/${slug.join("/")}` : "/"

  try {
    let resource: DrupalNode | null = null

    if (useMockData) {
      // Use mock data
      resource = getMockNodeByPath(path) as DrupalNode | null
    } else {
      // Fetch the resource from Drupal
      resource = await drupal.getResourceByPath<DrupalNode>(path, {
        params: getSiteFilterParams(),
      }).catch(async (error) => {
        console.error('Error fetching page:', error)
        return null
      })
    }

    if (!resource) {
      notFound()
    }

    // Render different components based on content type
    switch (resource.type) {
      case "node--page":
        return (
          <>
            {useMockData && (
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                <p className="text-sm text-yellow-700">
                  <strong>🎨 Mock Data Mode:</strong> You&apos;re viewing sample content. Set USE_MOCK_DATA=false when Drupal is ready.
                </p>
              </div>
            )}
            <NodePage node={resource} />
          </>
        )
      
      case "node--article":
        return (
          <>
            {useMockData && (
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                <p className="text-sm text-yellow-700">
                  <strong>🎨 Mock Data Mode:</strong> You&apos;re viewing sample content. Set USE_MOCK_DATA=false when Drupal is ready.
                </p>
              </div>
            )}
            <NodeArticle node={resource} />
          </>
        )
      
      default:
        return (
          <div className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold mb-4">{resource.title}</h1>
            <p className="text-gray-600">
              Content type <code>{resource.type}</code> is not yet implemented.
            </p>
            <p className="text-sm text-gray-500 mt-4">
              Create a component in <code>components/node/</code> for this content type.
            </p>
          </div>
        )
    }
  } catch (error) {
    console.error("Error fetching page:", error)
    notFound()
  }
}

/**
 * Configure page revalidation
 */
export const revalidate = 60 // Revalidate every 60 seconds
