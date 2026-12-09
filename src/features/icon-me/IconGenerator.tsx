import { useQueryClient } from '@tanstack/react-query'
import { apiBaseUrl } from '../../api/apiBaseUrl'
import { useListIconRunsIconMeGetKey } from '../../api/generated/queries/common'
import {
  useIconMeIconMePost,
  useListIconRunsIconMeGet,
} from '../../api/generated/queries/queries'
import { GenerationForm } from '../../components/generation/GenerationForm'
import { IconGallery, type IconRun } from './IconGallery'
import { GenerationFeedback } from '../../components/generation/GenerationFeedback'
import { GenerationHistory } from '../../components/generation/GenerationHistory'

export function IconGenerator() {
  const queryClient = useQueryClient()
  const baseUrl = apiBaseUrl()
  const mutation = useIconMeIconMePost(undefined, {
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: [useListIconRunsIconMeGetKey] }),
  })
  const runs = useListIconRunsIconMeGet<{ runs?: IconRun[] }>(
    { baseUrl, query: { limit: 50 } },
    undefined,
    { enabled: typeof window !== 'undefined' },
  )

  function submit(value: string) {
    const variations = value
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
    mutation.mutate({ baseUrl, body: { variations } })
  }

  return (
    <div className="lg:flex lg:items-start">
      <div className="mx-auto w-full max-w-4xl min-w-0 flex-1 px-5 py-10 md:p-16">
        <h1 className="mb-8 text-4xl leading-tight font-semibold tracking-tight md:text-5xl">
          Icon Me
        </h1>
        <GenerationForm
          label="Describe your icons"
          placeholder={'A sun with eight golden rays\nA paper plane'}
          hint="One icon per line."
          submitLabel="Generate icons"
          multiline
          ready
          busy={mutation.isPending}
          onSubmit={submit}
        />
        <GenerationFeedback
          error={mutation.error}
          data={mutation.data?.data}
          imageLabel="Generated icons"
        />
        <GenerationHistory noun="icons" pending={runs.isPending} failed={runs.isError}>
          <IconGallery runs={runs.data?.runs ?? []} />
        </GenerationHistory>
      </div>
    </div>
  )
}
