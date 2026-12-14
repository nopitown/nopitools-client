import { definePrimitive } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/react/primitive'

type CopyStatus = 'idle' | 'copied' | 'failed'

const copyText = definePrimitive({
  name: 'copy-text',
  options: { text: 'string' },
  state: (_options: { text: string }): { status: CopyStatus } => ({ status: 'idle' }),
  api: (context) => {
    let resetTimer: ReturnType<typeof setTimeout> | undefined
    let latestAttempt = 0
    let currentText = context.options().text

    function cancelCopyFeedback() {
      latestAttempt += 1
      clearTimeout(resetTimer)
    }

    context.onOptions(({ text }) => {
      if (text === currentText) return

      currentText = text
      cancelCopyFeedback()
      context.store.set({ status: 'idle' })
    })

    context.onDestroy(cancelCopyFeedback)

    return {
      async copy() {
        const attempt = ++latestAttempt
        try {
          await navigator.clipboard.writeText(context.options().text)
        } catch (error) {
          if (attempt === latestAttempt) {
            clearTimeout(resetTimer)
            context.store.set({ status: 'failed' })
          }
          throw error
        }

        if (attempt !== latestAttempt) return

        clearTimeout(resetTimer)
        context.store.set({ status: 'copied' })
        resetTimer = setTimeout(() => context.store.set({ status: 'idle' }), 2000)
      },
    }
  },
  slots: (slot) => ({
    root: slot({}),
    controls: slot({}),
    content: slot({}),
    trigger: slot({
      attrs: () => ({ type: 'button' }),
      press: ({ api }) => {
        void api.copy().catch(() => undefined)
      },
    }),
    status: slot<{}, { status: CopyStatus }>({
      attrs: () => ({ role: 'status' }),
      state: ({ status }) => ({ status }),
    }),
  }),
  agent: { actions: ['copy'] },
})

const {
  Root: CopyTextRoot,
  Controls: CopyTextControls,
  Content: CopyTextContent,
  Trigger: CopyTextButton,
  Status: CopyTextStatus,
} = createParts(copyText, {
  root: 'div',
  controls: 'div',
  content: 'p',
  trigger: 'button',
  status: 'span',
})

const copyMessages = {
  idle: '',
  copied: 'Copied',
  failed: 'Select the post text and copy it manually.',
}

export function CopyableText({ text, label }: { text: string; label: string }) {
  return (
    <CopyTextRoot text={text} role="group" aria-label={label} className="space-y-3">
      <CopyTextControls className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1">
        <CopyTextStatus className="text-sm text-ink-muted empty:sr-only">
          {({ status }) => copyMessages[status]}
        </CopyTextStatus>
        <CopyTextButton className="cursor-pointer rounded-md bg-surface-muted px-2.5 py-1 text-sm font-medium text-ink hover:bg-line">
          Copy
        </CopyTextButton>
      </CopyTextControls>
      <CopyTextContent className="wrap-anywhere whitespace-pre-wrap">
        {text}
      </CopyTextContent>
    </CopyTextRoot>
  )
}
