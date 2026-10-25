/**
 * 警告提示組件文檔與實體驗證頁面 (AlertPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState } from 'react'
import { cilBurn, cilCheckCircle, cilInfo, cilWarning } from '@coreui/icons'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CAlert } from '@/coreui/components/CAlert.jsx'
import { CAlertHeading } from '@/coreui/components/CAlertHeading.jsx'
import { CAlertLink } from '@/coreui/components/CAlertLink.jsx'
import { CButton } from '@/coreui/components/CButton.jsx'

const CIcon = ({ icon, className = '', width = 24, height = 24 }) => {
  const [rawBox, svgContent] = Array.isArray(icon) ? icon : ['0 0 64 64', icon || '']
  const viewBox = rawBox && String(rawBox).trim().split(/\s+/).length === 2 ? '0 0 ' + String(rawBox).trim() : rawBox
  return (
    <svg
      className={`icon${className ? ` ${className}` : ''}`}
      viewBox={viewBox}
      width={width}
      height={height}
      dangerouslySetInnerHTML={{ __html: svgContent }}
      role="img"
    />
  )
}

const colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']

const svgRects = [
  { height: 176, y: 176 },
  { height: 32, y: 384 },
]

const iconAlerts = [
  { color: 'primary', icon: cilInfo, iconName: 'cilInfo', label: '' },
  { color: 'success', icon: cilCheckCircle, iconName: 'cilCheckCircle', label: ' success' },
  { color: 'warning', icon: cilWarning, iconName: 'cilWarning', label: ' warning' },
  { color: 'danger', icon: cilBurn, iconName: 'cilBurn', label: ' danger' },
]

const c = [
  'CAlert',
  'CButton',
  'CAlertLink',
  'CAlertHeading',
  'CIcon',
  'Show live alert',
  'an example link',
  '. Give it a click if you like.',
  'Well done!',
  'Aww yeah, you successfully read this important alert message. This example text is going to run a bit longer so that you can see how spacing within an alert works with this kind of content.',
  'Whenever you need to, be sure to use margin utilities to keep things nice and tidy.',
  'var(--ci-primary-color, currentColor)',
  'M274.014,16H237.986L16,445.174V496H496V445.174ZM464,464H48V452.959L256,50.826,464,452.959Z',
  [
    'Go right ahead',
    'and click that dismiss over there on the right.',
    '👋 Well, hi there! Thanks for dismissing me.',
  ],
  (color) => `A simple ${color} alert—check it out!`,
  (color) => `A simple solid ${color} alert—check it out!`,
  (color) => `A simple ${color} alert with `,
  (label) => `An example${label} alert with an icon`,
  (list, reactImports = 'React', extra = '') =>
    `import ${reactImports} from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'${extra ? `\n${extra}` : ''}`,
  (body, script, isFragment = false) =>
    isFragment
      ? `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``,
]

const sc = [
  c[18]([c[0]]),
  c[18]([c[0], c[1]], 'React, { useState }'),
  c[18]([c[0], c[2]]),
  c[18]([c[0], c[3]]),
  `${c[18]([c[0]])}\nimport CIcon from '@coreui/icons-react'\nimport { cilBurn, cilCheckCircle, cilInfo, cilWarning } from '@coreui/icons'`,
  c[18]([c[0]]),
]

const s = Array(10).fill('')

for (const color of colors) {
  s[0] += `\n    <${c[0]} color="${color}">${c[14](color)}</${c[0]}>`
  s[1] += `\n  ${c[0]}(color="${color}") ${c[14](color)}`

  s[2] += `\n    <${c[0]} color="${color}">\n      ${c[16](color)}<${c[2]} href="#">${c[6]}</${c[2]}>${c[7]}\n    </${c[0]}>`
  s[3] += `\n  ${c[0]}(color="${color}")\n    | ${c[16](color)}\n    ${c[2]}(href="#") ${c[6]}\n    | ${c[7]}`

  const solidText = c[15](color)
  if (color === 'light') {
    s[4] += `\n    <${c[0]} color="${color}" variant="solid" className="text-high-emphasis">${solidText}</${c[0]}>`
    s[5] += `\n  ${c[0]}.text-high-emphasis(color="${color}", variant="solid") ${solidText}`
  } else {
    s[4] += `\n    <${c[0]} color="${color}" variant="solid">${solidText}</${c[0]}>`
    s[5] += `\n  ${c[0]}(color="${color}", variant="solid") ${solidText}`
  }
}

for (const r of svgRects) {
  s[6] += `\n      <rect width="32" height="${r.height}" x="240" y="${r.y}" fill="${c[11]}" className="ci-primary" />`
  s[7] += `\n      rect.ci-primary(width="32", height="${r.height}", x="240", y="${r.y}", fill="${c[11]}")`
}

for (const item of iconAlerts) {
  s[8] += `\n    <${c[0]} color="${item.color}" className="d-flex align-items-center">\n      <${c[4]} icon={${item.iconName}} className="flex-shrink-0 me-2" width={24} height={24} />\n      <div>${c[17](item.label)}</div>\n    </${c[0]}>`
  s[9] += `\n  ${c[0]}.d-flex.align-items-center(color="${item.color}")\n    ${c[4]}.flex-shrink-0.me-2(icon=${item.iconName}, width=24, height=24)\n    div ${c[17](item.label)}`
}

const ex = [
  [c[19](s[0].slice(1), sc[0], true), c[20](s[1].slice(1), sc[0])],
  [
    `${sc[1]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return (\n    <>\n      <${c[0]} color="primary" dismissible visible={visible} onClose={() => setVisible(false)}>\n        ${c[14](colors[0])}\n      </${c[0]}>\n      <${c[1]} color="primary" onClick={() => setVisible(true)}>\n        ${c[5]}\n      </${c[1]}>\n    </>\n  )\n}`,
    `${sc[1]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return pug\`\n    ${c[0]}(color="primary", dismissible, visible=visible, onClose=() => setVisible(false))\n      | ${c[14](colors[0])}\n    ${c[1]}(color="primary", onClick=() => setVisible(true))\n      | ${c[5]}\n  \`\n}`,
  ],
  [c[19](s[2].slice(1), sc[2], true), c[20](s[3].slice(1), sc[2])],
  [
    c[19](
      `  <${c[0]} color="success">\n    <${c[3]} as="h4">${c[8]}</${c[3]}>\n    <p>\n      ${c[9]}\n    </p>\n    <hr />\n    <p className="mb-0">\n      ${c[10]}\n    </p>\n  </${c[0]}>`,
      sc[3],
    ),
    c[20](
      `  ${c[0]}(color="success")\n    ${c[3]}(as="h4") ${c[8]}\n    p\n      | ${c[9]}\n    hr\n    p.mb-0\n      | ${c[10]}`,
      sc[3],
    ),
  ],
  [
    c[19](
      `  <${c[0]} color="primary" className="d-flex align-items-center">\n    <svg className="flex-shrink-0 me-2" width="24" height="24" viewBox="0 0 512 512">${s[6]}\n      <path fill="${c[11]}" d="${c[12]}" className="ci-primary" />\n    </svg>\n    <div>${c[17]('')}</div>\n  </${c[0]}>`,
      sc[0],
    ),
    c[20](
      `  ${c[0]}.d-flex.align-items-center(color="primary")\n    svg.flex-shrink-0.me-2(width="24", height="24", viewBox="0 0 512 512")${s[7]}\n      path.ci-primary(fill="${c[11]}", d="${c[12]}")\n    div ${c[17]('')}`,
      sc[0],
    ),
  ],
  [c[19](s[8].slice(1), sc[4], true), c[20](s[9].slice(1), sc[4])],
  [c[19](s[4].slice(1), sc[0], true), c[20](s[5].slice(1), sc[0])],
  [
    c[19](
      `  <${c[0]}\n    color="warning"\n    dismissible\n    onClose={() => {\n      alert('${c[13][2]}')\n    }}\n  >\n    <strong>${c[13][0]}</strong> ${c[13][1]}\n  </${c[0]}>`,
      sc[5],
    ),
    c[20](
      `  ${c[0]}(\n    color="warning",\n    dismissible,\n    onClose=() => {\n      alert('${c[13][2]}')\n    }\n  )\n    strong ${c[13][0]}\n    |  ${c[13][1]}`,
      sc[5],
    ),
  ],
]

const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'ariaCloseLabel',
        type: 'string',
        default: "'Close'",
        desc: '關閉按鈕（dismissible 時顯示）的 aria-label。',
      },
      {
        name: 'children',
        type: 'ReactNode',
        desc: '提示內容。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂根容器 CSS 類別名稱。',
      },
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light'",
        default: "'primary'",
        desc: '提示顏色，套用 alert-{color}；variant 為 solid 時改套用 bg-{color} text-white。',
      },
      {
        name: 'dismissible',
        type: 'boolean',
        default: 'false',
        desc: '是否顯示關閉按鈕；點擊後會觸發 onClose 並隱藏提示。',
      },
      {
        name: 'onClose',
        type: '() => void',
        desc: '點擊關閉按鈕、提示開始隱藏時觸發。',
      },
      {
        name: 'onClosed',
        type: '() => void',
        desc: '隱藏的淡出過渡動畫結束後觸發。',
      },
      {
        name: 'transition',
        type: 'boolean',
        default: 'true',
        desc: '是否加上淡入淡出過渡動畫。',
      },
      {
        name: 'variant',
        type: "'solid'",
        desc: '設為 solid 時使用實心背景樣式（需搭配 color）。',
      },
      {
        name: 'visible',
        type: 'boolean',
        default: 'true',
        desc: '是否顯示提示；父層變更此值時會同步顯示狀態。',
      },
    ],
  },
  {
    name: c[3],
    props: [
      {
        name: 'as',
        type: 'elementType',
        default: "'h4'",
        desc: '渲染的 HTML 標籤元件，會加上 alert-heading 樣式。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂 CSS 類別名稱。',
      },
    ],
  },
  {
    name: c[2],
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂 CSS 類別名稱，會加上 alert-link 樣式。',
      },
      {
        name: 'href',
        type: 'string',
        desc: '超連結目標網址。',
      },
    ],
  },
]

export function AlertPage() {
  const [liveExampleVisible, setLiveExampleVisible] = useState(false)

  const message = () => {
    alert(c[13][2])
  }

  return (
    <>
      <h2 id="examples">Examples</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        {colors.map((color) => (
          <CAlert key={color} color={color}>
            {c[14](color)}
          </CAlert>
        ))}
      </TestDocCard>

      <h3 id="live-example">Live example</h3>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CAlert
          color="primary"
          dismissible
          visible={liveExampleVisible}
          onClose={() => setLiveExampleVisible(false)}
        >
          {c[14](colors[0])}
        </CAlert>
        <CButton color="primary" onClick={() => setLiveExampleVisible(true)}>
          {c[5]}
        </CButton>
      </TestDocCard>

      <h3 id="link-color">Link color</h3>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        {colors.map((color) => (
          <CAlert key={color} color={color}>
            {c[16](color)}
            <CAlertLink href="#">{c[6]}</CAlertLink>
            {c[7]}
          </CAlert>
        ))}
      </TestDocCard>

      <h3 id="additional-content">Additional content</h3>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CAlert color="success">
          <CAlertHeading as="h4">{c[8]}</CAlertHeading>
          <p>{c[9]}</p>
          <hr />
          <p className="mb-0">{c[10]}</p>
        </CAlert>
      </TestDocCard>

      <h3 id="icons">Icons</h3>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <CAlert color="primary" className="d-flex align-items-center">
          <svg className="flex-shrink-0 me-2" width="24" height="24" viewBox="0 0 512 512">
            {svgRects.map((r, idx) => (
              <rect
                key={idx}
                width="32"
                height={r.height}
                x="240"
                y={r.y}
                fill={c[11]}
                className="ci-primary"
              />
            ))}
            <path fill={c[11]} d={c[12]} className="ci-primary" />
          </svg>
          <div>{c[17]('')}</div>
        </CAlert>
      </TestDocCard>

      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        {iconAlerts.map((item) => (
          <CAlert
            key={item.color}
            color={item.color}
            className="d-flex align-items-center"
          >
            <CIcon icon={item.icon} className="flex-shrink-0 me-2" width={24} height={24} />
            <div>{c[17](item.label)}</div>
          </CAlert>
        ))}
      </TestDocCard>

      <h3 id="solid">Solid</h3>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        {colors.map((color) => (
          <CAlert
            key={color}
            color={color}
            variant="solid"
            className={color === 'light' ? 'text-high-emphasis' : undefined}
          >
            {c[15](color)}
          </CAlert>
        ))}
      </TestDocCard>

      <h3 id="dismissing">Dismissing</h3>
      <TestDocCard code={ex[7][0]} jsxCode={ex[7][0]} pugCode={ex[7][1]}>
        <CAlert color="warning" dismissible onClose={message}>
          <strong>{c[13][0]}</strong> {c[13][1]}
        </CAlert>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default AlertPage
