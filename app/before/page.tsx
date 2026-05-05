import Link from 'next/link'

import Renderer from '@/components/Renderer'
import { sampleMarkdown } from '@/fixtures/sample'

export default function BeforePage() {
  return (
    <main>
      <nav className="nav">
        <Link href="/">← トップ</Link>
        <Link href="/after/">/after →</Link>
      </nav>
      <h1>/before — バグ再現</h1>
      <p className="callout">
        このページは KaTeX 標準の自動採番（CSS counter）をそのまま使っています。
        「証明をみる」を閉じた状態で「分配法則」の式番号を確認したあと、details
        を開閉してみてください。番号がズレます。
      </p>
      <Renderer content={sampleMarkdown} applyFix={false} />
    </main>
  )
}
