import { createFileRoute } from '@tanstack/react-router'
import { generateIcons, listIconRuns } from '../../features/icon-me/icon-me.server'
import { generatePost, listPostRuns } from '../../features/post-me/post-me.server'

const handlers = {
  'icon-me': { GET: listIconRuns, POST: generateIcons },
  'post-me': { GET: listPostRuns, POST: generatePost },
}

function handle(request: Request, tool: string, method: 'GET' | 'POST') {
  if (tool !== 'icon-me' && tool !== 'post-me') {
    return new Response(null, { status: 404 })
  }
  return handlers[tool][method](request)
}

export const Route = createFileRoute('/api/$tool')({
  server: {
    handlers: {
      GET: ({ request, params }) => handle(request, params.tool, 'GET'),
      POST: ({ request, params }) => handle(request, params.tool, 'POST'),
    },
  },
})
