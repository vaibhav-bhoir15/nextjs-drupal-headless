import type { DrupalNode } from "next-drupal"

interface NodePageProps {
  node: DrupalNode
}

/**
 * Component for rendering Page content type
 */
export function NodePage({ node }: NodePageProps) {
  return (
    <article className="container mx-auto px-4 py-8 max-w-4xl">
      <header className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{node.title}</h1>
        {node.field_summary && (
          <p className="text-xl text-gray-600 leading-relaxed">
            {node.field_summary}
          </p>
        )}
      </header>

      {/* Main body content */}
      {node.body?.processed && (
        <div
          className="prose prose-lg max-w-none mb-8"
          dangerouslySetInnerHTML={{ __html: node.body.processed }}
        />
      )}

      {/* Placeholder for paragraphs/layout builder */}
      {node.field_paragraphs && node.field_paragraphs.length > 0 && (
        <div className="mt-12 space-y-8">
          {/* TODO: Implement paragraph component mapping */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
            <p className="text-sm text-gray-600">
              <strong>{node.field_paragraphs.length}</strong> layout components will be rendered here
              with <code>packages/layout-resolver</code>
            </p>
          </div>
        </div>
      )}
    </article>
  )
}
