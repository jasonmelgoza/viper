import type { ReactNode } from 'react'

export function Project({ name, href, children }: { name: string; href?: string; children?: ReactNode }) {
  return (
    <article>
      <h2>{href ? <a href={href}>{name}</a> : name}</h2>
      {children}
    </article>
  )
}
