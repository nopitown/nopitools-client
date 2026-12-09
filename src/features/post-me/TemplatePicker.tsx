import type { Template } from './AssetCatalog'

type Props = {
  templates: Template[]
  value: string | null
  onChange: (name: string) => void
  status: 'pending' | 'error' | 'success'
}

/** Radio cards to choose the infographic template, each with its example image. */
export function TemplatePicker({ templates, value, onChange, status }: Props) {
  return (
    <fieldset className="grid gap-3" aria-required="true">
      <legend className="mb-1 font-semibold">
        Infographic template{' '}
        <span aria-hidden className="text-red-700">
          *
        </span>
      </legend>
      <p className="-mt-1 mb-2 text-sm text-ink-muted">
        Required. Each template brings its own layout, instructions and accessories.
      </p>
      {status === 'pending' ? (
        <p className="text-sm text-ink-muted">Loading templates…</p>
      ) : status === 'error' ? (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          The templates could not be loaded.
        </p>
      ) : templates.length === 0 ? (
        <p className="text-sm text-ink-muted">
          No templates. Add one to the API&apos;s templates folder.
        </p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {templates.map((template) => (
            <label
              key={template.name}
              className="flex cursor-pointer gap-3 rounded-xl border border-field-border p-3 has-checked:border-gold-dark has-checked:bg-gold-soft has-focus-visible:outline-2 has-focus-visible:outline-gold-dark"
            >
              <input
                type="radio"
                required
                name="template"
                value={template.name}
                checked={value === template.name}
                onChange={() => onChange(template.name)}
                className="sr-only"
              />
              <img
                src={template.image}
                alt=""
                className="size-16 shrink-0 rounded-lg bg-surface-muted object-cover"
              />
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{template.name}</span>
                {template.summary && (
                  <span className="line-clamp-3 block text-sm text-ink-muted">
                    {template.summary}
                  </span>
                )}
              </span>
            </label>
          ))}
        </div>
      )}
    </fieldset>
  )
}
