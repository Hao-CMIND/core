/**
 * Shiki Code Highlighter Singleton
 */
import { createHighlighter } from 'shiki'

let highlighterPromise = null
const cache = new Map()

export async function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ['github-dark'],
      langs: ['html', 'pug', 'javascript', 'vue']
    })
  }
  return highlighterPromise
}

export async function highlightCode(code, lang = 'html') {
  if (!code || typeof code !== 'string') return ''

  const cacheKey = `${lang}:::${code}`
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey)
  }

  try {
    const highlighter = await getHighlighter()
    const targetLang = ['pug', 'html', 'javascript', 'vue'].includes(lang) ? lang : 'html'
    const html = highlighter.codeToHtml(code, {
      lang: targetLang,
      theme: 'github-dark'
    })
    cache.set(cacheKey, html)
    return html
  } catch (err) {
    console.error('[Shiki Highlight Error]:', err)
    // Fallback escaped pre block
    const escaped = code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
    return `<pre class="shiki github-dark p-3 rounded" style="background-color:#24292e;color:#e1e4e8"><code>${escaped}</code></pre>`
  }
}
