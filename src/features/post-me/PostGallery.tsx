import { CopyableText } from '@/components/CopyableText'
import { ImageLightbox } from '@/components/ImageLightbox'

export type PostRun = {
  id: string
  createdAt: string | null
  postId: string
  /** Template used; null for runs from before templates. */
  template: string | null
  accessories: string[]
  /** Only set on the oldest runs, from before templates. */
  illustration: boolean
  image: string
  text: string | null
}

const dateFormat = new Intl.DateTimeFormat(undefined, {
  dateStyle: 'medium',
  timeStyle: 'short',
})

export function PostGallery({ runs }: { runs: PostRun[] }) {
  if (runs.length === 0) {
    return <p className="text-ink-muted">No posts generated yet.</p>
  }

  return (
    <ul className="space-y-4">
      {runs.map((run) => (
        <li key={run.id}>
          <details className="group rounded-2xl border border-line bg-white">
            <summary className="flex cursor-pointer list-none items-center gap-4 p-4">
              <img
                src={run.image}
                alt=""
                loading="lazy"
                className="size-16 shrink-0 rounded-lg bg-surface-muted object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{run.postId}</p>
                <p className="text-sm text-ink-muted">
                  {run.createdAt && (
                    <time dateTime={run.createdAt}>
                      {dateFormat.format(new Date(run.createdAt))}
                    </time>
                  )}
                  {run.template
                    ? ` · ${run.template}`
                    : run.illustration && ' · With illustration'}
                </p>
              </div>
              <span
                aria-hidden
                className="text-ink-muted transition-transform group-open:rotate-90"
              >
                ›
              </span>
            </summary>
            <div className="space-y-5 border-t border-line p-6">
              {(run.template || run.accessories.length > 0) && (
                <dl className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
                  {run.template && (
                    <div className="flex gap-1">
                      <dt className="text-ink-muted">Template:</dt>
                      <dd className="font-medium">{run.template}</dd>
                    </div>
                  )}
                  {run.accessories.length > 0 && (
                    <div className="flex gap-1">
                      <dt className="text-ink-muted">Accessories:</dt>
                      <dd className="font-medium">{run.accessories.join(', ')}</dd>
                    </div>
                  )}
                </dl>
              )}
              {run.text === null ? (
                <p className="text-ink-muted">The draft could not be loaded.</p>
              ) : (
                <CopyableText
                  text={run.text}
                  label={`Post text for ${run.postId}, run ${run.id}`}
                />
              )}
              <ImageLightbox
                src={run.image}
                alt={`Infographic for ${run.postId}`}
                className="w-fit"
              >
                <img
                  src={run.image}
                  alt=""
                  loading="lazy"
                  className="max-h-[32rem] max-w-full rounded-lg object-contain"
                />
              </ImageLightbox>
            </div>
          </details>
        </li>
      ))}
    </ul>
  )
}
