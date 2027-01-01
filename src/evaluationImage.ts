import { isCaptured, type EvaluationContent } from './evaluationPdf'

/** In CSS pixels, like the sections on a phone. */
const CONTENT_WIDTH = 382
const MARGIN = 24
/** Small enough for the longest month in the title. */
const TITLE_SIZE = '1.75rem'
/** Small enough for the longest heading with "My" and a year. */
const HEADING_SIZE = '19px'
const GAP = 20
/** Sharp on phones, which have up to three pixels per CSS pixel. */
const MAX_PIXEL_RATIO = 3
/** iPhones cannot create larger images. */
const MAX_PIXELS = 16_000_000

/** Browsers can skip files that are downloaded at the same moment. */
const DOWNLOAD_PAUSE = 400

export function downloadFile(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.click()
  // Some browsers only start reading the file after a while
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
}

/** Creates one PNG per group, with pictures of its blocks as they look on screen. */
async function createImages(header: HTMLElement, groups: HTMLElement[][], background: string) {
  // Only loaded when needed, since most visits do not create an image
  const { getFontEmbedCSS, toCanvas } = await import('html-to-image')
  const fontEmbedCSS = await getFontEmbedCSS(header)

  const createImage = async (blocks: HTMLElement[]) => {
    const parts = blocks.map((block) => {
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
    return blob
  }

  const headerWidth = header.style.width
  // The header is made for the wider pages of the PDF
  header.style.width = `${CONTENT_WIDTH}px`
  header.style.setProperty('--title-size', TITLE_SIZE)
  try {
    const images: Blob[] = []
    for (const blocks of groups) images.push(await createImage(blocks))
    return images
  } finally {
    header.style.width = headerWidth
    header.style.removeProperty('--title-size')
  }
}

/** Everything as one tall image. */
export async function createImageFile({ header, blocks, background, title }: EvaluationContent) {
  const [image] = await createImages(header, [[header, ...blocks]], background)
  return new File([image], `${title}.png`, { type: 'image/png' })
}

export async function downloadImage(content: EvaluationContent) {
  const file = await createImageFile(content)
  downloadFile(file, file.name)
}

/** Downloads one image per heading. Blocks without one belong to the main heading. */
export async function downloadImages({
  header,
  blocks,
  background,
  title,
  owner,
  period,
}: EvaluationContent) {
  const sections = blocks.filter((block) => block.querySelector('h2'))
  const overview = blocks.filter((block) => !sections.includes(block))
  const names = ['Overview', ...sections.map((section) => section.querySelector('h2')!.textContent)]

  // Copies next to the header, which is not visible, so the headings on the page stay the same
  const copies = sections.map((section) => {
    const copy = section.cloneNode(true) as HTMLElement
    copy.style.width = `${section.offsetWidth}px`
    const heading = copy.querySelector('h2')!
    // The month and year stay on the same line
    heading.append(period && ` ${period.replace(' ', '\u00a0')}`)
    heading.prepend(`${owner} `)
    Object.assign(heading.style, {
      marginBottom: '0',
      fontSize: HEADING_SIZE,
      textWrap: 'balance',
    })

    const note = header.querySelector('[data-download-note]')!.cloneNode(true) as HTMLElement
    Object.assign(note.style, { marginBottom: '8px', textAlign: 'left' })
    heading.after(note)
    return copy
  })
  header.after(...copies)
  let images: Blob[]
  try {
    images = await createImages(
      header,
      [[header, ...overview], ...copies.map((copy) => [copy])],
      background,
    )
  } finally {
    copies.forEach((copy) => copy.remove())
  }

  for (const [index, image] of images.entries()) {
    if (index > 0) await new Promise((resolve) => setTimeout(resolve, DOWNLOAD_PAUSE))
    downloadFile(image, `${title} - ${names[index]}.png`)
  }
}
