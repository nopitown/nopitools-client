import {
  createdAt,
  fileUrl,
  forwardGeneration,
  forwardRunList,
  type ApiRun,
} from '@/features/generation/output.server'

export function generateIcons(request: Request) {
  return forwardGeneration(request, 'icon-me', parseIconResult)
}

export function listIconRuns(request: Request) {
  return forwardRunList(request, 'icon-me', (runs) => runs.flatMap(parseIconRun))
}

function parseIconResult(result: unknown) {
  if (
    result &&
    typeof result === 'object' &&
    'files' in result &&
    Array.isArray(result.files)
  ) {
    const files = result.files.filter((file) => typeof file === 'string')
    if (files.length > 0) return { files, text: null }
  }
  throw new Error('Unexpected API response.')
}

/** Icon Me run: `{ run_id, created_at, variations, files }`. */
function parseIconRun(run: ApiRun) {
  if (typeof run.run_id !== 'string' || !Array.isArray(run.files)) return []
  const prompts = Array.isArray(run.variations) ? run.variations : []
  const images = run.files.flatMap((file, index) =>
    typeof file === 'string'
      ? [
          {
            url: fileUrl(file),
            prompt: typeof prompts[index] === 'string' ? prompts[index] : '',
          },
        ]
      : [],
  )
  return [{ id: run.run_id, createdAt: createdAt(run), images }]
}
