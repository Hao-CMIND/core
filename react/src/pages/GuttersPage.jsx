/**
 * 欄間距 (Gutters) 文檔與實體驗證頁面 (GuttersPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { Container } from '@/coreui/components/Container.jsx'
import { Row } from '@/coreui/components/Row.jsx'
import { Col } from '@/coreui/components/Col.jsx'

const c = [
  'Container',
  'Row',
  'Col',
  'p-3 border bg-light',
  'Custom column padding',
  'px-4',
  'overflow-hidden',
  'Row column',
  'docs-example-row',
  '.col-sm-6 .col-md-8',
  '.col-6 .col-md-4',
  (cCls, rAttr, inner) =>
    `  <${c[0]}${cCls ? ` className="${cCls}"` : ''}>\n    <${c[1]} ${rAttr}>${inner}\n    </${c[1]}>\n  </${c[0]}>`,
  (cCls, rAttr, inner) =>
    `  ${c[0]}${cCls ? `.${cCls}` : ''}\n    ${c[1]}(${rAttr})${inner}`,
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script) => `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``
]

const sc = [c[13]([c[0], c[1], c[2]]), c[13]([c[1], c[2]])]
const s = Array(6).fill('')
const pCls = c[3].replaceAll(' ', '.')

for (let i = 1; i <= 10; i++) {
  if (i <= 2) {
    s[0] += `\n      <${c[2]}>\n        <div className="${c[3]}">${c[4]}</div>\n      </${c[2]}>`
    s[1] += `\n      ${c[2]}\n        div.${pCls} ${c[4]}`
  }
  if (i <= 4) {
    s[2] += `\n      <${c[2]} xs={{ span: 6 }}>\n        <div className="${c[3]}">${c[4]}</div>\n      </${c[2]}>`
    s[3] += `\n      ${c[2]}(xs={ span: 6 })\n        div.${pCls} ${c[4]}`
  }
  s[4] += `\n      <${c[2]}>\n        <div className="${c[3]}">${c[7]}</div>\n      </${c[2]}>`
  s[5] += `\n      ${c[2]}\n        div.${pCls} ${c[7]}`
}

const ex = [
  [c[11](c[5], 'xs={{ gutterX: 5 }}', s[0]), c[12](c[5], 'xs={ gutterX: 5 }', s[1]), 0],
  [c[11](c[6], 'xs={{ gutterX: 5 }}', s[0]), c[12](c[6], 'xs={ gutterX: 5 }', s[1]), 0],
  [c[11](c[6], 'xs={{ gutterY: 5 }}', s[2]), c[12](c[6], 'xs={ gutterY: 5 }', s[3]), 0],
  [c[11]('', 'xs={{ gutter: 2 }}', s[2]), c[12]('', 'xs={ gutter: 2 }', s[3]), 0],
  [
    c[11]('', 'xs={{ cols: 2, gutter: 2 }} lg={{ cols: 5, gutter: 3 }}', s[4]),
    c[12]('', 'xs={ cols: 2, gutter: 2 }, lg={ cols: 5, gutter: 3 }', s[5]),
    0
  ],
  [
    `  <div className="${c[8]}">
    <${c[1]} xs={{ gutter: 0 }}>
      <${c[2]} sm={6} md={8}>${c[9]}</${c[2]}>
      <${c[2]} xs={6} md={4}>${c[10]}</${c[2]}>
    </${c[1]}>
  </div>`,
    `  div.${c[8]}
    ${c[1]}(xs={ gutter: 0 })
      ${c[2]}(sm=6, md=8) ${c[9]}
      ${c[2]}(xs=6, md=4) ${c[10]}`,
    1
  ]
].map(([j, p, i]) => [c[14](j, sc[i]), c[15](p, sc[i])])

const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂根容器 CSS 類別名稱。'
      },
      {
        name: 'fluid',
        type: 'boolean',
        default: 'false',
        desc: '設定為 100% 全寬流動佈局容器。'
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
        desc: '支援斷點設定 gutter, gutterX, gutterY, cols 等間距與行欄數配置。'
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
        type: 'object | boolean | number | string',
        desc: '各斷點所佔據之欄寬格數 (1-12) 或自適應設定。'
      }
    ]
  }
]

export function GuttersPage() {
  return (
    <>
      <h2 id="horizontal-gutters">Horizontal gutters</h2>
      {[c[5], c[6]].map((cls, idx) => (
        <TestDocCard
          key={cls}
          htm={ex[idx][0]}
          pug={ex[idx][1]}
        >
          <Container className={cls}>
            <Row xs={{ gutterX: 5 }}>
              {[1, 2].map((n) => (
                <Col key={n}>
                  <div className={c[3]}>{c[4]}</div>
                </Col>
              ))}
            </Row>
          </Container>
        </TestDocCard>
      ))}

      <h2 id="vertical-gutters">Vertical gutters</h2>
      <TestDocCard htm={ex[2][0]} pug={ex[2][1]}>
        <Container className={c[6]}>
          <Row xs={{ gutterY: 5 }}>
            {[1, 2, 3, 4].map((n) => (
              <Col key={n} xs={{ span: 6 }}>
                <div className={c[3]}>{c[4]}</div>
              </Col>
            ))}
          </Row>
        </Container>
      </TestDocCard>

      <h2 id="horizontal-vertical-gutters">Horizontal &amp; vertical gutters</h2>
      <TestDocCard htm={ex[3][0]} pug={ex[3][1]}>
        <Container>
          <Row xs={{ gutter: 2 }}>
            {[1, 2, 3, 4].map((n) => (
              <Col key={n} xs={{ span: 6 }}>
                <div className={c[3]}>{c[4]}</div>
              </Col>
            ))}
          </Row>
        </Container>
      </TestDocCard>

      <h2 id="row-columns-gutters">Row columns gutters</h2>
      <TestDocCard htm={ex[4][0]} pug={ex[4][1]}>
        <Container>
          <Row xs={{ cols: 2, gutter: 2 }} lg={{ cols: 5, gutter: 3 }}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
              <Col key={n}>
                <div className={c[3]}>{c[7]}</div>
              </Col>
            ))}
          </Row>
        </Container>
      </TestDocCard>

      <h2 id="no-gutters">No gutters</h2>
      <TestDocCard htm={ex[5][0]} pug={ex[5][1]}>
        <div className={c[8]}>
          <Row xs={{ gutter: 0 }}>
            <Col sm={6} md={8}>
              {c[9]}
            </Col>
            <Col xs={6} md={4}>
              {c[10]}
            </Col>
          </Row>
        </div>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default GuttersPage
