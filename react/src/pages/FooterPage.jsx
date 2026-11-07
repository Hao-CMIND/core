/**
 * 頁尾組件文檔與實體驗證頁面 (FooterPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { Footer } from '@/coreui/components/Footer.jsx'
import { Link } from '@/coreui/components/Link.jsx'

const c = [
  'Footer',
  'Link',
  'https://coreui.io',
  'CoreUI',
  ' 2026 creativeLabs.',
  'Powered by',
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
]

const sc = [c[6]([c[0], c[1]])]

const ex = [
  [
    `${sc[0]}\n\nexport const Example = () => (\n  <${c[0]}>\n    <div>\n      <${c[1]} href="${c[2]}">${c[3]}</${c[1]}>\n      <span>&copy;${c[4]}</span>\n    </div>\n    <div>\n      <span>${c[5]}</span>\n      <${c[1]} href="${c[2]}">${c[3]}</${c[1]}>\n    </div>\n  </${c[0]}>\n)`,
    `${sc[0]}\n\nexport const Example = () => pug\`\n  ${c[0]}\n    div\n      ${c[1]}(href="${c[2]}") ${c[3]}\n      span ©${c[4]}\n    div\n      span ${c[5]}\n      ${c[1]}(href="${c[2]}") ${c[3]}\n\``,
  ],
]

const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂 CSS 類別名稱。',
      },
      {
        name: 'position',
        type: "'fixed' | 'sticky'",
        desc: '定位方式：fixed 加上 .footer-fixed 固定於頁面底部，sticky 加上 .footer-sticky。',
      },
    ],
  },
]

export function FooterPage() {
  return (
    <>
      <h2 id="examples">Examples</h2>
      <TestDocCard htm={ex[0][0]} pug={ex[0][1]}>
        <Footer>
          <div>
            <Link href={c[2]}>{c[3]}</Link>
            <span>&copy;{c[4]}</span>
          </div>
          <div>
            <span>{c[5]} </span>
            <Link href={c[2]}>{c[3]}</Link>
          </div>
        </Footer>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default FooterPage
