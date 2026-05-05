import Link from 'next/link'

import Renderer from '@/components/Renderer'
import { sampleMarkdown } from '@/fixtures/sample'

export default function AfterPage() {
  return (
    <main>
      <nav className="nav">
        <Link href="/">← トップ</Link>
        <Link href="/before/">← /before</Link>
      </nav>
      <h1>/after — 解決策適用後</h1>
      <p className="callout">
        このページは <code>remark-auto-equation-number</code>{' '}
        プラグインを通しています。各数式に <code>\tag{'{n}'}</code>{' '}
        が静的に埋め込まれるため、details の開閉と無関係に番号が固定されます。
      </p>
      <Renderer content={sampleMarkdown} applyFix={true} />
    </main>
  )
}
