import type { ReactNode } from 'react'

export function GenerationHistory({
  noun,
  pending,
  failed,
  children,
}: {
  noun: 'icons' | 'posts'
  pending: boolean
  failed: boolean
  children: ReactNode
}) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-2xl font-semibold tracking-tight">Generated {noun}</h2>
      {pending ? (
        <p className="text-ink-muted">Loading {noun}…</p>
      ) : failed ? (
        <p role="alert" className="rounded-lg bg-red-50 p-4 text-red-800">
          The {noun === 'icons' ? 'icon' : 'post'} list could not be loaded.
        </p>
      ) : (
        children
      )}
    </section>
  )
}
