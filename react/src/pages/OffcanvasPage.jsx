/**
 * 側邊滑出面板組件文檔與實體驗證頁面 (OffcanvasPage)
 * 遵循規範：變數去重 c 表、雙語法切換 TestDocCard (JSX / PUG)、TOC 錨點與 ApiTable
 */
import React, { useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { COffcanvas } from '@/coreui/components/COffcanvas.jsx'
import { COffcanvasHeader } from '@/coreui/components/COffcanvasHeader.jsx'
import { COffcanvasTitle } from '@/coreui/components/COffcanvasTitle.jsx'
import { COffcanvasBody } from '@/coreui/components/COffcanvasBody.jsx'
import { CCloseButton } from '@/coreui/components/CCloseButton.jsx'
import { CButton } from '@/coreui/components/CButton.jsx'
import { CAlert } from '@/coreui/components/CAlert.jsx'

const c = [
  'COffcanvas',
  'COffcanvasHeader',
  'COffcanvasTitle',
  'CCloseButton',
  'COffcanvasBody',
  'CButton',
  'CAlert',
  'Offcanvas',
  'Responsive offcanvas',
  'Toggle offcanvas',
  'Try scrolling the rest of the page to see this option in action.',
  'I will not close if you click outside of me.',
  'Resize your browser to show the responsive offcanvas toggle.',
  ['This is content within an ', '.offcanvas-lg'],
  'Content for the offcanvas goes here. You can place just about any React component or custom elements here.',
  (list, reactImports = 'React, { useState }') =>
    `import ${reactImports} from 'react'\nimport {\n  ${list.join(',\n  ')},\n} from '@coreui/react'`,
]

const baseComp = [c[3], c[0], c[4], c[1], c[2]]
const btnComp = [c[5], ...baseComp]

const sc = [
  c[15](baseComp, 'React'),
  c[15](btnComp),
  c[15](btnComp),
  c[15](btnComp),
  c[15](btnComp),
  c[15](baseComp, 'React'),
  c[15]([c[6], ...btnComp]),
  c[15](btnComp),
  c[15](btnComp),
  c[15](btnComp),
]

const ex = [
  // 0: offcanvas-components
  [
    `${sc[0]}\n\nexport const Example = () => (\n  <${c[0]} backdrop={false} placement="start" scroll visible={true}>\n    <${c[1]}>\n      <${c[2]}>${c[7]}</${c[2]}>\n      <${c[3]} className="text-reset" />\n    </${c[1]}>\n    <${c[4]}>\n      ${c[14]}\n    </${c[4]}>\n  </${c[0]}>\n)`,
    `${sc[0]}\n\nexport const Example = () => pug\`\n  ${c[0]}(backdrop=false, placement="start", scroll, visible=true)\n    ${c[1]}\n      ${c[2]} ${c[7]}\n      ${c[3]}.text-reset\n    ${c[4]}\n      | ${c[14]}\n\``,
  ],
  // 1: live-demo
  [
    `${sc[1]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return (\n    <>\n      <${c[5]} color="primary" onClick={() => setVisible(true)}>\n        ${c[9]}\n      </${c[5]}>\n      <${c[0]} placement="start" visible={visible} onHide={() => setVisible(false)}>\n        <${c[1]}>\n          <${c[2]}>${c[7]}</${c[2]}>\n          <${c[3]} className="text-reset" onClick={() => setVisible(false)} />\n        </${c[1]}>\n        <${c[4]}>\n          ${c[14]}\n        </${c[4]}>\n      </${c[0]}>\n    </>\n  )\n}`,
    `${sc[1]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return pug\`\n    ${c[5]}(color="primary", onClick=() => setVisible(true)) ${c[9]}\n    ${c[0]}(placement="start", visible=visible, onHide=() => setVisible(false))\n      ${c[1]}\n        ${c[2]} ${c[7]}\n        ${c[3]}.text-reset(onClick=() => setVisible(false))\n      ${c[4]}\n        | ${c[14]}\n  \`\n}`,
  ],
  // 2: body-scrolling
  [
    `${sc[2]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return (\n    <>\n      <${c[5]} color="primary" onClick={() => setVisible(true)}>\n        Enable body scrolling\n      </${c[5]}>\n      <${c[0]} backdrop={false} placement="start" scroll={true} visible={visible} onHide={() => setVisible(false)}>\n        <${c[1]}>\n          <${c[2]}>Offcanvas with body scrolling</${c[2]}>\n          <${c[3]} className="text-reset" onClick={() => setVisible(false)} />\n        </${c[1]}>\n        <${c[4]}>\n          <p>${c[10]}</p>\n        </${c[4]}>\n      </${c[0]}>\n    </>\n  )\n}`,
    `${sc[2]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return pug\`\n    ${c[5]}(color="primary", onClick=() => setVisible(true)) Enable body scrolling\n    ${c[0]}(backdrop=false, placement="start", scroll=true, visible=visible, onHide=() => setVisible(false))\n      ${c[1]}\n        ${c[2]} Offcanvas with body scrolling\n        ${c[3]}.text-reset(onClick=() => setVisible(false))\n      ${c[4]}\n        p ${c[10]}\n  \`\n}`,
  ],
  // 3: body-scrolling-and-backdrop
  [
    `${sc[3]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return (\n    <>\n      <${c[5]} color="primary" onClick={() => setVisible(true)}>\n        Enable both scrolling & backdrop\n      </${c[5]}>\n      <${c[0]} placement="start" scroll={true} visible={visible} onHide={() => setVisible(false)}>\n        <${c[1]}>\n          <${c[2]}>Backdrop with scrolling</${c[2]}>\n          <${c[3]} className="text-reset" onClick={() => setVisible(false)} />\n        </${c[1]}>\n        <${c[4]}>\n          <p>${c[10]}</p>\n        </${c[4]}>\n      </${c[0]}>\n    </>\n  )\n}`,
    `${sc[3]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return pug\`\n    ${c[5]}(color="primary", onClick=() => setVisible(true)) Enable both scrolling & backdrop\n    ${c[0]}(placement="start", scroll=true, visible=visible, onHide=() => setVisible(false))\n      ${c[1]}\n        ${c[2]} Backdrop with scrolling\n        ${c[3]}.text-reset(onClick=() => setVisible(false))\n      ${c[4]}\n        p ${c[10]}\n  \`\n}`,
  ],
  // 4: static-backdrop
  [
    `${sc[4]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return (\n    <>\n      <${c[5]} color="primary" onClick={() => setVisible(true)}>\n        Toggle static offcanvas\n      </${c[5]}>\n      <${c[0]} backdrop="static" placement="start" visible={visible} onHide={() => setVisible(false)}>\n        <${c[1]}>\n          <${c[2]}>Backdrop with scrolling</${c[2]}>\n          <${c[3]} className="text-reset" onClick={() => setVisible(false)} />\n        </${c[1]}>\n        <${c[4]}>\n          <p>${c[11]}</p>\n        </${c[4]}>\n      </${c[0]}>\n    </>\n  )\n}`,
    `${sc[4]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return pug\`\n    ${c[5]}(color="primary", onClick=() => setVisible(true)) Toggle static offcanvas\n    ${c[0]}(backdrop="static", placement="start", visible=visible, onHide=() => setVisible(false))\n      ${c[1]}\n        ${c[2]} Backdrop with scrolling\n        ${c[3]}.text-reset(onClick=() => setVisible(false))\n      ${c[4]}\n        p ${c[11]}\n  \`\n}`,
  ],
  // 5: dark-offcanvas
  [
    `${sc[5]}\n\nexport const Example = () => (\n  <${c[0]} backdrop={false} dark placement="start" scroll visible={true}>\n    <${c[1]}>\n      <${c[2]}>${c[7]}</${c[2]}>\n      <${c[3]} className="text-reset" />\n    </${c[1]}>\n    <${c[4]}>\n      ${c[14]}\n    </${c[4]}>\n  </${c[0]}>\n)`,
    `${sc[5]}\n\nexport const Example = () => pug\`\n  ${c[0]}(backdrop=false, dark, placement="start", scroll, visible=true)\n    ${c[1]}\n      ${c[2]} ${c[7]}\n      ${c[3]}.text-reset\n    ${c[4]}\n      | ${c[14]}\n\``,
  ],
  // 6: responsive
  [
    `${sc[6]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return (\n    <>\n      <${c[5]} color="primary" className="d-lg-none" onClick={() => setVisible(true)}>\n        ${c[9]}\n      </${c[5]}>\n      <${c[6]} className="d-none d-lg-block" color="info">\n        ${c[12]}\n      </${c[6]}>\n      <${c[0]} backdrop="static" placement="start" responsive="lg" visible={visible} onHide={() => setVisible(false)}>\n        <${c[1]}>\n          <${c[2]}>${c[8]}</${c[2]}>\n          <${c[3]} className="text-reset" onClick={() => setVisible(false)} />\n        </${c[1]}>\n        <${c[4]}>\n          <p>\n            ${c[13][0]}<code>${c[13][1]}</code>.\n          </p>\n        </${c[4]}>\n      </${c[0]}>\n    </>\n  )\n}`,
    `${sc[6]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return pug\`\n    ${c[5]}.d-lg-none(color="primary", onClick=() => setVisible(true)) ${c[9]}\n    ${c[6]}.d-none.d-lg-block(color="info") ${c[12]}\n    ${c[0]}(backdrop="static", placement="start", responsive="lg", visible=visible, onHide=() => setVisible(false))\n      ${c[1]}\n        ${c[2]} ${c[8]}\n        ${c[3]}.text-reset(onClick=() => setVisible(false))\n      ${c[4]}\n        p\n          | ${c[13][0]}\n          code ${c[13][1]}\n          | .\n  \`\n}`,
  ],
  // 7: placement top
  [
    `${sc[7]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return (\n    <>\n      <${c[5]} color="primary" onClick={() => setVisible(true)}>\n        Toggle top offcanvas\n      </${c[5]}>\n      <${c[0]} placement="top" visible={visible} onHide={() => setVisible(false)}>\n        <${c[1]}>\n          <${c[2]}>${c[7]}</${c[2]}>\n          <${c[3]} className="text-reset" onClick={() => setVisible(false)} />\n        </${c[1]}>\n        <${c[4]}>\n          ${c[14]}\n        </${c[4]}>\n      </${c[0]}>\n    </>\n  )\n}`,
    `${sc[7]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return pug\`\n    ${c[5]}(color="primary", onClick=() => setVisible(true)) Toggle top offcanvas\n    ${c[0]}(placement="top", visible=visible, onHide=() => setVisible(false))\n      ${c[1]}\n        ${c[2]} ${c[7]}\n        ${c[3]}.text-reset(onClick=() => setVisible(false))\n      ${c[4]}\n        | ${c[14]}\n  \`\n}`,
  ],
  // 8: placement end / right
  [
    `${sc[8]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return (\n    <>\n      <${c[5]} color="primary" onClick={() => setVisible(true)}>\n        Toggle right offcanvas\n      </${c[5]}>\n      <${c[0]} placement="end" visible={visible} onHide={() => setVisible(false)}>\n        <${c[1]}>\n          <${c[2]}>${c[7]}</${c[2]}>\n          <${c[3]} className="text-reset" onClick={() => setVisible(false)} />\n        </${c[1]}>\n        <${c[4]}>\n          ${c[14]}\n        </${c[4]}>\n      </${c[0]}>\n    </>\n  )\n}`,
    `${sc[8]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return pug\`\n    ${c[5]}(color="primary", onClick=() => setVisible(true)) Toggle right offcanvas\n    ${c[0]}(placement="end", visible=visible, onHide=() => setVisible(false))\n      ${c[1]}\n        ${c[2]} ${c[7]}\n        ${c[3]}.text-reset(onClick=() => setVisible(false))\n      ${c[4]}\n        | ${c[14]}\n  \`\n}`,
  ],
  // 9: placement bottom
  [
    `${sc[9]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return (\n    <>\n      <${c[5]} color="primary" onClick={() => setVisible(true)}>\n        Toggle bottom offcanvas\n      </${c[5]}>\n      <${c[0]} placement="bottom" visible={visible} onHide={() => setVisible(false)}>\n        <${c[1]}>\n          <${c[2]}>${c[7]}</${c[2]}>\n          <${c[3]} className="text-reset" onClick={() => setVisible(false)} />\n        </${c[1]}>\n        <${c[4]}>\n          ${c[14]}\n        </${c[4]}>\n      </${c[0]}>\n    </>\n  )\n}`,
    `${sc[9]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return pug\`\n    ${c[5]}(color="primary", onClick=() => setVisible(true)) Toggle bottom offcanvas\n    ${c[0]}(placement="bottom", visible=visible, onHide=() => setVisible(false))\n      ${c[1]}\n        ${c[2]} ${c[7]}\n        ${c[3]}.text-reset(onClick=() => setVisible(false))\n      ${c[4]}\n        | ${c[14]}\n  \`\n}`,
  ],
]

const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'backdrop',
        type: "boolean | 'static'",
        default: 'true',
        desc: "是否顯示背景遮罩；設為 'static' 時仍顯示遮罩，但點擊遮罩不會關閉；設為 false 則不顯示遮罩。",
      },
      {
        name: 'children',
        type: 'ReactNode',
        desc: '側邊面板內部內容，通常包含 COffcanvasHeader 與 COffcanvasBody。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '套用於最外層 .offcanvas 元素的自訂 CSS 類別名稱。',
      },
      {
        name: 'dark',
        type: 'boolean',
        default: 'false',
        desc: '為 offcanvas 加上深色主題樣式。',
      },
      {
        name: 'keyboard',
        type: 'boolean',
        default: 'true',
        desc: '按 Esc 鍵是否關閉側邊面板。',
      },
      {
        name: 'onHide',
        type: '() => void',
        desc: '開始關閉面板時觸發的回呼函式。',
      },
      {
        name: 'onShow',
        type: '() => void',
        desc: '開始展開面板時觸發的回呼函式。',
      },
      {
        name: 'placement',
        type: "'start' | 'end' | 'top' | 'bottom'",
        default: "'start'",
        desc: '面板滑出的方向位置，分別代表左側、右側、上方或下方。',
      },
      {
        name: 'portal',
        type: 'boolean',
        default: 'false',
        desc: '是否透過 React Portal 將面板渲染至 document.body。',
      },
      {
        name: 'responsive',
        type: "boolean | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'",
        default: 'true',
        desc: 'true 時恆為側邊面板；字串則在該斷點以上變為一般內嵌流式內容。',
      },
      {
        name: 'scroll',
        type: 'boolean',
        default: 'false',
        desc: '面板展開期間是否允許頁面 body 捲動。預設為 false 會鎖定 body 捲動。',
      },
      {
        name: 'visible',
        type: 'boolean',
        default: 'false',
        desc: '控制面板是否展開。變更時會觸發展開或收合動畫。',
      },
    ],
  },
  {
    name: c[1],
    props: [
      {
        name: 'children',
        type: 'ReactNode',
        desc: '側邊面板頁首內容，通常包含 COffcanvasTitle 與 CCloseButton。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '套用於 .offcanvas-header 的自訂 CSS 類別名稱。',
      },
    ],
  },
  {
    name: c[2],
    props: [
      {
        name: 'children',
        type: 'ReactNode',
        desc: '面板標題文字內容。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '套用於 .offcanvas-title 的自訂 CSS 類別名稱。',
      },
    ],
  },
  {
    name: c[4],
    props: [
      {
        name: 'children',
        type: 'ReactNode',
        desc: '側邊面板主體內容。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '套用於 .offcanvas-body 的自訂 CSS 類別名稱。',
      },
    ],
  },
]

