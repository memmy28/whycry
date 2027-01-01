/** Elements with this attribute are left out of the PDF and the image. */
export const PDF_HIDDEN = { 'data-pdf-hidden': true }

export const isCaptured = (node: Node) =>
  !(node instanceof Element && node.hasAttribute('data-pdf-hidden'))

/** A4, in points. */
const PAGE_WIDTH = 595.28
const PAGE_HEIGHT = 841.89
/** Narrow enough for two or three sections to fit on a page. */
const CONTENT_WIDTH = 310
const MARGIN_Y = 36
/** The header may be wider than the content, up to the same margin at the sides. */
const HEADER_WIDTH = PAGE_WIDTH - 2 * MARGIN_Y
const GAP = 16
/** Sharp enough for printing. */
const PIXEL_RATIO = 4

const toJpeg = (canvas: HTMLCanvasElement) => canvas.toDataURL('image/jpeg', 0.95)

/** As a JPEG like the blocks, because that changes colors slightly and the edges would show. */
function createBackground(color: string) {
  const canvas = document.createElement('canvas')
  canvas.width = 16
  canvas.height = 16
  const context = canvas.getContext('2d')!
  context.fillStyle = color
  context.fillRect(0, 0, canvas.width, canvas.height)
  return toJpeg(canvas)
}

export interface EvaluationContent {
  /** Placed at the top. */
  header: HTMLElement
  /** Placed below it and each other. In the PDF, none of them is split across pages. */
  blocks: HTMLElement[]
  /** Hex color. */
  background: string
  /** The name of the file, without its ending. */
  title: string
  /** Precedes the headings of separate images, e.g. "Alema's" or "My". */
  owner: string
  /** Follows the headings of separate images, e.g. "2027" or "(Dec 2027)". Can be empty. */
  period: string
}

/** Takes a picture of each block as it looks on screen and downloads them as a PDF. */
export async function downloadPdf({ header, blocks, background, title }: EvaluationContent) {
  // Only loaded when needed, since most visits do not create a PDF
  const [{ getFontEmbedCSS, toCanvas }, { jsPDF }] = await Promise.all([
    import('html-to-image'),
    import('jspdf'),
  ])

  const pdf = new jsPDF({ unit: 'pt', format: 'a4' })
  const pageImage = createBackground(background)
  const paintPage = () => pdf.addImage(pageImage, 'JPEG', 0, 0, PAGE_WIDTH, PAGE_HEIGHT)
  paintPage()

  const fontEmbedCSS = await getFontEmbedCSS(header)
  let y = MARGIN_Y
  for (const block of [header, ...blocks]) {
    const canvas = await toCanvas(block, {
      backgroundColor: background,
      fontEmbedCSS,
      pixelRatio: PIXEL_RATIO,
      // The gaps are added here instead
      style: { margin: '0' },
      filter: isCaptured,
    })

    // A block that is higher than a page gets smaller
    const maxHeight = PAGE_HEIGHT - 2 * MARGIN_Y
    const maxWidth = block === header ? HEADER_WIDTH : CONTENT_WIDTH
    const scale = Math.min(maxWidth / canvas.width, maxHeight / canvas.height)
    const width = canvas.width * scale
    const height = canvas.height * scale

    if (y > MARGIN_Y && y + height > PAGE_HEIGHT - MARGIN_Y) {
      pdf.addPage()
      paintPage()
      y = MARGIN_Y
    }
    pdf.addImage(toJpeg(canvas), 'JPEG', (PAGE_WIDTH - width) / 2, y, width, height)
    y += height + GAP
  }

  pdf.save(`${title}.pdf`)
}
