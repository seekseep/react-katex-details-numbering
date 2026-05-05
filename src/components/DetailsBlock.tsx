import type { ReactNode } from 'react'

type Props = {
  children?: ReactNode
  'data-title'?: string
}

export default function DetailsBlock({ children, ...rest }: Props) {
  const title = rest['data-title'] ?? '詳細'
  return (
    <details>
      <summary>{title}</summary>
      <div>{children}</div>
    </details>
  )
}