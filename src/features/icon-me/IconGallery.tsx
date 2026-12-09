import { ImageLightbox } from '../../components/ImageLightbox'

export type IconRun = {
  id: string
  createdAt: string | null
  images: { url: string; prompt: string }[]
}

const dateFormat = new Intl.DateTimeFormat(undefined, {
  dateStyle: 'medium',
  timeStyle: 'short',
})

export function IconGallery({ runs }: { runs: IconRun[] }) {
  const icons = runs.flatMap((run) =>
    run.images.map((image) => ({ ...image, createdAt: run.createdAt })),
  )

  if (icons.length === 0) {
    return <p className="text-ink-muted">No icons generated yet.</p>
  }

  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {icons.map((icon) => (
        <li
          key={icon.url}
          className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-md"
        >
          <ImageLightbox
            src={icon.url}
            alt={icon.prompt || 'Generated icon'}
            className="bg-surface-muted p-4"
          >
            <img
              src={icon.url}
              alt=""
              loading="lazy"
              className="aspect-square w-full object-contain"
            />
          </ImageLightbox>
          <div className="flex flex-1 flex-col gap-1 p-3">
            {icon.prompt && (
              <p className="line-clamp-2 text-sm font-medium" title={icon.prompt}>
                {icon.prompt}
              </p>
            )}
            {icon.createdAt && (
              <time dateTime={icon.createdAt} className="mt-auto text-xs text-ink-muted">
                {dateFormat.format(new Date(icon.createdAt))}
              </time>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
