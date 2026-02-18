import { drupal } from "@/lib/drupal"
import { getArticlesParams, getSiteFilter } from "@/lib/get-params"
import { mockArticles, mockHomepage } from "@/lib/mock-data"
import { DrupalJsonApiParams } from "drupal-jsonapi-params"
import type { DrupalNode } from "next-drupal"
import Link from "next/link"

/**
 * Homepage
 * Fetches and displays the front page or latest articles from Drupal
 * Uses mock data when USE_MOCK_DATA=true
 */
export default async function Page() {
  const useMockData = process.env.USE_MOCK_DATA === "true"

  try {
    let frontPage: DrupalNode | null = null
    let articles: DrupalNode[] = []

    if (useMockData) {
      // Use mock data
      frontPage = mockHomepage as DrupalNode
      articles = mockArticles as DrupalNode[]
    } else {
      // Fetch from Drupal
      // Fetch all pages for this site and find the home page
      const homePageParams = new DrupalJsonApiParams()
      homePageParams
        .addFilter(...getSiteFilter())
        .addFilter("status", "1")
        .addFields("node--page", ["title", "body", "path"])
      
      const homePages = await drupal
        .getResourceCollection<DrupalNode[]>("node--page", {
          params: homePageParams.getQueryObject(),
        })
        .catch(() => [])
      
      // Find the page with /home alias
      const homePath = process.env.DRUPAL_FRONT_PAGE || "/home"
      frontPage = homePages.find(page => page.path?.alias === homePath) ?? null

      articles = await drupal.getResourceCollection<DrupalNode[]>(
        "node--article",
        {
          params: getArticlesParams(0, 6),
        }
      ).catch(() => [])
    }

    // If front page exists, render it
    if (frontPage) {
      return (
        <main className="container mx-auto px-4 py-8">
          {useMockData && (
            <div className="mb-6 bg-yellow-50 border-l-4 border-yellow-400 p-4">
              <p className="text-sm text-yellow-700">
                <strong>🎨 Mock Data Mode:</strong> You&apos;re viewing sample content. Set USE_MOCK_DATA=false when Drupal is ready.
              </p>
            </div>
          )}
          <h1 className="text-4xl font-bold mb-8">{frontPage.title}</h1>
          {frontPage.body?.processed && (
            <div
              className="prose prose-lg max-w-none mb-8"
              dangerouslySetInnerHTML={{ __html: frontPage.body.processed }}
            />
          )}
          <div className="mt-8">
            <Link
              href="/articles"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              View All Articles →
            </Link>
          </div>
        </main>
      )
    }

    return (
      <main className="container mx-auto px-4 py-8">
        {useMockData && (
          <div className="mb-6 bg-yellow-50 border-l-4 border-yellow-400 p-4">
            <p className="text-sm text-yellow-700">
              <strong>🎨 Mock Data Mode:</strong> You&apos;re viewing sample content. Set USE_MOCK_DATA=false when Drupal is ready.
            </p>
          </div>
        )}
        <header className="mb-12">
          <h1 className="text-4xl font-bold mb-4">
            Welcome to Your Multi-Tenant Next.js + Drupal kSite
          </h1>
          <p className="text-xl text-gray-600">
            Site ID: <code className="bg-gray-100 px-2 py-1 rounded">{process.env.DRUPAL_SITE_ID}</code>
          </p>
        </header>

        {articles.length > 0 && (
          <section>
            <h2 className="text-3xl font-bold mb-6">Latest Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <article
                  key={article.id}
                  className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <h3 className="text-xl font-bold mb-2">
                    <Link
                      href={article.path?.alias || `/node/${article.drupal_internal__nid}`}
                      className="hover:text-blue-600"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  {article.created && (
                    <time className="text-sm text-gray-600" dateTime={article.created}>
                      {new Date(article.created).toLocaleDateString()}
                    </time>
                  )}
                  {article.body?.summary && (
                    <p className="mt-4 text-gray-700">{article.body.summary}</p>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {articles.length === 0 && !frontPage && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              No content found. Make sure your Drupal site is configured and content is assigned to this site.
            </p>
            <div className="mt-8 space-y-4">
              <p className="text-sm text-gray-500">
                <strong>Next steps:</strong>
              </p>
              <ul className="text-sm text-gray-600 space-y-2 text-left max-w-md mx-auto">
                <li>1. Configure Drupal connection in <code>.env.local</code></li>
                <li>2. Install the Next.js module in Drupal</li>
                <li>3. Create a &ldquo;Next Site&rdquo; entity in Drupal for: <code>{process.env.DRUPAL_SITE_ID}</code></li>
                <li>4. Add <code>field_site</code> reference to content types</li>
                <li>5. Assign content to this site</li>
              </ul>
            </div>
          </div>
        )}
      </main>
    )
  } catch (error) {
    console.error("Error fetching homepage:", error)
    
    return (
      <main className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-4xl font-bold mb-4 text-red-600">Connection Error</h1>
        <p className="text-gray-600 mb-8">
          Unable to connect to Drupal. Please check your configuration.
        </p>
        <div className="bg-gray-100 p-4 rounded-lg text-left max-w-2xl mx-auto">
          <p className="font-mono text-sm text-gray-800">
            {error instanceof Error ? error.message : "Unknown error"}
          </p>
        </div>
        <div className="mt-8">
          <Link
            href="/api/health"
            className="text-blue-600 hover:underline"
          >
            Check API Health
          </Link>
        </div>
      </main>
    )
  }
}

// Revalidate this page every 60 seconds
export const revalidate = 60
