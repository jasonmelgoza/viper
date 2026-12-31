import type { ReactNode } from 'react'

export function Layout({ placement = 'main', children }: { placement?: string; children?: ReactNode }) {
  const layout = placement === 'wide' || placement === 'full' ? placement : undefined
  return (
    <div data-layout={layout} data-ground="subtle">
      {children}
    </div>
  )
}
