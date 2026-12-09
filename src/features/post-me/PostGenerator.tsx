import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { apiBaseUrl } from '../../api/apiBaseUrl'
import { useListPostRunsPostMeGetKey } from '../../api/generated/queries/common'
import {
  usePostMePostMePost,
  useListPostRunsPostMeGet,
} from '../../api/generated/queries/queries'
import { GenerationForm } from '../../components/generation/GenerationForm'
import { PostGallery, type PostRun } from './PostGallery'
import { TemplatePicker } from './TemplatePicker'
import { PostAssets, usePostAssets } from './PostAssets'
import { GenerationFeedback } from '../../components/generation/GenerationFeedback'
import { GenerationHistory } from '../../components/generation/GenerationHistory'

export function PostGenerator() {
  const queryClient = useQueryClient()
  const baseUrl = apiBaseUrl()
  const mutation = usePostMePostMePost(undefined, {
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: [useListPostRunsPostMeGetKey] }),
  })
  const runs = useListPostRunsPostMeGet<{ runs?: PostRun[] }>(
    { baseUrl, query: { limit: 50 } },
    undefined,
    { enabled: typeof window !== 'undefined' },
  )

  const assets = usePostAssets()
  const templates = assets.data?.templates ?? []
  const [chosenTemplate, setTemplate] = useState<string | null>(null)
  const template = templates.some((item) => item.name === chosenTemplate)
    ? chosenTemplate
    : null

  function submit(value: string) {
    if (!template) return
    mutation.mutate({ baseUrl, body: { post_id: value, template } })
  }

  return (
    <div className="lg:flex lg:items-start">
      <div className="mx-auto w-full max-w-4xl min-w-0 flex-1 px-5 py-10 md:p-16">
        <h1 className="mb-8 text-4xl leading-tight font-semibold tracking-tight md:text-5xl">
          Post Me
        </h1>
        <GenerationForm
          label="Directus post ID"
          placeholder="Post ID"
          submitLabel="Generate post"
          maxLength={100}
          ready={template !== null}
          busy={mutation.isPending}
          onSubmit={submit}
        >
          <TemplatePicker
            templates={templates}
            value={template}
            onChange={setTemplate}
            status={assets.status}
          />
        </GenerationForm>
        <GenerationFeedback
          error={mutation.error}
          data={mutation.data?.data}
          imageLabel="Post image"
        />
        <GenerationHistory noun="posts" pending={runs.isPending} failed={runs.isError}>
          <PostGallery runs={runs.data?.runs ?? []} />
        </GenerationHistory>
      </div>
      <PostAssets />
    </div>
  )
}
