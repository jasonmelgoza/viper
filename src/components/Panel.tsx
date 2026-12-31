import type { ReactNode } from 'react'

export function Panel({ children }: { children?: ReactNode }) {
  return <div data-ground="subtle">{children}</div>
}
