import { useState } from 'react'
import { Button } from '@ui-sdk/react/button'

export function CopyableText({ title, text }: { title: string; text: string }) {
  const [copyStatus, setCopyStatus] = useState('')

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setCopyStatus('Copied')
    } catch {
      setCopyStatus('Select the post text and copy it manually.')
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-semibold">{title}</h3>
        <Button
          onClick={copy}
          className="rounded-lg border border-field-border px-3 py-2 text-sm"
        >
          Copy text
        </Button>
      </div>
      <p role="status" className="text-sm empty:hidden">
        {copyStatus}
      </p>
      <p className="wrap-anywhere whitespace-pre-wrap">{text}</p>
    </div>
  )
}
