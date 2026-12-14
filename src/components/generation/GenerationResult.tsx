import { useState } from 'react'
import { CopyableText } from '@/components/CopyableText'
import { ImageLightbox } from '@/components/ImageLightbox'

export function GenerationResult({
  images,
  imageLabel,
  text,
}: {
  images: string[]
  imageLabel: string
  text: string | null
}) {
  return (
    <section className="mt-8 space-y-5 rounded-2xl border border-line bg-white p-6">
      {text !== null && <CopyableText text={text} label="Generated post text" />}
      <h2 className="font-semibold">{imageLabel}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {images.map((image, index) => (
          <GeneratedImage
            key={index}
            src={image}
            alt={images.length > 1 ? `${imageLabel} ${index + 1}` : imageLabel}
          />
        ))}
      </div>
    </section>
  )
}

function GeneratedImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <p role="alert">The image could not be loaded.</p>
  return (
    <ImageLightbox src={src} alt={alt} className="w-fit">
      <img
        src={src}
        alt=""
        onError={() => setFailed(true)}
        className="max-h-[32rem] max-w-full rounded-lg object-contain"
      />
    </ImageLightbox>
  )
}