export function OffcanvasPage() {
  const [visibleLive, setVisibleLive] = useState(false)
  const [visibleScrolling, setVisibleScrolling] = useState(false)
  const [visibleBoth, setVisibleBoth] = useState(false)
  const [visibleStatic, setVisibleStatic] = useState(false)
  const [visibleResponsive, setVisibleResponsive] = useState(false)
  const [visibleTop, setVisibleTop] = useState(false)
  const [visibleEnd, setVisibleEnd] = useState(false)
  const [visibleBottom, setVisibleBottom] = useState(false)

  return (
    <>
      <h2 id="examples">Examples</h2>

      <h3 id="offcanvas-components">Offcanvas components</h3>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <div
          className="bg-light border rounded overflow-hidden"
          style={{ position: 'relative', height: '20rem', transform: 'translate(0)' }}
        >
          <COffcanvas backdrop={false} placement="start" scroll portal={false} visible={true}>
            <COffcanvasHeader>
              <COffcanvasTitle>{c[7]}</COffcanvasTitle>
              <CCloseButton className="text-reset" />
            </COffcanvasHeader>
            <COffcanvasBody>{c[14]}</COffcanvasBody>
          </COffcanvas>
        </div>
      </TestDocCard>

      <h3 id="live-demo">Live demo</h3>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CButton color="primary" onClick={() => setVisibleLive(true)}>
          {c[9]}
        </CButton>
        <COffcanvas
          placement="start"
          visible={visibleLive}
          onHide={() => setVisibleLive(false)}
        >
          <COffcanvasHeader>
            <COffcanvasTitle>{c[7]}</COffcanvasTitle>
            <CCloseButton className="text-reset" onClick={() => setVisibleLive(false)} />
          </COffcanvasHeader>
          <COffcanvasBody>{c[14]}</COffcanvasBody>
        </COffcanvas>
      </TestDocCard>

      <h3 id="body-scrolling">Body scrolling</h3>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CButton color="primary" onClick={() => setVisibleScrolling(true)}>
          Enable body scrolling
        </CButton>
        <COffcanvas
          backdrop={false}
          placement="start"
          scroll={true}
          visible={visibleScrolling}
          onHide={() => setVisibleScrolling(false)}
        >
          <COffcanvasHeader>
            <COffcanvasTitle>Offcanvas with body scrolling</COffcanvasTitle>
            <CCloseButton className="text-reset" onClick={() => setVisibleScrolling(false)} />
          </COffcanvasHeader>
          <COffcanvasBody>
            <p>{c[10]}</p>
          </COffcanvasBody>
        </COffcanvas>
      </TestDocCard>

      <h3 id="body-scrolling-and-backdrop">Body scrolling and backdrop</h3>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CButton color="primary" onClick={() => setVisibleBoth(true)}>
          Enable both scrolling &amp; backdrop
        </CButton>
        <COffcanvas
          placement="start"
          scroll={true}
          visible={visibleBoth}
          onHide={() => setVisibleBoth(false)}
        >
          <COffcanvasHeader>
            <COffcanvasTitle>Backdrop with scrolling</COffcanvasTitle>
            <CCloseButton className="text-reset" onClick={() => setVisibleBoth(false)} />
          </COffcanvasHeader>
          <COffcanvasBody>
            <p>{c[10]}</p>
          </COffcanvasBody>
        </COffcanvas>
      </TestDocCard>

      <h3 id="static-backdrop">Static backdrop</h3>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <CButton color="primary" onClick={() => setVisibleStatic(true)}>
          Toggle static offcanvas
        </CButton>
        <COffcanvas
          backdrop="static"
          placement="start"
          visible={visibleStatic}
          onHide={() => setVisibleStatic(false)}
        >
          <COffcanvasHeader>
            <COffcanvasTitle>Backdrop with scrolling</COffcanvasTitle>
            <CCloseButton className="text-reset" onClick={() => setVisibleStatic(false)} />
          </COffcanvasHeader>
          <COffcanvasBody>
            <p>{c[11]}</p>
          </COffcanvasBody>
        </COffcanvas>
      </TestDocCard>

      <h2 id="dark-offcanvas">Dark offcanvas</h2>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        <div
          className="bg-body-secondary border rounded overflow-hidden"
          style={{ position: 'relative', height: '20rem', transform: 'translate(0)' }}
        >
          <COffcanvas backdrop={false} dark placement="start" scroll portal={false} visible={true}>
            <COffcanvasHeader>
              <COffcanvasTitle>{c[7]}</COffcanvasTitle>
              <CCloseButton className="text-reset" />
            </COffcanvasHeader>
            <COffcanvasBody>{c[14]}</COffcanvasBody>
          </COffcanvas>
        </div>
      </TestDocCard>

      <h2 id="responsive">Responsive</h2>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        <CButton color="primary" className="d-lg-none" onClick={() => setVisibleResponsive(true)}>
          {c[9]}
        </CButton>
        <CAlert className="d-none d-lg-block" color="info">
          {c[12]}
        </CAlert>
        <COffcanvas
          backdrop="static"
          placement="start"
          responsive="lg"
          visible={visibleResponsive}
          onHide={() => setVisibleResponsive(false)}
        >
          <COffcanvasHeader>
            <COffcanvasTitle>{c[8]}</COffcanvasTitle>
            <CCloseButton className="text-reset" onClick={() => setVisibleResponsive(false)} />
          </COffcanvasHeader>
          <COffcanvasBody>
            <p>
              {c[13][0]}<code>{c[13][1]}</code>.
            </p>
          </COffcanvasBody>
        </COffcanvas>
      </TestDocCard>

      <h2 id="placement">Placement</h2>
      <TestDocCard code={ex[7][0]} jsxCode={ex[7][0]} pugCode={ex[7][1]}>
        <CButton color="primary" onClick={() => setVisibleTop(true)}>
          Toggle top offcanvas
        </CButton>
        <COffcanvas
          placement="top"
          visible={visibleTop}
          onHide={() => setVisibleTop(false)}
        >
          <COffcanvasHeader>
            <COffcanvasTitle>{c[7]}</COffcanvasTitle>
            <CCloseButton className="text-reset" onClick={() => setVisibleTop(false)} />
          </COffcanvasHeader>
          <COffcanvasBody>{c[14]}</COffcanvasBody>
        </COffcanvas>
      </TestDocCard>

      <TestDocCard code={ex[8][0]} jsxCode={ex[8][0]} pugCode={ex[8][1]}>
        <CButton color="primary" onClick={() => setVisibleEnd(true)}>
          Toggle right offcanvas
        </CButton>
        <COffcanvas
          placement="end"
          visible={visibleEnd}
          onHide={() => setVisibleEnd(false)}
        >
          <COffcanvasHeader>
            <COffcanvasTitle>{c[7]}</COffcanvasTitle>
            <CCloseButton className="text-reset" onClick={() => setVisibleEnd(false)} />
          </COffcanvasHeader>
          <COffcanvasBody>{c[14]}</COffcanvasBody>
        </COffcanvas>
      </TestDocCard>

      <TestDocCard code={ex[9][0]} jsxCode={ex[9][0]} pugCode={ex[9][1]}>
        <CButton color="primary" onClick={() => setVisibleBottom(true)}>
          Toggle bottom offcanvas
        </CButton>
        <COffcanvas
          placement="bottom"
          visible={visibleBottom}
          onHide={() => setVisibleBottom(false)}
        >
          <COffcanvasHeader>
            <COffcanvasTitle>{c[7]}</COffcanvasTitle>
            <CCloseButton className="text-reset" onClick={() => setVisibleBottom(false)} />
          </COffcanvasHeader>
          <COffcanvasBody>{c[14]}</COffcanvasBody>
        </COffcanvas>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default OffcanvasPage
