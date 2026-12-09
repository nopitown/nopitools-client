import { createFileRoute } from '@tanstack/react-router'
import { forwardPostAssets } from '../../../features/post-me/post-me.server'

export const Route = createFileRoute('/api/post-me/assets')({
  server: {
    handlers: {
      GET: ({ request }) => forwardPostAssets(request),
    },
  },
})
