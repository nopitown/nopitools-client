import { GenerationResult } from './GenerationResult'

export function GenerationFeedback({
  error,
  data,
  imageLabel,
}: {
  error: unknown
  data: { images?: unknown; text?: unknown } | undefined
  imageLabel: string
}) {
  return (
    <>
      {error != null && (
        <p role="alert" className="mt-5 rounded-lg bg-red-50 p-4 text-red-800">
          {typeof error === 'object' && 'message' in error
            ? String(error.message)
            : 'Generation failed. Try again.'}
        </p>
      )}
      {data && Array.isArray(data.images) && (
        <GenerationResult
          images={data.images.filter((image) => typeof image === 'string')}
          text={typeof data.text === 'string' ? data.text : null}
          imageLabel={imageLabel}
        />
      )}
    </>
  )
}
