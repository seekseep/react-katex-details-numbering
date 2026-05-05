const EQUATION_BLOCK_RE =
  /\$\$\s*\n?\\begin\{equation\}([\s\S]*?)\\end\{equation\}\s*\n?\$\$/g

export function applyEquationNumbering(markdown: string): string {
  let counter = 0
  return markdown.replace(EQUATION_BLOCK_RE, (_match, body: string) => {
    counter += 1
    const trimmed = body.trim()
    return `$$\n${trimmed}\n\\tag{${counter}}\n$$`
  })
}