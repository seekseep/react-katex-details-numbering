import type { Root } from 'mdast'
import { visit } from 'unist-util-visit'

export default function remarkDetailsDirective() {
  return (tree: Root) => {
    visit(tree, (node) => {
      if (node.type !== 'containerDirective') return
      if (node.name !== 'details') return

      const data = node.data || (node.data = {})
      const attrs = (node.attributes ?? {}) as Record<string, string>

      data.hName = 'details'
      data.hProperties = {
        ...(data.hProperties || {}),
        'data-title': attrs.title ?? '',
      }
    })
  }
}