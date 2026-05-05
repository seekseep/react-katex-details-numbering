# react-katex-details-numbering

Next.js (SSG) demo showing how KaTeX equation auto-numbering breaks when equations live inside a collapsed `<details>` element, and how to fix it with a small remark plugin that bakes `\tag{n}` into the LaTeX source.

Live demo: https://seekseep.github.io/react-katex-details-numbering/

- `/before` — bug repro. KaTeX uses CSS counters for `\begin{equation}` numbering, and the UA stylesheet hides closed `<details>` children with `display: none`, which suppresses `counter-increment`. Toggle the `<details>` and watch the numbers shift.
- `/after` — fix applied. A small string-level rewrite (`src/lib/apply-equation-numbering.ts`) replaces each `$$\begin{equation}...\end{equation}$$` block with `$$ ...body... \tag{n} $$` before the markdown reaches `react-markdown`, so KaTeX renders explicit `(n)` text instead of relying on a CSS counter.

Article: TBD on Zenn.
