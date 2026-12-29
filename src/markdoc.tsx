import * as React from 'react'
import Markdoc, { type Config } from '@markdoc/markdoc'
import { Project } from './components/Project'

const config: Config = {
  tags: {
    project: {
      render: 'Project',
      attributes: {
        name: { type: String, required: true },
        href: { type: String },
      },
    },
  },
}

const components = { Project }

export function MarkdocPage({ title, source }: { title: string; source: string }) {
  const ast = Markdoc.parse(source)
  const errors = Markdoc.validate(ast, config)
  if (import.meta.env.DEV && errors.length > 0) console.error(title, errors)
  const content = Markdoc.transform(ast, config)
  return (
    <>
      <title>{title}</title>
      {Markdoc.renderers.react(content, React, { components })}
    </>
  )
}
