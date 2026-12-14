import type { ReactNode } from 'react'
import { ImageLightbox } from '@/components/ImageLightbox'

export type Template = {
  name: string
  summary: string
  requires: string[]
  instructions: string
  image: string
}

export type Accessory = { name: string; description: string; image: string }

export type PostAssets = {
  instructions: string | null
  templates: Template[]
  accessories: Accessory[]
}

export function AssetCatalog({ instructions, templates, accessories }: PostAssets) {
  return (
    <div className="space-y-6">
      {instructions && (
        <Expandable title="General instructions">
          <Instructions text={instructions} />
        </Expandable>
      )}
      <AssetGroup
        title="Templates"
        hint="Each post follows the template you pick: its layout, its instructions and the accessories it requires."
        empty="No templates."
        items={templates}
        render={(template) => (
          <>
            <p className="text-sm font-semibold">{template.name}</p>
            {template.summary && (
              <p className="text-sm text-ink-muted">{template.summary}</p>
            )}
            {template.requires.length > 0 && (
              <p className="text-xs text-ink-muted">
                Requires: {template.requires.join(', ')}
              </p>
            )}
            {template.instructions && (
              <details className="mt-1 text-sm">
                <summary className="cursor-pointer font-medium text-gold-dark">
                  Instructions
                </summary>
                <Instructions text={template.instructions} />
              </details>
            )}
          </>
        )}
        imageAlt={(template) => template.summary || template.name}
      />
      <AssetGroup
        title="Accessories"
        hint="Small elements the infographic can include. Templates bring the ones they require; others are added when they fit the post."
        empty="No accessories."
        items={accessories}
        render={(accessory) => (
          <>
            <p className="text-sm font-semibold">{accessory.name}</p>
            {accessory.description && (
              <p
                className="line-clamp-3 text-sm text-ink-muted"
                title={accessory.description}
              >
                {accessory.description}
              </p>
            )}
          </>
        )}
        imageAlt={(accessory) => accessory.description || accessory.name}
      />
    </div>
  )
}

function Expandable({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group rounded-2xl border border-line bg-white">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 font-semibold">
        {title}
        <span
          aria-hidden
          className="text-ink-muted transition-transform group-open:rotate-90"
        >
          ›
        </span>
      </summary>
      <div className="border-t border-line p-4">{children}</div>
    </details>
  )
}

function Instructions({ text }: { text: string }) {
  return (
    <pre className="mt-2 overflow-x-auto font-sans text-sm whitespace-pre-wrap text-ink-muted">
      {text}
    </pre>
  )
}

type GroupProps<T extends { name: string; image: string }> = {
  title: string
  hint: string
  empty: string
  items: T[]
  render: (item: T) => ReactNode
  imageAlt: (item: T) => string
}

function AssetGroup<T extends { name: string; image: string }>({
  title,
  hint,
  empty,
  items,
  render,
  imageAlt,
}: GroupProps<T>) {
  return (
    <div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mb-4 text-sm text-ink-muted">{hint}</p>
      {items.length === 0 ? (
        <p className="text-ink-muted">{empty}</p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
          {items.map((item) => (
            <li
              key={item.name}
              className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white"
            >
              <ImageLightbox
                src={item.image}
                alt={imageAlt(item)}
                className="rounded-none border-0 bg-surface-muted p-4 focus-visible:-outline-offset-4"
              >
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  className="aspect-square w-full object-contain"
                />
              </ImageLightbox>
              <div className="flex flex-1 flex-col gap-1 p-3">{render(item)}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
