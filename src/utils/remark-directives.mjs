import { visit } from 'unist-util-visit'

/**
 * Maps custom container directives to layout markup.
 * Handles: :::columns{cols=N}
 * Unknown directive names are left inert.
 */
export function remarkLayoutDirectives() {
  return (tree) => {
    visit(tree, (node) => {
      if (node.type !== 'containerDirective' || node.name !== 'columns') return

      const cols = Number(node.attributes?.cols) || 2
      const data = node.data || (node.data = {})
      data.hName = 'div'
      data.hProperties = {
        className: 'content-columns',
        style: `grid-template-columns: repeat(${cols}, minmax(0, 1fr));`,
      }
    })
  }
}
