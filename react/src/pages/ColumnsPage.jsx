/**
 * 欄位排版與對齊文檔與實體驗證頁面 (ColumnsPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CContainer } from '@/coreui/components/CContainer.jsx'
import { CRow } from '@/coreui/components/CRow.jsx'
import { CCol } from '@/coreui/components/CCol.jsx'

const aligns = ['start', 'center', 'end']
const justifies = ['start', 'center', 'end', 'around', 'between', 'evenly']
const breaks = [
  { sm: 3, cls: 'w-100' },
  { sm: 4, cls: 'w-100 d-none d-md-block' }
]

const orders = [
  [
    { text: 'First in DOM, no order applied' },
    { xs: { span: true, order: 5 }, jAttr: 'xs={{ span: true, order: 5 }}', pAttr: 'xs={ span: true, order: 5 }', text: 'Second in DOM, with a larger order' },
    { xs: { span: true, order: 1 }, jAttr: 'xs={{ span: true, order: 1 }}', pAttr: 'xs={ span: true, order: 1 }', text: 'Third in DOM, with an order of 1' }
  ],
  [
    { xs: { span: true, order: 'last' }, jAttr: "xs={{ span: true, order: 'last' }}", pAttr: "xs={ span: true, order: 'last' }", text: 'First in DOM, ordered last' },
    { text: 'Second in DOM, unordered' },
    { xs: { span: true, order: 'first' }, jAttr: "xs={{ span: true, order: 'first' }}", pAttr: "xs={ span: true, order: 'first' }", text: 'Third in DOM, ordered first' }
  ]
]

const offsets1 = [
  [
    { md: 4, jAttr: 'md={4}', pAttr: 'md=4', text: '.col-md-4' },
    { md: { span: 4, offset: 4 }, jAttr: 'md={{ span: 4, offset: 4 }}', pAttr: 'md={ span: 4, offset: 4 }', text: '.col-md-4 .offset-md-4' }
  ],
  [
    { md: { span: 3, offset: 3 }, jAttr: 'md={{ span: 3, offset: 3 }}', pAttr: 'md={ span: 3, offset: 3 }', text: '.col-md-3 .offset-md-3' },
    { md: { span: 3, offset: 3 }, jAttr: 'md={{ span: 3, offset: 3 }}', pAttr: 'md={ span: 3, offset: 3 }', text: '.col-md-3 .offset-md-3' }
  ],
  [{ md: { span: 6, offset: 3 }, jAttr: 'md={{ span: 6, offset: 3 }}', pAttr: 'md={ span: 6, offset: 3 }', text: '.col-md-6 .offset-md-3' }]
]

const offsets2 = [
  [
    { sm: 5, md: 6, jAttr: 'sm={5} md={6}', pAttr: 'sm=5, md=6', text: '.col-sm-5 .col-md-6' },
    {
      sm: { span: 5, offset: 2 },
      md: { span: 6, offset: 0 },
      jAttr: 'sm={{ span: 5, offset: 2 }} md={{ span: 6, offset: 0 }}',
      pAttr: 'sm={ span: 5, offset: 2 }, md={ span: 6, offset: 0 }',
      text: '.col-sm-5 .offset-sm-2 .col-md-6 .offset-md-0'
    }
  ],
  [
    { sm: 6, md: 5, lg: 6, jAttr: 'sm={6} md={5} lg={6}', pAttr: 'sm=6, md=5, lg=6', text: '.col-sm-6 .col-md-5 .col-lg-6' },
    {
      sm: 6,
      md: { span: 5, offset: 2 },
      lg: { span: 6, offset: 0 },
      jAttr: 'sm={6} md={{ span: 5, offset: 2 }} lg={{ span: 6, offset: 0 }}',
      pAttr: 'sm=6, md={ span: 5, offset: 2 }, lg={ span: 6, offset: 0 }',
      text: '.col-sm-6 .col-md-5 .offset-md-2 .col-lg-6 .offset-lg-0'
    }
  ]
]

const margins = [
  [
    { md: 4, jAttr: 'md={4}', pAttr: 'md=4', text: '.col-md-4' },
    { md: 4, cls: 'ms-auto', jAttr: 'md={4} className="ms-auto"', pAttr: 'md=4.ms-auto', text: '.col-md-4 .ms-auto' }
  ],
  [
    { md: 3, cls: 'ms-md-auto', jAttr: 'md={3} className="ms-md-auto"', pAttr: 'md=3.ms-md-auto', text: '.col-md-3 .ms-md-auto' },
    { md: 3, cls: 'ms-md-auto', jAttr: 'md={3} className="ms-md-auto"', pAttr: 'md=3.ms-md-auto', text: '.col-md-3 .ms-md-auto' }
  ],
  [
    { xs: 'auto', cls: 'me-auto', jAttr: 'xs="auto" className="me-auto"', pAttr: 'xs="auto".me-auto', text: '.col-auto .me-auto' },
    { xs: 'auto', jAttr: 'xs="auto"', pAttr: 'xs="auto"', text: '.col-auto' }
  ]
]

const standalones = [
  { xs: 3, jAttr: 'xs={3}', pAttr: 'xs=3', text: '.col-3: width of 25%' },
  { sm: 9, jAttr: 'sm={9}', pAttr: 'sm=9', text: '.col-sm-9: width of 75% above sm breakpoint' }
]

const c = [
  'CContainer',
  'CRow',
  'CCol',
  'One of three columns',
  'One of two columns',
  'docs-example-row',
  'docs-example-row docs-example-row-flex-cols',
  'bg-light p-3 border',
  'Since 9 + 4 = 13 > 12, this 4-column-wide div gets wrapped onto a new line',
  'as one contiguous unit.',
  'Subsequent columns continue along the new line.',
  (sm) => `.col-6 .col-sm-${sm}`,
  (body, flex = false) =>
    `  <div className="${flex ? c[6] : c[5]}">\n    <${c[0]}>\n${body}\n    </${c[0]}>\n  </div>`,
  (body, flex = false) =>
    `  div.${(flex ? c[6] : c[5]).replaceAll(' ', '.')}\n    ${c[0]}\n${body}`,
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script) => `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``
]

const sc = [c[14]([c[0], c[1], c[2]]), c[14]([c[2]])]
const s = Array(22).fill('')

const threeH = `\n        <${c[2]}>${c[3]}</${c[2]}>`.repeat(3)
const threeP = `\n        ${c[2]} ${c[3]}`.repeat(3)

for (const a of aligns) {
  s[0] += `\n      <${c[1]} className="align-items-${a}">${threeH}\n      </${c[1]}>`
  s[1] += `\n      ${c[1]}.align-items-${a}${threeP}`
  s[2] += `\n        <${c[2]} className="align-self-${a}">${c[3]}</${c[2]}>`
  s[3] += `\n        ${c[2]}.align-self-${a} ${c[3]}`
}

const twoH = `\n        <${c[2]} xs={4}>${c[4]}</${c[2]}>`.repeat(2)
const twoP = `\n        ${c[2]}(xs=4) ${c[4]}`.repeat(2)

for (const j of justifies) {
  s[4] += `\n      <${c[1]} className="justify-content-${j}">${twoH}\n      </${c[1]}>`
  s[5] += `\n      ${c[1]}.justify-content-${j}${twoP}`
}

for (const [idx, b] of breaks.entries()) {
  const txt = c[11](b.sm)
  const colH = `\n        <${c[2]} xs={6} sm={${b.sm}}>${txt}</${c[2]}>`.repeat(2)
  const colP = `\n        ${c[2]}(xs=6, sm=${b.sm}) ${txt}`.repeat(2)
  s[6 + idx * 2] = `      <${c[1]}>${colH}\n        <div className="${b.cls}"></div>${colH}\n      </${c[1]}>`
  s[7 + idx * 2] = `      ${c[1]}${colP}\n        div.${b.cls.replaceAll(' ', '.')}${colP}`
}

for (const [idx, list] of orders.entries()) {
  for (const col of list) {
    const attrH = col.jAttr ? ` ${col.jAttr}` : ''
    const attrP = col.pAttr ? `(${col.pAttr})` : ''
    s[10 + idx * 2] += `\n        <${c[2]}${attrH}>${col.text}</${c[2]}>`
    s[11 + idx * 2] += `\n        ${c[2]}${attrP} ${col.text}`
  }
}

for (const row of offsets1) {
  let rH = ''
  let rP = ''
  for (const col of row) {
    rH += `\n        <${c[2]} ${col.jAttr}>${col.text}</${c[2]}>`
    rP += `\n        ${c[2]}(${col.pAttr}) ${col.text}`
  }
  s[14] += `\n      <${c[1]}>${rH}\n      </${c[1]}>`
  s[15] += `\n      ${c[1]}${rP}`
}

for (const row of offsets2) {
  let rH = ''
  let rP = ''
  for (const col of row) {
    rH += `\n        <${c[2]} ${col.jAttr}>${col.text}</${c[2]}>`
    rP += `\n        ${c[2]}(${col.pAttr}) ${col.text}`
  }
  s[16] += `\n      <${c[1]}>${rH}\n      </${c[1]}>`
  s[17] += `\n      ${c[1]}${rP}`
}

for (const row of margins) {
  let rH = ''
  let rP = ''
  for (const col of row) {
    rH += `\n        <${c[2]} ${col.jAttr}>${col.text}</${c[2]}>`
    rP += `\n        ${c[2]}(${col.pAttr}) ${col.text}`
  }
  s[18] += `\n      <${c[1]}>${rH}\n      </${c[1]}>`
  s[19] += `\n      ${c[1]}${rP}`
}

for (const col of standalones) {
  s[20] += `\n  <${c[2]} ${col.jAttr} className="${c[7]}">${col.text}</${c[2]}>`
  s[21] += `\n  ${c[2]}.${c[7].replaceAll(' ', '.')}(${col.pAttr}) ${col.text}`
}

const ex = [
  [c[12](s[0].slice(1), true), c[13](s[1].slice(1), true), 0],
  [c[12](`      <${c[1]}>${s[2]}\n      </${c[1]}>`, true), c[13](`      ${c[1]}${s[3]}`, true), 0],
  [c[12](s[4].slice(1)), c[13](s[5].slice(1)), 0],
  [
    c[12](
      `      <${c[1]}>
        <${c[2]} xs={9}>.col-9</${c[2]}>
        <${c[2]} xs={4}>
          .col-4<br />${c[8]} ${c[9]}
        </${c[2]}>
        <${c[2]} xs={6}>.col-6<br />${c[10]}</${c[2]}>
      </${c[1]}>`
    ),
    c[13](
      `      ${c[1]}
        ${c[2]}(xs=9) .col-9
        ${c[2]}(xs=4)
          | .col-4
          br
          | ${c[8]} ${c[9]}
        ${c[2]}(xs=6)
          | .col-6
          br
          | ${c[10]}`
    ),
    0
  ],
  [c[12](s[6]), c[13](s[7]), 0],
  [c[12](s[8]), c[13](s[9]), 0],
  [c[12](`      <${c[1]}>${s[10]}\n      </${c[1]}>`), c[13](`      ${c[1]}${s[11]}`), 0],
  [c[12](`      <${c[1]}>${s[12]}\n      </${c[1]}>`), c[13](`      ${c[1]}${s[13]}`), 0],
  [c[12](s[14].slice(1)), c[13](s[15].slice(1)), 0],
  [c[12](s[16].slice(1)), c[13](s[17].slice(1)), 0],
  [c[12](s[18].slice(1)), c[13](s[19].slice(1)), 0],
  [s[20].slice(1), s[21].slice(1), 1]
].map(([j, p, i]) => [c[15](j, sc[i]), c[16](p, sc[i])])

const apiItems = [
  {
    name: c[0],
    props: [
      { name: 'className', type: 'string', desc: '自訂根容器 CSS 類別名稱。' },
      { name: 'fluid', type: 'boolean', default: 'false', desc: '全寬流動佈局容器。' }
    ]
  },
  {
    name: c[1],
    props: [
      { name: 'className', type: 'string', desc: '自訂列容器 CSS 類別名稱。' },
      { name: 'xs | sm | md | lg | xl | xxl', type: 'object | number', desc: '斷點配置。' }
    ]
  },
  {
    name: c[2],
    props: [
      { name: 'className', type: 'string', desc: '自訂欄容器 CSS 類別名稱。' },
      { name: 'xs | sm | md | lg | xl | xxl', type: 'boolean | number | string | object', desc: '斷點所佔格數與 offset/order 配置。' }
    ]
  }
]

export function ColumnsPage() {
  return (
    <>
      <h2 id="alignment">Alignment</h2>
      <h3 id="vertical-alignment">Vertical alignment</h3>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <div className={c[6]}>
          <CContainer>
            {aligns.map((a) => (
              <CRow key={a} className={`align-items-${a}`}>
                {[1, 2, 3].map((n) => (
                  <CCol key={n}>{c[3]}</CCol>
                ))}
              </CRow>
            ))}
          </CContainer>
        </div>
      </TestDocCard>

      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <div className={c[6]}>
          <CContainer>
            <CRow>
              {aligns.map((a) => (
                <CCol key={a} className={`align-self-${a}`}>
                  {c[3]}
                </CCol>
              ))}
            </CRow>
          </CContainer>
        </div>
      </TestDocCard>

      <h3 id="horizontal-alignment">Horizontal alignment</h3>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <div className={c[5]}>
          <CContainer>
            {justifies.map((j) => (
              <CRow key={j} className={`justify-content-${j}`}>
                {[1, 2].map((n) => (
                  <CCol key={n} xs={4}>
                    {c[4]}
                  </CCol>
                ))}
              </CRow>
            ))}
          </CContainer>
        </div>
      </TestDocCard>

      <h3 id="column-wrapping">Column wrapping</h3>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <div className={c[5]}>
          <CContainer>
            <CRow>
              <CCol xs={9}>.col-9</CCol>
              <CCol xs={4}>
                .col-4<br />
                {c[8]} {c[9]}
              </CCol>
              <CCol xs={6}>
                .col-6<br />
                {c[10]}
              </CCol>
            </CRow>
          </CContainer>
        </div>
      </TestDocCard>

      <h3 id="column-breaks">Column breaks</h3>
      {breaks.map((b, idx) => (
        <TestDocCard
          key={b.sm}
          code={ex[4 + idx][0]}
          jsxCode={ex[4 + idx][0]}
          pugCode={ex[4 + idx][1]}
        >
          <div className={c[5]}>
            <CContainer>
              <CRow>
                {[1, 2].map((n) => (
                  <CCol key={`a-${n}`} xs={6} sm={b.sm}>
                    {c[11](b.sm)}
                  </CCol>
                ))}
                <div className={b.cls}></div>
                {[1, 2].map((n) => (
                  <CCol key={`b-${n}`} xs={6} sm={b.sm}>
                    {c[11](b.sm)}
                  </CCol>
                ))}
              </CRow>
            </CContainer>
          </div>
        </TestDocCard>
      ))}

      <h2 id="reordering">Reordering</h2>
      <h3 id="order-props">Order props</h3>
      {orders.map((list, idx) => (
        <TestDocCard
          key={idx}
          code={ex[6 + idx][0]}
          jsxCode={ex[6 + idx][0]}
          pugCode={ex[6 + idx][1]}
        >
          <div className={c[5]}>
            <CContainer>
              <CRow>
                {list.map((col, cIdx) => (
                  <CCol key={cIdx} xs={col.xs}>
                    {col.text}
                  </CCol>
                ))}
              </CRow>
            </CContainer>
          </div>
        </TestDocCard>
      ))}

      <h3 id="offsetting-columns">Offsetting columns</h3>
      <h4 id="offset-prop">Offset prop</h4>
      <TestDocCard code={ex[8][0]} jsxCode={ex[8][0]} pugCode={ex[8][1]}>
        <div className={c[5]}>
          <CContainer>
            {offsets1.map((row, rIdx) => (
              <CRow key={rIdx}>
                {row.map((col, cIdx) => (
                  <CCol key={cIdx} md={col.md}>
                    {col.text}
                  </CCol>
                ))}
              </CRow>
            ))}
          </CContainer>
        </div>
      </TestDocCard>

      <TestDocCard code={ex[9][0]} jsxCode={ex[9][0]} pugCode={ex[9][1]}>
        <div className={c[5]}>
          <CContainer>
            {offsets2.map((row, rIdx) => (
              <CRow key={rIdx}>
                {row.map((col, cIdx) => (
                  <CCol
                    key={cIdx}
                    sm={col.sm}
                    md={col.md}
                    lg={col.lg}
                  >
                    {col.text}
                  </CCol>
                ))}
              </CRow>
            ))}
          </CContainer>
        </div>
      </TestDocCard>

      <h4 id="margin-utilities">Margin utilities</h4>
      <TestDocCard code={ex[10][0]} jsxCode={ex[10][0]} pugCode={ex[10][1]}>
        <div className={c[5]}>
          <CContainer>
            {margins.map((row, rIdx) => (
              <CRow key={rIdx}>
                {row.map((col, cIdx) => (
                  <CCol
                    key={cIdx}
                    xs={col.xs}
                    md={col.md}
                    className={col.cls}
                  >
                    {col.text}
                  </CCol>
                ))}
              </CRow>
            ))}
          </CContainer>
        </div>
      </TestDocCard>

      <h2 id="standalone-column-component">Standalone column component</h2>
      <TestDocCard code={ex[11][0]} jsxCode={ex[11][0]} pugCode={ex[11][1]}>
        {standalones.map((col, idx) => (
          <CCol
            key={idx}
            xs={col.xs}
            sm={col.sm}
            className={c[7]}
          >
            {col.text}
          </CCol>
        ))}
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default ColumnsPage
