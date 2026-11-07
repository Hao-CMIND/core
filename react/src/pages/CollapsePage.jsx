/**
 * 折疊面板組件文檔與實體驗證頁面 (CollapsePage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { Collapse } from '@/coreui/components/Collapse.jsx'
import { Button } from '@/coreui/components/Button.jsx'
import { Card } from '@/coreui/components/Card.jsx'
import { CardBody } from '@/coreui/components/CardBody.jsx'
import { Row } from '@/coreui/components/Row.jsx'
import { Col } from '@/coreui/components/Col.jsx'

const c = [
  'Collapse',
  'Button',
  'Card',
  'CardBody',
  'Row',
  'Col',
  'Link',
  'Button',
  'Toggle both elements',
  [
    'Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad',
    'squid. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt',
    'sapiente ea proident.',
  ],
  [
    "This is some placeholder content for a horizontal collapse. It's hidden by default and",
    'shown when triggered.',
  ],
  'Toggle first element',
  'Toggle second element',
  (list, reactImports = 'React, { useState }', extra = '') =>
    `import ${reactImports} from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'${extra ? `\n${extra}` : ''}`,
]

const cardText = c[9].join(' ')
const horizontalText = c[10].join(' ')

const sc = [
  c[13]([c[1], c[0], c[2], c[3]]),
  c[13]([c[1], c[0], c[2], c[3]]),
  c[13]([c[1], c[0], c[2], c[3], c[5], c[4]]),
]

const ex = [
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return (\n    <>\n      <${c[1]}\n        color="primary"\n        href="#"\n        className="me-2"\n        onClick={(event) => {\n          event.preventDefault()\n          setVisible(!visible)\n        }}\n      >\n        ${c[6]}\n      </${c[1]}>\n      <${c[1]} color="primary" onClick={() => setVisible(!visible)}>\n        ${c[7]}\n      </${c[1]}>\n      <${c[0]} visible={visible}>\n        <${c[2]} className="mt-3">\n          <${c[3]}>\n            ${cardText}\n          </${c[3]}>\n        </${c[2]}>\n      </${c[0]}>\n    </>\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return pug\`\n    ${c[1]}.me-2(\n      color="primary",\n      href="#",\n      onClick=(event) => {\n        event.preventDefault()\n        setVisible(!visible)\n      }\n    ) ${c[6]}\n    ${c[1]}(color="primary", onClick=() => setVisible(!visible)) ${c[7]}\n    ${c[0]}(visible=visible)\n      ${c[2]}.mt-3\n        ${c[3]}\n          | ${cardText}\n  \`\n}`,
  ],
  [
    `${sc[1]}\n\nexport const Example = () => {\n  const [visibleHorizontal, setVisibleHorizontal] = useState(false)\n\n  return (\n    <>\n      <${c[1]}\n        className="mb-3"\n        color="primary"\n        aria-expanded={visibleHorizontal}\n        aria-controls="collapseWidthExample"\n        onClick={() => setVisibleHorizontal(!visibleHorizontal)}\n      >\n        ${c[7]}\n      </${c[1]}>\n      <div style={{ minHeight: '120px' }}>\n        <${c[0]} id="collapseWidthExample" horizontal visible={visibleHorizontal}>\n          <${c[2]} style={{ width: '300px' }}>\n            <${c[3]}>\n              ${horizontalText}\n            </${c[3]}>\n          </${c[2]}>\n        </${c[0]}>\n      </div>\n    </>\n  )\n}`,
    `${sc[1]}\n\nexport const Example = () => {\n  const [visibleHorizontal, setVisibleHorizontal] = useState(false)\n\n  return pug\`\n    ${c[1]}.mb-3(\n      color="primary",\n      aria-expanded=visibleHorizontal,\n      aria-controls="collapseWidthExample",\n      onClick=() => setVisibleHorizontal(!visibleHorizontal)\n    ) ${c[7]}\n    div(style={ minHeight: '120px' })\n      ${c[0]}#collapseWidthExample(horizontal, visible=visibleHorizontal)\n        ${c[2]}(style={ width: '300px' })\n          ${c[3]}\n            | ${horizontalText}\n  \`\n}`,
  ],
  [
    `${sc[2]}\n\nexport const Example = () => {\n  const [visibleA, setVisibleA] = useState(false)\n  const [visibleB, setVisibleB] = useState(false)\n\n  return (\n    <>\n      <${c[1]}\n        color="primary"\n        className="me-2"\n        onClick={() => setVisibleA(!visibleA)}\n      >\n        ${c[11]}\n      </${c[1]}>\n      <${c[1]}\n        color="primary"\n        className="me-2"\n        onClick={() => setVisibleB(!visibleB)}\n      >\n        ${c[12]}\n      </${c[1]}>\n      <${c[1]}\n        color="primary"\n        onClick={() => {\n          setVisibleA(!visibleA)\n          setVisibleB(!visibleB)\n        }}\n      >\n        ${c[8]}\n      </${c[1]}>\n      <${c[4]}>\n        <${c[5]} xs={6}>\n          <${c[0]} visible={visibleA}>\n            <${c[2]} className="mt-3">\n              <${c[3]}>\n                ${cardText}\n              </${c[3]}>\n            </${c[2]}>\n          </${c[0]}>\n        </${c[5]}>\n        <${c[5]} xs={6}>\n          <${c[0]} visible={visibleB}>\n            <${c[2]} className="mt-3">\n              <${c[3]}>\n                ${cardText}\n              </${c[3]}>\n            </${c[2]}>\n          </${c[0]}>\n        </${c[5]}>\n      </${c[4]}>\n    </>\n  )\n}`,
    `${sc[2]}\n\nexport const Example = () => {\n  const [visibleA, setVisibleA] = useState(false)\n  const [visibleB, setVisibleB] = useState(false)\n\n  return pug\`\n    ${c[1]}.me-2(color="primary", onClick=() => setVisibleA(!visibleA)) ${c[11]}\n    ${c[1]}.me-2(color="primary", onClick=() => setVisibleB(!visibleB)) ${c[12]}\n    ${c[1]}(\n      color="primary",\n      onClick=() => {\n        setVisibleA(!visibleA)\n        setVisibleB(!visibleB)\n      }\n    ) ${c[8]}\n    ${c[4]}\n      ${c[5]}(xs=6)\n        ${c[0]}(visible=visibleA)\n          ${c[2]}.mt-3\n            ${c[3]}\n              | ${cardText}\n      ${c[5]}(xs=6)\n        ${c[0]}(visible=visibleB)\n          ${c[2]}.mt-3\n            ${c[3]}\n              | ${cardText}\n  \`\n}`,
  ],
]

const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'children',
        type: 'ReactNode',
        desc: '收合面板的內部內容。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂 CSS 類別名稱。',
      },
      {
        name: 'horizontal',
        type: 'boolean',
        default: 'false',
        desc: '是否改為水平方向展開／收合（以 width 過渡動畫，而非 height）。',
      },
      {
        name: 'onHide',
        type: '() => void',
        desc: '開始收合過渡動畫時觸發的回呼函式。',
      },
      {
        name: 'onShow',
        type: '() => void',
        desc: '開始展開過渡動畫時觸發的回呼函式。',
      },
      {
        name: 'visible',
        type: 'boolean',
        default: 'false',
        desc: '面板是否展開；變更時會觸發展開或收合的過渡動畫。',
      },
    ],
  },
]

export function CollapsePage() {
  const [visible, setVisible] = useState(false)
  const [visibleHorizontal, setVisibleHorizontal] = useState(false)
  const [visibleA, setVisibleA] = useState(false)
  const [visibleB, setVisibleB] = useState(false)

  return (
    <>
      <h2 id="example">Example</h2>
      <TestDocCard htm={ex[0][0]} pug={ex[0][1]}>
        <Button
          color="primary"
          href="#"
          className="me-2"
          onClick={(event) => {
            event.preventDefault()
            setVisible(!visible)
          }}
        >
          {c[6]}
        </Button>
        <Button color="primary" onClick={() => setVisible(!visible)}>
          {c[7]}
        </Button>
        <Collapse visible={visible}>
          <Card className="mt-3">
            <CardBody>{cardText}</CardBody>
          </Card>
        </Collapse>
      </TestDocCard>

      <h2 id="horizontal">Horizontal</h2>
      <TestDocCard htm={ex[1][0]} pug={ex[1][1]}>
        <Button
          className="mb-3"
          color="primary"
          aria-expanded={visibleHorizontal}
          aria-controls="collapseWidthExample"
          onClick={() => setVisibleHorizontal(!visibleHorizontal)}
        >
          {c[7]}
        </Button>
        <div style={{ minHeight: '120px' }}>
          <Collapse id="collapseWidthExample" horizontal visible={visibleHorizontal}>
            <Card style={{ width: '300px' }}>
              <CardBody>{horizontalText}</CardBody>
            </Card>
          </Collapse>
        </div>
      </TestDocCard>

      <h2 id="multiple-targets">Multiple targets</h2>
      <TestDocCard htm={ex[2][0]} pug={ex[2][1]}>
        <Button
          color="primary"
          className="me-2"
          onClick={() => setVisibleA(!visibleA)}
        >
          {c[11]}
        </Button>
        <Button
          color="primary"
          className="me-2"
          onClick={() => setVisibleB(!visibleB)}
        >
          {c[12]}
        </Button>
        <Button
          color="primary"
          onClick={() => {
            setVisibleA((prev) => !prev)
            setVisibleB((prev) => !prev)
          }}
        >
          {c[8]}
        </Button>
        <Row>
          <Col xs={6}>
            <Collapse visible={visibleA}>
              <Card className="mt-3">
                <CardBody>{cardText}</CardBody>
              </Card>
            </Collapse>
          </Col>
          <Col xs={6}>
            <Collapse visible={visibleB}>
              <Card className="mt-3">
                <CardBody>{cardText}</CardBody>
              </Card>
            </Collapse>
          </Col>
        </Row>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default CollapsePage
