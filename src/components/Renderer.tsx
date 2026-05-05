import Markdown from 'react-markdown'
import rehypeKatex from 'rehype-katex'
import remarkDirective from 'remark-directive'
import remarkMath from 'remark-math'
import type { PluggableList } from 'unified'

import { applyEquationNumbering } from '@/lib/apply-equation-numbering'
import remarkDetailsDirective from '@/lib/remark-details-directive'
import DetailsBlock from './DetailsBlock'

type Props = {
  content: string
  applyFix: boolean
}

export default function Renderer({ content, applyFix }: Props) {
  const processedContent = applyFix ? applyEquationNumbering(content) : content

  const remarkPlugins: PluggableList = [
    remarkMath,
    remarkDirective,
    remarkDetailsDirective,
  ]

  const rehypePlugins: PluggableList = [rehypeKatex]

  return (
    <div className="markdown">
      <Markdown
        remarkPlugins={remarkPlugins}
        rehypePlugins={rehypePlugins}
        components={{
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          details: DetailsBlock as any,
        }}
      >
        {processedContent}
      </Markdown>
    </div>
  )
}