import type { ReactNode } from 'react'

export function Muted({ children }: { children?: ReactNode }) {
  return <div data-tone="muted">{children}</div>
}
