/**
 * 格線系統文檔與實體驗證頁面 (GridPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CContainer } from '@/coreui/components/CContainer.jsx'
import { CRow } from '@/coreui/components/CRow.jsx'
import { CCol } from '@/coreui/components/CCol.jsx'

const rowCols = [
  { row: { xs: { cols: 2 } }, jAttr: 'xs={{ cols: 2 }}', pAttr: 'xs={ cols: 2 }' },
  { row: { xs: { cols: 3 } }, jAttr: 'xs={{ cols: 3 }}', pAttr: 'xs={ cols: 3 }' },
  { row: { xs: { cols: 'auto' } }, jAttr: "xs={{ cols: 'auto' }}", pAttr: "xs={ cols: 'auto' }" },
  { row: { xs: { cols: 4 } }, jAttr: 'xs={{ cols: 4 }}', pAttr: 'xs={ cols: 4 }' },
  { row: { xs: { cols: 4 } }, jAttr: 'xs={{ cols: 4 }}', pAttr: 'xs={ cols: 4 }', col3: true },
  {
    row: { xs: { cols: 1 }, sm: { cols: 2 }, md: { cols: 4 } },
    jAttr: 'xs={{ cols: 1 }} sm={{ cols: 2 }} md={{ cols: 4 }}',
    pAttr: 'xs={ cols: 1 }, sm={ cols: 2 }, md={ cols: 4 }'
  }
]

const c = [
  'CContainer',
  'CRow',
  'CCol',
  'docs-example-row',
  'One of three columns',
  '2 of 3 (wider)',
  'Variable width content',
  'row justify-content-md-center',
  'Column',
  '.col-6 .col-md-4',
  '.col-6',
  (i, total) => `${i} of ${total}`,
  (jAttr, inner) => `      <${c[1]}${jAttr}>${inner}\n      </${c[1]}>`,
  (pAttr, inner) => `      ${c[1]}${pAttr}${inner}`,
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script) => `${script}\n\nexport const Example = () => (\n  <div className="${c[3]}">\n    <${c[0]}>\n${body}\n    </${c[0]}>\n  </div>\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n  div.${c[3]}\n    ${c[0]}\n${body}\n\``
]

const sc = [c[14]([c[0], c[1], c[2]]), c[14]([c[0], c[2], c[1]])]
const s = Array(20).fill('')

for (let i = 1; i <= 4; i++) {
  if (i <= 2) {
    s[2] += `\n        <${c[2]}>${c[11](i, 2)}</${c[2]}>`
    s[3] += `\n        ${c[2]} ${c[11](i, 2)}`
    s[6] += `\n${c[12]('', `\n        <${c[2]}>${c[11](1, 3)}</${c[2]}>\n        <${c[2]} xs={6}>${c[5]}</${c[2]}>\n        <${c[2]}>${c[11](3, 3)}</${c[2]}>`)}`
    s[7] += `\n${c[13]('', `\n        ${c[2]} ${c[11](1, 3)}\n        ${c[2]}(xs=6) ${c[5]}\n        ${c[2]} ${c[11](3, 3)}`)}`
    s[14] += `\n        <${c[2]} xs={6}>${c[10]}</${c[2]}>`
    s[15] += `\n        ${c[2]}(xs=6) ${c[10]}`
  }
  if (i <= 3) {
    s[0] += `\n        <${c[2]} sm="auto">${c[4]}</${c[2]}>`
    s[1] += `\n        ${c[2]}(sm="auto") ${c[4]}`
    s[4] += `\n        <${c[2]}>${c[11](i, 3)}</${c[2]}>`
    s[5] += `\n        ${c[2]} ${c[11](i, 3)}`
    s[10] += `\n        <${c[2]} sm>col-sm</${c[2]}>`
    s[11] += `\n        ${c[2]}(sm) col-sm`
    s[12] += `\n        <${c[2]} xs={6} md={4}>${c[9]}</${c[2]}>`
    s[13] += `\n        ${c[2]}(xs=6, md=4) ${c[9]}`
  }
  s[8] += `\n        <${c[2]}>col</${c[2]}>`
  s[9] += `\n        ${c[2]} col`
  s[16] += `\n        <${c[2]}>${c[8]}</${c[2]}>`
  s[17] += `\n        ${c[2]} ${c[8]}`
}

const ex = [
  [c[12]('', s[0]), c[13]('', s[1]), 0],
  [`${c[12]('', s[2])}\n${c[12]('', s[4])}`, `${c[13]('', s[3])}\n${c[13]('', s[5])}`, 0],
  [s[6].slice(1), s[7].slice(1), 0],
  [
    `    <div className="${c[7]}">\n      <${c[2]} xs lg={2}>${c[11](1, 3)}</${c[2]}>\n      <${c[2]} md="auto">${c[6]}</${c[2]}>\n      <${c[2]} xs lg={2}>${c[11](3, 3)}</${c[2]}>\n    </div>\n${c[12]('', `\n      <${c[2]}>${c[11](1, 3)}</${c[2]}>\n      <${c[2]} md="auto">${c[6]}</${c[2]}>\n      <${c[2]} xs lg={2}>${c[11](3, 3)}</${c[2]}>`)}`,
    `    div.${c[7].replaceAll(' ', '.')}\n      ${c[2]}(xs, lg=2) ${c[11](1, 3)}\n      ${c[2]}(md="auto") ${c[6]}\n      ${c[2]}(xs, lg=2) ${c[11](3, 3)}\n${c[13]('', `\n      ${c[2]} ${c[11](1, 3)}\n      ${c[2]}(md="auto") ${c[6]}\n      ${c[2]}(xs, lg=2) ${c[11](3, 3)}`)}`,
    1
  ],
  [
    `${c[12]('', s[8])}\n${c[12]('', `\n        <${c[2]} xs={8}>col-8</${c[2]}>\n        <${c[2]} xs={4}>col-4</${c[2]}>`)}`,
    `${c[13]('', s[9])}\n${c[13]('', `\n        ${c[2]}(xs=8) col-8\n        ${c[2]}(xs=4) col-4`)}`,
    0
  ],
  [
    `${c[12]('', `\n        <${c[2]} sm={8}>col-sm-8</${c[2]}>\n        <${c[2]} sm={4}>col-sm-4</${c[2]}>`)}\n${c[12]('', s[10])}`,
    `${c[13]('', `\n        ${c[2]}(sm=8) col-sm-8\n        ${c[2]}(sm=4) col-sm-4`)}\n${c[13]('', s[11])}`,
    0
  ],
  [
    `${c[12]('', `\n        <${c[2]} md={8}>.col-md-8</${c[2]}>\n        <${c[2]} xs={6} md={4}>${c[9]}</${c[2]}>`)}\n${c[12]('', s[12])}\n${c[12]('', s[14])}`,
    `${c[13]('', `\n        ${c[2]}(md=8) .col-md-8\n        ${c[2]}(xs=6, md=4) ${c[9]}`)}\n${c[13]('', s[13])}\n${c[13]('', s[15])}`,
    0
  ],
  ...rowCols.map((rc) => [
    c[12](
      ` ${rc.jAttr}`,
      rc.col3
        ? `\n        <${c[2]}>${c[8]}</${c[2]}>\n        <${c[2]}>${c[8]}</${c[2]}>\n        <${c[2]} xs={6}>${c[8]}</${c[2]}>\n        <${c[2]}>${c[8]}</${c[2]}>`
        : s[16]
    ),
    c[13](
      `(${rc.pAttr})`,
      rc.col3
        ? `\n        ${c[2]} ${c[8]}\n        ${c[2]} ${c[8]}\n        ${c[2]}(xs=6) ${c[8]}\n        ${c[2]} ${c[8]}`
        : s[17]
    ),
    0
  ])
].map(([j, p, i]) => [c[15](j, sc[i]), c[16](p, sc[i])])

const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂容器 CSS 類別名稱。'
      },
      {
        name: 'fluid',
        type: 'boolean',
        default: 'false',
        desc: '是否為全寬 100% 流動版面。'
      }
    ]
  },
  {
    name: c[1],
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂列容器 CSS 類別名稱。'
      },
      {
        name: 'xs | sm | md | lg | xl | xxl',
        type: 'object | number',
        desc: '斷點欄位配置與欄間距。'
      }
    ]
  },
  {
    name: c[2],
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂欄容器 CSS 類別名稱。'
      },
      {
        name: 'xs | sm | md | lg | xl | xxl',
        type: 'boolean | number | string | object',
        desc: '斷點所佔格數 (1-12) 或自適應配置。'
      }
    ]
  }
]

export function GridPage() {
  return (
    <>
      <h2 id="example">Example</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <div className={c[3]}>
          <CContainer>
            <CRow>
              {[1, 2, 3].map((n) => (
                <CCol key={n} sm="auto">
                  {c[4]}
                </CCol>
              ))}
            </CRow>
          </CContainer>
        </div>
      </TestDocCard>

      <h2 id="auto-layout-columns">Auto-layout columns</h2>
      <h3 id="equal-width">Equal-width</h3>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <div className={c[3]}>
          <CContainer>
            {[2, 3].map((total) => (
              <CRow key={total}>
                {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
                  <CCol key={n}>{c[11](n, total)}</CCol>
                ))}
              </CRow>
            ))}
          </CContainer>
        </div>
      </TestDocCard>

      <h3 id="setting-one-column-width">Setting one column width</h3>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <div className={c[3]}>
          <CContainer>
            {[1, 2].map((r) => (
              <CRow key={r}>
                <CCol>{c[11](1, 3)}</CCol>
                <CCol xs={6}>{c[5]}</CCol>
                <CCol>{c[11](3, 3)}</CCol>
              </CRow>
            ))}
          </CContainer>
        </div>
      </TestDocCard>

      <h3 id="variable-width-content">Variable width content</h3>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <div className={c[3]}>
          <CContainer>
            <div className={c[7]}>
              <CCol xs lg={2}>
                {c[11](1, 3)}
              </CCol>
              <CCol md="auto">{c[6]}</CCol>
              <CCol xs lg={2}>
                {c[11](3, 3)}
              </CCol>
            </div>
            <CRow>
              <CCol>{c[11](1, 3)}</CCol>
              <CCol md="auto">{c[6]}</CCol>
              <CCol xs lg={2}>
                {c[11](3, 3)}
              </CCol>
            </CRow>
          </CContainer>
        </div>
      </TestDocCard>

      <h2 id="responsive-classes">Responsive classes</h2>
      <h3 id="all-breakpoints">All breakpoints</h3>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <div className={c[3]}>
          <CContainer>
            <CRow>
              {[1, 2, 3, 4].map((n) => (
                <CCol key={n}>col</CCol>
              ))}
            </CRow>
            <CRow>
              {['8', '4'].map((w) => (
                <CCol key={w} xs={Number(w)}>
                  col-{w}
                </CCol>
              ))}
            </CRow>
          </CContainer>
        </div>
      </TestDocCard>

      <h3 id="stacked-to-horizontal">Stacked to horizontal</h3>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        <div className={c[3]}>
          <CContainer>
            <CRow>
              {['8', '4'].map((w) => (
                <CCol key={w} sm={Number(w)}>
                  col-sm-{w}
                </CCol>
              ))}
            </CRow>
            <CRow>
              {[1, 2, 3].map((n) => (
                <CCol key={n} sm>
                  col-sm
                </CCol>
              ))}
            </CRow>
          </CContainer>
        </div>
      </TestDocCard>

      <h3 id="mix-and-match">Mix and match</h3>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        <div className={c[3]}>
          <CContainer>
            <CRow>
              <CCol md={8}>.col-md-8</CCol>
              <CCol xs={6} md={4}>
                {c[9]}
              </CCol>
            </CRow>
            <CRow>
              {[1, 2, 3].map((n) => (
                <CCol key={n} xs={6} md={4}>
                  {c[9]}
                </CCol>
              ))}
            </CRow>
            <CRow>
              {[1, 2].map((n) => (
                <CCol key={n} xs={6}>
                  {c[10]}
                </CCol>
              ))}
            </CRow>
          </CContainer>
        </div>
      </TestDocCard>

      <h3 id="row-columns">Row columns</h3>
      {rowCols.map((rc, idx) => (
        <TestDocCard
          key={idx}
          code={ex[idx + 7][0]}
          jsxCode={ex[idx + 7][0]}
          pugCode={ex[idx + 7][1]}
        >
          <div className={c[3]}>
            <CContainer>
              <CRow {...rc.row}>
                {[1, 2, 3, 4].map((n) => (
                  <CCol key={n} xs={rc.col3 && n === 3 ? 6 : undefined}>
                    {c[8]}
                  </CCol>
                ))}
              </CRow>
            </CContainer>
          </div>
        </TestDocCard>
      ))}

      <ApiTable items={apiItems} />
    </>
  )
}

export default GridPage
