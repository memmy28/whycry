import { isCaptured, type EvaluationContent } from './evaluationPdf'

/** In CSS pixels, like the sections on a phone. */
const CONTENT_WIDTH = 382
const MARGIN = 24
const GAP = 20
/** Sharp on phones, which have up to three pixels per CSS pixel. */
const MAX_PIXEL_RATIO = 3
/** iPhones cannot create larger images. */
const MAX_PIXELS = 16_000_000

function download(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.click()
  // Some browsers only start reading the file after a while
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
}

/** Takes a picture of each block as it looks on screen and downloads them as one tall PNG. */
export async function downloadImage({ header, blocks, background, fileName }: EvaluationContent) {
  // Only loaded when needed, since most visits do not create an image
  const { getFontEmbedCSS, toCanvas } = await import('html-to-image')
  const fontEmbedCSS = await getFontEmbedCSS(header)

  const headerWidth = header.style.width
  // The header is made for the wider pages of the PDF
  header.style.width = `${CONTENT_WIDTH}px`
  try {
    const parts = [header, ...blocks].map((block) => {
      const scale = CONTENT_WIDTH / block.offsetWidth
      return { block, scale, height: block.offsetHeight * scale }
    })
    const width = CONTENT_WIDTH + 2 * MARGIN
    const height =
      2 * MARGIN + parts.reduce((sum, part) => sum + part.height, 0) + GAP * (parts.length - 1)
    const pixelRatio = Math.min(MAX_PIXEL_RATIO, Math.sqrt(MAX_PIXELS / (width * height)))

    const image = document.createElement('canvas')
    image.width = Math.floor(width * pixelRatio)
    image.height = Math.floor(height * pixelRatio)
    const context = image.getContext('2d')!
    context.fillStyle = background
    context.fillRect(0, 0, image.width, image.height)
    context.scale(pixelRatio, pixelRatio)

    let y = MARGIN
    for (const part of parts) {
      const canvas = await toCanvas(part.block, {
        backgroundColor: background,
        fontEmbedCSS,
        pixelRatio: pixelRatio * part.scale,
        // The gaps are added here instead
        style: { margin: '0' },
        filter: isCaptured,
      })
      context.drawImage(canvas, MARGIN, y, CONTENT_WIDTH, part.height)
      y += part.height + GAP
    }

    const blob = await new Promise<Blob | null>((resolve) => image.toBlob(resolve, 'image/png'))
    if (!blob) throw new Error('The image is empty')
    download(blob, fileName)
  } finally {
    header.style.width = headerWidth
  }
}
