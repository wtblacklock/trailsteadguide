/**
 * Server-rendered JSON-LD block. Use in any page/layout that needs
 * structured data in the document head.
 */
export default function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify leaves "<" alone, so a "</script>" inside copy would
      // end the block early. The escaped form parses to the same string.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
