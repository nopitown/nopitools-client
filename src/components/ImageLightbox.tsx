import type { ReactNode } from 'react'
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from '@ui-sdk/react/dialog'

type Props = {
  src: string
  alt: string
  /** What the user clicks to open the image, usually a thumbnail. */
  children: ReactNode
  className?: string
}

/** Opens an image full screen. Closes with Escape, the close button or a click anywhere. */
export function ImageLightbox({ src, alt, children, className = '' }: Props) {
  return (
    <Dialog>
      <DialogTrigger
        aria-label={`View ${alt} full screen`}
        className={`block h-auto w-full cursor-zoom-in ${className}`}
      >
        {children}
      </DialogTrigger>
      <DialogBackdrop className="fixed inset-0 bg-ink/90" />
      <DialogContent className="fixed inset-0 m-0 flex h-dvh max-h-none w-dvw max-w-none flex-col items-center justify-center gap-4 border-0 bg-transparent p-4 outline-none backdrop:bg-ink/90 sm:p-10">
        {/* Covers the whole screen so a click anywhere closes the image. */}
        <DialogClose
          aria-label="Close"
          tabIndex={-1}
          className="absolute inset-0 cursor-zoom-out"
        />
        {/* The caption names the dialog, so the image itself needs no alt text. */}
        <img
          src={src}
          alt=""
          className="pointer-events-none relative min-h-0 w-full flex-1 object-contain"
        />
        <DialogTitle className="pointer-events-none relative max-w-2xl text-center font-sans text-sm font-normal text-line">
          {alt}
        </DialogTitle>
        <DialogClose
          aria-label="Close"
          className="absolute top-4 right-4 flex size-10 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
        >
          <span aria-hidden>×</span>
        </DialogClose>
      </DialogContent>
    </Dialog>
  )
}
