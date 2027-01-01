import * as React from 'react'
import Markdoc, { type Config } from '@markdoc/markdoc'
import { Layout } from './components/Layout'
import { Muted } from './components/Muted'
import { Panel } from './components/Panel'
import { Project } from './components/Project'
import { Swatch } from './components/Swatch'

const config: Config = {
  tags: {
    project: {
      render: 'Project',
      attributes: {
        name: { type: String, required: true },
        href: { type: String },
      },
    },
    muted: {
      render: 'Muted',
    },
    swatch: {
      render: 'Swatch',
      selfClosing: true,
      attributes: {
        token: { type: String, required: true },
      },
    },
    panel: {
      render: 'Panel',
    },
    layout: {
      render: 'Layout',
      attributes: {
        placement: { type: String, default: 'main' },
      },
    },
  },
}

const components = { Layout, Muted, Panel, Project, Swatch }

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
