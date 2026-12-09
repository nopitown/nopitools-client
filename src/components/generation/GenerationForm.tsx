import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Input } from '@ui-sdk/react/input'
import { Textarea } from '@ui-sdk/react/textarea'

type Props = {
  label: string
  placeholder: string
  submitLabel: string
  busy: boolean
  multiline?: boolean
  maxLength?: number
  hint?: string
  /** False keeps the form from submitting, for example while an extra field is unset. */
  ready?: boolean
  children?: ReactNode
  onSubmit: (value: string) => void
}

export function GenerationForm({
  label,
  placeholder,
  submitLabel,
  busy,
  multiline,
  maxLength,
  hint,
  ready = true,
  children,
  onSubmit,
}: Props) {
  const id = useId()
  const [value, setValue] = useState('')
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!busy && ready && value.trim()) onSubmit(value.trim())
  }
  const field =
    'w-full rounded-xl border border-field-border bg-canvas p-4 outline-gold-dark'
  return (
    <form
      onSubmit={submit}
      className="grid gap-4 rounded-2xl border border-line bg-white p-5 shadow-sm shadow-ink/5 sm:p-6"
    >
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {multiline ? (
        <Textarea
          id={id}
          className={field}
          placeholder={placeholder}
          value={value}
          onValueChange={setValue}
          required
          rows={4}
        />
      ) : (
        <Input
          id={id}
          className={field}
          placeholder={placeholder}
          value={value}
          onValueChange={setValue}
          required
          maxLength={maxLength}
        />
      )}
      {hint && <p className="-mt-2 text-sm text-ink-muted">{hint}</p>}
      {children}
      <Button
        type="submit"
        disabled={busy || !ready || !value.trim()}
        className="justify-self-start rounded-full bg-gold px-5 py-3 font-semibold text-ink hover:bg-gold-hover disabled:opacity-50"
      >
        {busy ? 'Generating…' : submitLabel}
      </Button>
    </form>
  )
}
