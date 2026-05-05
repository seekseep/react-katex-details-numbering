import Link from 'next/link'

export default function HomePage() {
  return (
    <main>
      <h1>KaTeX × details の数式採番デモ</h1>
      <p>
        Next.js (SSG) + react-markdown + rehype-katex の構成で、
        <code>&lt;details&gt;</code> の中に置いた数式が KaTeX
        の自動採番からこぼれて番号がズレる問題と、その解決策を比較するデモです。
      </p>

      <h2>ページ</h2>
      <ul>
        <li>
          <Link href="/before/">/before — バグ再現</Link>
        </li>
        <li>
          <Link href="/after/">/after — 解決策適用後</Link>
        </li>
      </ul>

      <h2>確認手順</h2>
      <ol>
        <li>
          <Link href="/before/">/before</Link> を開き、「証明をみる」を
          <strong>閉じたまま</strong>下までスクロールして式番号を確認する
        </li>
        <li>「証明をみる」を開閉して、最後の数式の番号が変わることを確認する</li>
        <li>
          <Link href="/after/">/after</Link> で同じ操作をして、開閉に関わらず番号が固定されることを確認する
        </li>
      </ol>

      <p>
        ソース:{' '}
        <a href="https://github.com/seekseep/react-katex-details-numbering">
          github.com/seekseep/react-katex-details-numbering
        </a>
      </p>
    </main>
  )
}
