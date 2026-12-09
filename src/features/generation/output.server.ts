import { readFile, realpath } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'

const imageTypes: Record<string, string | undefined> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
}

/** Browser path that serves a file the API wrote under `API_DATA_DIR`. */
export const fileUrl = (file: string) => `/api/files/${file}`

export async function forwardGeneration(
  request: Request,
  path: string,
  parseResult: (body: unknown) => { files: string[]; text: string | null },
  notFoundMessage?: string,
) {
  if (request.headers.get('origin') !== new URL(request.url).origin) {
    return new Response(null, { status: 403 })
  }

  const response = await callApi(path, {
    method: 'POST',
    headers: { 'Content-Type': request.headers.get('content-type') ?? '' },
    body: await request.arrayBuffer(),
    signal: AbortSignal.timeout(120_000),
  })
  if (!response.ok) return errorResponse(response, notFoundMessage)

  const { files, text } = parseResult(await response.json())
  return Response.json({ images: files.map(fileUrl), text })
}

export async function forwardRunList(
  request: Request,
  path: string,
  parseRuns: (runs: ApiRun[]) => unknown[] | Promise<unknown[]>,
  notFoundMessage?: string,
) {
  if (isCrossSite(request)) return new Response(null, { status: 403 })

  const limit = new URL(request.url).searchParams.get('limit')
  const response = await callApi(
    path + (limit ? `?limit=${encodeURIComponent(limit)}` : ''),
    {
      method: 'GET',
      signal: AbortSignal.timeout(15_000),
    },
  )
  if (!response.ok) return errorResponse(response, notFoundMessage)

  const runs = readRunList(await response.json())
  return Response.json({
    runs: await parseRuns(runs),
  })
}

export async function serveOutputFile(request: Request, file: string) {
  if (isCrossSite(request)) return new Response(null, { status: 403 })

  try {
    const path = await resolveOutputPath(file)
    const mimeType = imageTypes[extname(path).toLowerCase()]
    if (!mimeType) return new Response(null, { status: 404 })
    return new Response(await readFile(path), {
      headers: {
        'Content-Type': mimeType,
        // Each run writes to a new folder, so a path never changes content.
        'Cache-Control': 'private, max-age=31536000, immutable',
      },
    })
  } catch {
    return new Response(null, { status: 404 })
  }
}

/** Absolute path of an API output file. Throws for anything outside `output/`. */
export async function resolveOutputPath(file: string) {
  const { API_DATA_DIR } = readConfig()
  const outputDirectory = await realpath(resolve(API_DATA_DIR, 'output'))
  const path = await realpath(resolve(API_DATA_DIR, file))
  if (!path.startsWith(outputDirectory + sep)) throw new Error('Outside output.')
  return path
}

export function isCrossSite(request: Request) {
  return request.headers.get('sec-fetch-site') === 'cross-site'
}

function readConfig() {
  const { LOCAL_API_URL, API_SECRET, API_DATA_DIR } = process.env
  if (!LOCAL_API_URL || !API_SECRET || !API_DATA_DIR) {
    throw new Error('Configure LOCAL_API_URL, API_SECRET and API_DATA_DIR in .env.')
  }
  return { LOCAL_API_URL, API_SECRET, API_DATA_DIR }
}

export function callApi(path: string, init: RequestInit) {
  const { LOCAL_API_URL, API_SECRET } = readConfig()
  const endpoint = new URL(path, LOCAL_API_URL.replace(/\/?$/, '/'))
  return fetch(endpoint, {
    ...init,
    headers: { ...init.headers, 'X-Client-Secret': API_SECRET },
    redirect: 'error',
  })
}

export async function errorResponse(response: Response, notFoundMessage?: string) {
  const { status } = response
  const detail = await readErrorDetail(response)
  const message =
    status === 404 && notFoundMessage
      ? notFoundMessage
      : (detail ?? `API returned ${status}`)
  return Response.json({ message }, { status })
}

// FastAPI puts a readable reason in `detail` for 422, 429, 502 and similar errors.
async function readErrorDetail(response: Response) {
  try {
    const body: unknown = await response.json()
    if (body && typeof body === 'object' && 'detail' in body) {
      if (typeof body.detail === 'string') return body.detail
    }
  } catch {
    // Not JSON: fall back to the status code.
  }
  return null
}

export type ApiRun = Record<string, unknown>

function readRunList(result: unknown): ApiRun[] {
  return result &&
    typeof result === 'object' &&
    'runs' in result &&
    Array.isArray(result.runs)
    ? result.runs.filter((run): run is ApiRun => !!run && typeof run === 'object')
    : []
}

export const createdAt = (run: ApiRun) =>
  typeof run.created_at === 'string' ? run.created_at : null
