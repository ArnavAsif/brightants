import sanitizeHtml from 'sanitize-html'

export function sanitizeBlogHtml(dirty: string): string {
  return sanitizeHtml(dirty, {
    allowedTags: [
      'h1',
      'h2',
      'h3',
      'h4',
      'h5',
      'h6',
      'p',
      'br',
      'hr',
      'strong',
      'b',
      'em',
      'i',
      'u',
      's',
      'del',
      'ul',
      'ol',
      'li',
      'blockquote',
      'pre',
      'code',
      'a',
      'img',
      'figure',
      'figcaption',
      'span',
      'div',
      'table',
      'thead',
      'tbody',
      'tr',
      'th',
      'td',
    ],
    allowedAttributes: {
      a: ['href', 'name', 'target', 'rel'],
      img: ['src', 'alt', 'title', 'width', 'height'],
      code: ['class'],
      pre: ['class'],
      span: ['class'],
    },
    allowedSchemes: ['http', 'https', 'mailto'],
    allowedSchemesByTag: {
      img: ['http', 'https'],
      a: ['http', 'https', 'mailto'],
    },
    allowProtocolRelative: false,
    transformTags: {
      a: (tagName, attribs) => {
        const next: Record<string, string> = { ...attribs }
        if (next.target === '_blank') {
          next.rel = 'noopener noreferrer'
        }
        return { tagName, attribs: next }
      },
    },
  })
}

export interface BlogTocItem {
  id: string
  text: string
  level: 2 | 3
}

function decodeBasicEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&rsquo;/g, '’')
    .replace(/&lsquo;/g, '‘')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

export function prepareBlogContentWithToc(dirty: string): {
  html: string
  headings: BlogTocItem[]
} {
  const clean = sanitizeBlogHtml(dirty)
  const headings: BlogTocItem[] = []
  const seen = new Map<string, number>()

  const html = clean.replace(
    /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (fullMatch, levelStr: string, attrs: string, innerHtml: string) => {
      const plainText = decodeBasicEntities(
        innerHtml.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
      )
      if (!plainText) return fullMatch

      const baseSlug = slugifyHeading(plainText) || `section-${headings.length + 1}`
      const count = seen.get(baseSlug) ?? 0
      seen.set(baseSlug, count + 1)
      const id = count === 0 ? baseSlug : `${baseSlug}-${count + 1}`

      const level = levelStr === '3' ? 3 : 2
      headings.push({ id, text: plainText, level })

      const strippedAttrs = attrs.replace(/\s+id=(?:"[^"]*"|'[^']*')/gi, '')
      return `<h${levelStr}${strippedAttrs} id="${id}">${innerHtml}</h${levelStr}>`
    }
  )

  return { html, headings }
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}
