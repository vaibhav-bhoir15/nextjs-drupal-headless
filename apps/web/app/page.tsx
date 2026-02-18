import { drupal } from "@/lib/drupal"
import { getArticlesParams, getSiteFilterParams } from "@/lib/get-params"
import type { DrupalNode } from "next-drupal"
import Link from "next/link"

/**
 * Homepage
 * Fetches and displays the front page or latest articles from Drupal
 */
export default async function Page() {
  try {
    // Try to fetch the front page from Drupal
    const frontPage = await drupal.getResourceByPath<DrupalNode>(
      process.env.DRUPAL_FRONT_PAGE || "/home",
      {
        params: {
          filter: getSiteFilterParams().filter,
        },
      }
    ).catch(() => null)

    // If front page exists, render it
    if (frontPage) {
      return (
        <main className="container mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold mb-8">{frontPage.title}</h1>
          {frontPage.body?.processed && (
            <div
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: frontPage.body.processed }}
            />
          )}
        </main>
      )
    }

    // Otherwise, show latest articles
    const articles = await drupal.getResourceCollection<DrupalNode[]>(
      "node--article",
      {
        params: getArticlesParams(0, 6),
      }
    ).catch(() => [])

    return (
      <main className="container mx-auto px-4 py-8">
        <header className="mb-12">
          <h1 className="text-4xl font-bold mb-4">
            Welcome to Your Multi-Tenant Next.js + Drupal Site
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
                <li>4. Add <code>field_sites</code> reference to content types</li>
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
