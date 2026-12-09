import { readFile } from 'node:fs/promises'
import {
  callApi,
  createdAt,
  errorResponse,
  fileUrl,
  forwardGeneration,
  forwardRunList,
  isCrossSite,
  resolveOutputPath,
  type ApiRun,
} from '@/features/generation/output.server'

const notFoundMessage = 'Post not found.'

export function generatePost(request: Request) {
  return forwardGeneration(request, 'post-me', parsePostResult, notFoundMessage)
}

export function listPostRuns(request: Request) {
  return forwardRunList(request, 'post-me', parsePostRuns, notFoundMessage)
}

function parsePostResult(result: unknown) {
  if (
    result &&
    typeof result === 'object' &&
    'infographic_file' in result &&
    'draft' in result
  ) {
    const { infographic_file: file, draft: text } = result
    if (typeof file === 'string' && typeof text === 'string') {
      return { files: [file], text }
    }
  }
  throw new Error('Unexpected API response.')
}

/** Lists the templates, example layouts and accessories Post Me draws from. */
export async function forwardPostAssets(request: Request) {
  if (isCrossSite(request)) return new Response(null, { status: 403 })

  const response = await callApi('post-me/assets', {
    method: 'GET',
    signal: AbortSignal.timeout(15_000),
  })
  if (!response.ok) return errorResponse(response)

  return Response.json(parsePostAssets(await response.json()), {
    // Templates change rarely; a short cache keeps revisits fast.
    headers: { 'Cache-Control': 'private, max-age=60' },
  })
}

/**
 * Post Me run: `{ run_id, created_at, post_id, template, accessories, draft_file, infographic_file }`.
 * Older runs have `reference` instead of `template`, and the oldest only `illustration`.
 */
async function parsePostRuns(runs: ApiRun[]) {
  const parsed = await Promise.all(
    runs.map(async (run) => {
      const { run_id: id, post_id: postId, draft_file, infographic_file } = run
      if (
        typeof id !== 'string' ||
        typeof postId !== 'string' ||
        typeof draft_file !== 'string' ||
        typeof infographic_file !== 'string'
      ) {
        return []
      }
      const text = await resolveOutputPath(draft_file)
        .then((path) => readFile(path, 'utf8'))
        .catch(() => null)
      return [
        {
          id,
          createdAt: createdAt(run),
          postId,
          template:
            typeof run.template === 'string'
              ? run.template
              : typeof run.reference === 'string'
                ? run.reference
                : null,
          accessories: readStrings(run.accessories),
          illustration: run.illustration === true,
          image: fileUrl(infographic_file),
          text,
        },
      ]
    }),
  )
  return parsed.flat()
}

/**
 * `{ instructions, templates: [{ name, summary, requires, instructions, image }],
 *    accessories: [{ name, description, image }] }`.
 */
function parsePostAssets(result: unknown) {
  const body = result && typeof result === 'object' ? (result as ApiRun) : {}
  return {
    instructions: typeof body.instructions === 'string' ? body.instructions : null,
    templates: readItems(body.templates).flatMap((item) => {
      const image = readImage(item.image)
      if (typeof item.name !== 'string' || !image) return []
      return [
        {
          name: item.name,
          summary: typeof item.summary === 'string' ? item.summary : '',
          requires: readStrings(item.requires),
          instructions: typeof item.instructions === 'string' ? item.instructions : '',
          image,
        },
      ]
    }),
    accessories: readItems(body.accessories).flatMap((item) => {
      const image = readImage(item.image)
      if (typeof item.name !== 'string' || !image) return []
      const description = typeof item.description === 'string' ? item.description : ''
      return [{ name: item.name, description, image }]
    }),
  }
}

const readItems = (list: unknown): ApiRun[] =>
  Array.isArray(list)
    ? list.filter((item): item is ApiRun => !!item && typeof item === 'object')
    : []

const readStrings = (list: unknown): string[] =>
  Array.isArray(list) ? list.filter((item) => typeof item === 'string') : []

// Data URLs only: the browser never loads assets from another origin.
const readImage = (image: unknown) =>
  typeof image === 'string' && image.startsWith('data:image/') ? image : null
