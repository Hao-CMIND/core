/**
 * 圖片組件文檔與實體驗證頁面 (ImagePage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import vueImg from '../assets/vue.jpg'
import { CImage } from '@/coreui/components/CImage.jsx'

const alignGroups = [
  { cls: 'clearfix', aligns: ['start', 'end'] },
  { cls: 'clearfix', aligns: ['center'] },
  { cls: 'text-center', aligns: [''] },
]

const c = [
  'CImage',
  '/assets/img/vue.jpg',
  'rounded',
  'src="/assets/img/vue400.jpg" width={200} height={200}',
  (attr) => `<${c[0]} ${attr} ${c[3]} />`,
  (attr) => `${c[0]}(${attr}, src="/assets/img/vue400.jpg", width=200, height=200)`,
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script, isFragment = false) =>
    isFragment
      ? `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``,
]

const sc = [c[6]([c[0]])]
const s = Array(6).fill('')

alignGroups.forEach(({ cls, aligns }, idx) => {
  let h = ''
  let p = ''
  for (const al of aligns) {
    const attr = `${al ? `align="${al}" ` : ''}${c[2]}`
    const pugAttr = `${al ? `align="${al}", ` : ''}${c[2]}`
    h += `\n    ${c[4](attr)}`
    p += `\n    ${c[5](pugAttr)}`
  }
  s[idx * 2] = `  <div className="${cls}">${h}\n  </div>`
  s[idx * 2 + 1] = `  div.${cls}${p}`
})

const ex = [
  [`  <${c[0]} fluid src="${c[1]}" />`, `  ${c[0]}(fluid, src="${c[1]}")`, 0],
  [`  ${c[4](`${c[2]} thumbnail`)}`, `  ${c[5](`${c[2]}, thumbnail`)}`, 0],
  [s[0], s[1], 0],
  [s[2], s[3], 0],
  [s[4], s[5], 0],
].map(([h, p, i]) => [c[7](h, sc[i]), c[8](p, sc[i])])

const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'align',
        type: "'start' | 'center' | 'end'",
        desc: '圖片對齊：start、end 套用 float-start／float-end，center 套用 d-block mx-auto。',
      },
      {
        name: 'fluid',
        type: 'boolean',
        default: 'false',
        desc: '套用 img-fluid，圖片寬度自動縮放不超出父層。',
      },
      {
        name: c[2],
        type: 'boolean',
        default: 'false',
        desc: '套用 rounded，圖片加上圓角。',
      },
      {
        name: 'thumbnail',
        type: 'boolean',
        default: 'false',
        desc: '套用 img-thumbnail，顯示縮圖外框樣式。',
      },
    ],
  },
]

export default function ImagePage() {
  return (
    <>
      <h2 id="responsive-images">Responsive images</h2>
      <TestDocCard code={ex[0][0]} pugCode={ex[0][1]}>
        <CImage fluid src={vueImg} />
      </TestDocCard>

      <h2 id="image-thumbnails">Image thumbnails</h2>
      <TestDocCard code={ex[1][0]} pugCode={ex[1][1]}>
        <CImage rounded thumbnail src={vueImg} width={200} height={200} />
      </TestDocCard>

      <h2 id="aligning-images">Aligning images</h2>
      {alignGroups.map((grp, idx) => (
        <TestDocCard
          key={idx}
          code={ex[idx + 2][0]}
          pugCode={ex[idx + 2][1]}
        >
          <div className={grp.cls}>
            {grp.aligns.map((al) => (
              <CImage
                key={al}
                align={al || undefined}
                rounded
                src={vueImg}
                width={200}
                height={200}
              />
            ))}
          </div>
        </TestDocCard>
      ))}

      <ApiTable items={apiItems} />
    </>
  )
}
