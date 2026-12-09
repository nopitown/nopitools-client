import { useEffect, useId, useState } from 'react'
import { AssetCatalog, type PostAssets as Assets } from './AssetCatalog'
import { useListPostAssetsPostMeAssetsGet } from '../../api/generated/queries/queries'
import { apiBaseUrl } from '../../api/apiBaseUrl'

const storageKey = 'post-me:assets-open'

/**
 * What Post Me builds the infographic from, so users know where the output comes from.
 * A collapsible panel: on the right on wide screens, below the page on narrow ones.
 */
export function PostAssets() {
  const [open, setOpen] = useState(true)
  const panelId = useId()

  // Read after mount so the server and first client render agree.
  useEffect(() => {
    try {
      if (localStorage.getItem(storageKey) === 'false') setOpen(false)
    } catch {
      // Storage blocked: keep the default.
    }
  }, [])

  function toggle() {
    setOpen((value) => {
      try {
        localStorage.setItem(storageKey, String(!value))
      } catch {
        // Storage blocked: the choice lasts until reload.
      }
      return !value
    })
  }

  return (
    <aside
      aria-label="Infographic assets"
      className={`border-t border-line bg-white lg:sticky lg:top-0 lg:flex lg:h-dvh lg:shrink-0 lg:flex-col lg:border-t-0 lg:border-l ${
        open ? 'lg:w-96' : 'lg:w-14'
      }`}
    >
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={panelId}
        title={open ? 'Hide infographic assets' : 'Show infographic assets'}
        className={`flex w-full items-center gap-3 p-5 text-left font-semibold hover:bg-canvas lg:shrink-0 ${
          open ? '' : 'lg:h-full lg:flex-col lg:px-0 lg:py-6'
        }`}
      >
        <span
          aria-hidden
          className={`text-ink-muted transition-transform ${
            open ? 'rotate-90 lg:rotate-0' : 'lg:rotate-180'
          }`}
        >
          ›
        </span>
        <span className={open ? '' : 'lg:[writing-mode:vertical-rl]'}>
          Infographic assets
        </span>
      </button>
      {open && (
        <div id={panelId} className="px-5 pb-8 lg:min-h-0 lg:flex-1 lg:overflow-y-auto">
          <AssetsContent />
        </div>
      )}
    </aside>
  )
}

/** The assets query, shared by the side panel and the template picker. */
export function usePostAssets(enabled = true) {
  const query = useListPostAssetsPostMeAssetsGet({ baseUrl: apiBaseUrl() }, undefined, {
    enabled: enabled && typeof window !== 'undefined',
    // Templates rarely change while the page is open.
    staleTime: 5 * 60_000,
  })
  return { ...query, data: query.data as Assets | undefined }
}

function AssetsContent() {
  const assets = usePostAssets()
  const data = assets.data

  return (
    <>
      <p className="mb-5 text-sm text-ink-muted">
        The instructions, templates and accessories Post Me uses to create each
        infographic.
      </p>
      {assets.isPending ? (
        <p className="text-sm text-ink-muted">Loading assets…</p>
      ) : assets.isError || !data ? (
        <p role="alert" className="rounded-lg bg-red-50 p-4 text-sm text-red-800">
          The assets could not be loaded.
        </p>
      ) : (
        <AssetCatalog {...data} />
      )}
    </>
  )
}
