import type { DrupalNode } from "next-drupal"
import Image from "next/image"
import Link from "next/link"

interface NodeArticleProps {
  node: DrupalNode
}

/**
 * Component for rendering Article content type
 */
export function NodeArticle({ node }: NodeArticleProps) {
  return (
    <article className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Article header */}
      <header className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          {node.title}
        </h1>

        {/* Meta information */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
          {node.created && (
            <time
              dateTime={node.created}
              className="flex items-center gap-2"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              {new Date(node.created).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
          )}

          {node.uid?.display_name && (
            <div className="flex items-center gap-2">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              <span>By {node.uid.display_name}</span>
            </div>
          )}
        </div>

        {/* Tags/Categories */}
        {node.field_tags && node.field_tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {node.field_tags.map((tag: { id: string; name: string; drupal_internal__tid: number }) => (
              <Link
                key={tag.id}
                href={`/tags/${tag.drupal_internal__tid}`}
                className="inline-block px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
              >
                {tag.name}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Featured image */}
      {node.field_image?.field_media_image && (
        <figure className="mb-8 -mx-4 md:mx-0">
          <Image
            src={`${process.env.NEXT_PUBLIC_DRUPAL_BASE_URL}${node.field_image.field_media_image.uri.url}`}
            width={node.field_image.field_media_image.resourceIdObjMeta?.width || 1200}
            height={node.field_image.field_media_image.resourceIdObjMeta?.height || 630}
            alt={node.field_image.field_media_image.resourceIdObjMeta?.alt || node.title}
            className="w-full h-auto rounded-lg"
            priority
          />
          {node.field_image.field_media_image.resourceIdObjMeta?.title && (
            <figcaption className="mt-2 text-sm text-gray-600 text-center">
              {node.field_image.field_media_image.resourceIdObjMeta.title}
            </figcaption>
          )}
        </figure>
      )}

      {/* Article body */}
      {node.body?.processed && (
        <div
          className="prose prose-lg max-w-none mb-12
            prose-headings:font-bold
            prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline
            prose-img:rounded-lg
            prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded
            prose-pre:bg-gray-900 prose-pre:text-gray-100"
          dangerouslySetInnerHTML={{ __html: node.body.processed }}
        />
      )}

      {/* Related content or call-to-action */}
      <footer className="mt-12 pt-8 border-t border-gray-200">
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 text-blue-600 hover:underline"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to all articles
        </Link>
      </footer>
    </article>
  )
}
