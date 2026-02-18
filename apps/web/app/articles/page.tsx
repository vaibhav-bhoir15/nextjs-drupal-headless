import { drupal } from "@/lib/drupal"
import { getArticlesParams } from "@/lib/get-params"
import { mockArticles } from "@/lib/mock-data"
import { formatDate } from "@/lib/utils"
import type { DrupalNode } from "next-drupal"
import Image from "next/image"
import Link from "next/link"

export const metadata = {
  title: "Articles",
  description: "Browse all articles",
}

/**
 * Articles Listing Page
 * Displays all articles for the current site
 */
export default async function ArticlesPage() {
  const useMockData = process.env.USE_MOCK_DATA === "true"

  let articles: DrupalNode[] = []

  try {
    if (useMockData) {
      articles = mockArticles as DrupalNode[]
    } else {
      articles = await drupal.getResourceCollection<DrupalNode[]>(
        "node--article",
        {
          params: getArticlesParams(0, 50), // Show up to 50 articles
        }
      )
    }
  } catch (error) {
    console.error("Error fetching articles:", error)
  }

  return (
    <main className="container mx-auto px-4 py-8">
      {useMockData && (
        <div className="mb-6 bg-yellow-50 border-l-4 border-yellow-400 p-4">
          <p className="text-sm text-yellow-700">
            <strong>🎨 Mock Data Mode:</strong> You&apos;re viewing sample
            content. Set USE_MOCK_DATA=false when Drupal is ready.
          </p>
        </div>
      )}

      <header className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Articles</h1>
        <p className="text-xl text-gray-600">
          Explore all articles from{" "}
          <code className="bg-gray-100 px-2 py-1 rounded">
            {process.env.DRUPAL_SITE_ID}
          </code>
        </p>
      </header>

      {articles.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg mb-4">No articles found.</p>
          <p className="text-gray-500">
            Create an article in Drupal and assign it to{" "}
            <strong>{process.env.DRUPAL_SITE_ID}</strong>
          </p>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.id}
              className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
            >
              {article.field_image?.uri?.url && (
                <div className="aspect-video bg-gray-100 relative overflow-hidden">
                  <Image
                    src={`${process.env.NEXT_PUBLIC_DRUPAL_BASE_URL}${article.field_image.uri.url}`}
                    alt={article.field_image.meta?.alt || article.title}
                    width={article.field_image.meta?.width || 800}
                    height={article.field_image.meta?.height || 450}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-6">
                <h2 className="text-2xl font-bold mb-2">
                  <Link
                    href={article.path?.alias || `/node/${article.drupal_internal__nid}`}
                    className="hover:text-blue-600 transition-colors"
                  >
                    {article.title}
                  </Link>
                </h2>
                {article.created && (
                  <time className="text-sm text-gray-500 block mb-3">
                    {formatDate(article.created)}
                  </time>
                )}
                {article.body?.summary && (
                  <p className="text-gray-600 line-clamp-3">
                    {article.body.summary}
                  </p>
                )}
                {article.body?.processed && !article.body?.summary && (
                  <div
                    className="text-gray-600 line-clamp-3"
                    dangerouslySetInnerHTML={{
                      __html: article.body.processed,
                    }}
                  />
                )}
                <Link
                  href={article.path?.alias || `/node/${article.drupal_internal__nid}`}
                  className="inline-block mt-4 text-blue-600 hover:text-blue-800 font-medium"
                >
                  Read more →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="mt-12 text-center">
        <Link
          href="/"
          className="inline-block text-gray-600 hover:text-gray-800"
        >
          ← Back to home
        </Link>
      </div>
    </main>
  )
}
