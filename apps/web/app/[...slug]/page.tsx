import { NodeArticle, NodePage } from "@/components/node"
import { drupal } from "@/lib/drupal"
import { getSiteFilterParams } from "@/lib/get-params"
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
 */
export async function generateStaticParams() {
  try {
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
  const { slug } = await params
  const path = slug ? `/${slug.join("/")}` : "/"

  try {
    const resource = await drupal.getResourceByPath<DrupalNode>(path, {
      params: getSiteFilterParams(),
    })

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
 */
export default async function Page({ params }: PageProps) {
  const { slug } = await params
  const path = slug ? `/${slug.join("/")}` : "/"

  try {
    // Fetch the resource from Drupal
    const resource = await drupal.getResourceByPath<DrupalNode>(path, {
      params: {
        include: "field_image,field_paragraphs",
        filter: getSiteFilterParams().filter,
      },
    })

    if (!resource) {
      notFound()
    }

    // Render different components based on content type
    switch (resource.type) {
      case "node--page":
        return <NodePage node={resource} />
      
      case "node--article":
        return <NodeArticle node={resource} />
      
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
