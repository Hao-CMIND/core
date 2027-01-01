/**
 * Shiki 代碼語法高亮單例工具
 * 支援 'github-dark' 主題以及 'html', 'pug', 'javascript', 'jsx' 語言
 */
import { createHighlighter } from 'shiki'

let highlighterPromise = null
const cache = new Map()

/**
 * 取得或初始化 Shiki Highlighter 單例
 * @returns {Promise<import('shiki').Highlighter>}
 */
export async function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ['github-dark'],
      langs: ['html', 'pug', 'javascript', 'jsx']
    })
  }
  return highlighterPromise
}

/**
 * 進行代碼語法高亮處理並提供快取機制
 * @param {string} code 欲高亮的代碼字串
 * @param {string} [lang='html'] 語言模式 ('html' | 'pug' | 'javascript' | 'jsx')
 * @returns {Promise<string>} 高亮後的 HTML 字串
 */
export async function highlightCode(code, lang = 'html') {
  if (!code || typeof code !== 'string') return ''

  const cacheKey = `${lang}:::${code}`
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey)
  }

  try {
    const highlighter = await getHighlighter()
    const targetLang = ['pug', 'html', 'javascript', 'jsx'].includes(lang) ? lang : 'html'
    const html = highlighter.codeToHtml(code, {
      lang: targetLang,
      theme: 'github-dark'
    })
    cache.set(cacheKey, html)
    return html
  } catch (err) {
    console.error('[Shiki Highlight Error]:', err)
    // 發生錯誤時降級為轉義後的 pre 區塊
    const escaped = code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
    return `<pre class="shiki github-dark p-3 rounded" style="background-color:#24292e;color:#e1e4e8"><code>${escaped}</code></pre>`
  }
}
