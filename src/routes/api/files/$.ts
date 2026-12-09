import { createFileRoute } from '@tanstack/react-router'
import { serveOutputFile } from '../../../features/generation/output.server'

export const Route = createFileRoute('/api/files/$')({
  server: {
    handlers: {
      GET: ({ request, params }) => serveOutputFile(request, params._splat ?? ''),
    },
  },
})
