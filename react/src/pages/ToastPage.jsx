/**
 * 吐司通知組件文檔與實體驗證頁面 (ToastPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useRef, useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CToast } from '@/coreui/components/CToast.jsx'
import { CToastHeader } from '@/coreui/components/CToastHeader.jsx'
import { CToastBody } from '@/coreui/components/CToastBody.jsx'
import { CButton } from '@/coreui/components/CButton.jsx'
import { CToaster } from '@/coreui/components/CToaster.jsx'
import { CToastClose } from '@/coreui/components/CToastClose.jsx'

const c = [
  'CToast',
  'CToastHeader',
  'CToastBody',
  'CToaster',
  'CToastClose',
  'CButton',
  'CoreUI for React.js',
  '7 min ago',
  'Hello, world! This is a toast message.',
  'http://www.w3.org/2000/svg',
  'xMidYMid slice',
  '#007aff',
  'fw-bold me-auto',
  'align-items-center',
  'Send a toast',
  'Take action',
  'Close',
  (toastPad, animAttr = '') => `${toastPad}<${c[0]}${animAttr} autohide={false} visible={true}>
${toastPad}  <${c[1]} closeButton>
${toastPad}    <svg
${toastPad}      className="rounded me-2"
${toastPad}      width="20"
${toastPad}      height="20"
${toastPad}      xmlns="${c[9]}"
${toastPad}      preserveAspectRatio="${c[10]}"
${toastPad}      focusable="false"
${toastPad}      role="img"
${toastPad}    >
${toastPad}      <rect width="100%" height="100%" fill="${c[11]}" />
${toastPad}    </svg>
${toastPad}    <div className="${c[12]}">${c[6]}</div>
${toastPad}    <small>${c[7]}</small>
${toastPad}  </${c[1]}>
${toastPad}  <${c[2]}>${c[8]}</${c[2]}>
${toastPad}</${c[0]}>`,
  (toastPad, animAttr = '') => `${toastPad}${c[0]}(${animAttr ? `${animAttr}, ` : ''}autohide=false, visible=true)
${toastPad}  ${c[1]}(closeButton)
${toastPad}    svg.rounded.me-2(
${toastPad}      width="20",
${toastPad}      height="20",
${toastPad}      xmlns="${c[9]}",
${toastPad}      preserveAspectRatio="${c[10]}",
${toastPad}      focusable="false",
${toastPad}      role="img"
${toastPad}    )
${toastPad}      rect(width="100%", height="100%", fill="${c[11]}")
${toastPad}    div.fw-bold.me-auto ${c[6]}
${toastPad}    small ${c[7]}
${toastPad}  ${c[2]} ${c[8]}`,
  (toastOpenH, closeAttrH = '') => `  <${c[0]} autohide={false} visible={true} className="${toastOpenH}">
    <div className="d-flex">
      <${c[2]}>${c[8]}</${c[2]}>
      <${c[4]} className="me-2 m-auto"${closeAttrH} />
    </div>
  </${c[0]}>`,
  (toastOpenP, closeAttrP = '') => `  ${c[0]}(autohide=false, visible=true, className="${toastOpenP}")
    div.d-flex
      ${c[2]} ${c[8]}
      ${c[4]}.me-2.m-auto${closeAttrP}`,
  (list, reactImports = 'React', extra = '') =>
    `import ${reactImports} from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'${extra ? `\n${extra}` : ''}`,
  (body, script) => `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``,
]

const sc = [
  c[21]([c[0], c[2], c[1]]),
  c[21]([c[5], c[0], c[2], c[3], c[1]], 'React, { useRef, useState }'),
  c[21]([c[0], c[2], c[1], c[3]]),
  c[21]([c[0], c[2], c[4]]),
  c[21]([c[0], c[2], c[5], c[4]]),
]

const s = Array(4).fill('')
s[0] = c[17]('  ')
s[1] = c[18]('  ')
for (let i = 0; i < 2; i++) {
  s[2] += `\n${c[17]('    ')}`
  s[3] += `\n${c[18]('    ')}`
}

const ex = [
  [c[22](c[17]('  ', ' animation={false}'), sc[0]), c[23](c[18]('  ', 'animation=false'), sc[0])],
  [
    `${sc[1]}\n\nexport const Example = () => {\n  const [toast, addToast] = useState()\n  const toaster = useRef(null)\n  const exampleToast = (\n${c[17]('    ')}\n  )\n  return (\n    <>\n      <${c[5]} color="primary" onClick={() => addToast(exampleToast)}>\n        ${c[14]}\n      </${c[5]}>\n      <${c[3]} className="p-3" placement="top-end" push={toast} ref={toaster} />\n    </>\n  )\n}`,
    `${sc[1]}\n\nexport const Example = () => {\n  const [toast, addToast] = useState()\n  const toaster = useRef(null)\n  const exampleToast = pug\`\n${c[18]('    ')}\n  \`\n  return pug\`\n    ${c[5]}(color="primary", onClick=() => addToast(exampleToast))\n      | ${c[14]}\n    ${c[3]}.p-3(placement="top-end", push=toast, ref=toaster)\n  \`\n}`,
  ],
  [c[22](s[0], sc[0]), c[23](s[1], sc[0])],
  [
    c[22](`  <${c[3]} className="position-static">${s[2]}\n  </${c[3]}>`, sc[2]),
    c[23](`  ${c[3]}.position-static${s[3]}`, sc[2]),
  ],
  [c[22](c[19](c[13]), sc[3]), c[23](c[20](c[13]), sc[3])],
  [
    c[22](
      `  <${c[0]} autohide={false} visible={true} className="${c[13]}">\n    <${c[2]}>\n      ${c[8]}\n      <div className="mt-2 pt-2 border-top">\n        <${c[5]} type="button" color="primary" size="sm">\n          ${c[15]}\n        </${c[5]}>\n        <${c[4]} as={${c[5]}} color="secondary" size="sm" className="ms-1">\n          ${c[16]}\n        </${c[4]}>\n      </div>\n    </${c[2]}>\n  </${c[0]}>`,
      sc[4],
    ),
    c[23](
      `  ${c[0]}(autohide=false, visible=true, className="${c[13]}")\n    ${c[2]}\n      | ${c[8]}\n      div.mt-2.pt-2.border-top\n        ${c[5]}(type="button", color="primary", size="sm") ${c[15]}\n        ${c[4]}.ms-1(as=${c[5]}, color="secondary", size="sm") ${c[16]}`,
      sc[4],
    ),
  ],
  [
    c[22](c[19](`text-white ${c[13]}" color="primary`, ' white'), sc[3]),
    c[23](c[20](`text-white ${c[13]}", color="primary`, ', white=true'), sc[3]),
  ],
]

const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'animation',
        type: 'boolean',
        default: 'true',
        desc: '是否套用 CSS 淡入淡出轉場動畫。',
      },
      {
        name: 'autohide',
        type: 'boolean',
        default: 'true',
        desc: '掛載後是否在 delay 毫秒後自動隱藏並觸發 onClose。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂根容器 CSS 類別名稱。',
      },
      {
        name: 'color',
        type: 'string',
        desc: '背景顏色，套用 bg-{color}（如 primary、success 等）。',
      },
      {
        name: 'delay',
        type: 'number',
        default: '5000',
        desc: '自動隱藏前的等待時間（毫秒），僅在 autohide 為 true 時有效。',
      },
      {
        name: 'index',
        type: 'number',
        desc: '多個 Toast 時用來識別的序號。',
      },
      {
        name: 'onClose',
        type: '() => void',
        desc: '關閉時觸發的回呼函式。',
      },
      {
        name: 'onShow',
        type: '() => void',
        desc: '完全顯示後觸發的回呼函式。',
      },
      {
        name: 'visible',
        type: 'boolean',
        default: 'false',
        desc: '切換是否顯示該 Toast。',
      },
    ],
  },
  {
    name: c[1],
    props: [
      {
        name: 'ariaCloseLabel',
        type: 'string',
        default: "'Close'",
        desc: '右側關閉按鈕的 aria-label。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂標題容器 CSS 類別名稱。',
      },
      {
        name: 'closeButton',
        type: 'boolean',
        default: 'false',
        desc: '是否在標題列尾端顯示關閉按鈕。',
      },
    ],
  },
  {
    name: c[2],
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂內容容器 CSS 類別名稱。',
      },
    ],
  },
  {
    name: c[4],
    props: [
      {
        name: 'as',
        type: 'elementType',
        desc: '自訂關閉按鈕的標籤或元件（如 CButton）。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂關閉按鈕 CSS 類別名稱。',
      },
      {
        name: 'white',
        type: 'boolean',
        default: 'false',
        desc: '是否使用白色關閉按鈕樣式。',
      },
    ],
  },
  {
    name: c[3],
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂容器 CSS 類別名稱。',
      },
      {
        name: 'placement',
        type: "'top-start' | 'top-center' | 'top-end' | 'middle-start' | 'middle-center' | 'middle-end' | 'bottom-start' | 'bottom-center' | 'bottom-end'",
        desc: '容器在畫面上的固定位置。',
      },
      {
        name: 'push',
        type: 'ReactNode',
        desc: '推入新的 Toast 元件節點至容器中動態顯示。',
      },
    ],
  },
]

export function ToastPage() {
  const [toast, addToast] = useState(null)
  const toaster = useRef(null)

  const createToast = () => {
    addToast(
      <CToast>
        <CToastHeader closeButton>
          <svg
            className="rounded me-2"
            width="20"
            height="20"
            xmlns={c[9]}
            preserveAspectRatio={c[10]}
            focusable="false"
            role="img"
          >
            <rect width="100%" height="100%" fill={c[11]} />
          </svg>
          <div className={c[12]}>{c[6]}</div>
          <small>{c[7]}</small>
        </CToastHeader>
        <CToastBody>{c[8]}</CToastBody>
      </CToast>,
    )
  }

  return (
    <>
      <h2 id="examples">Examples</h2>
      <h3 id="basic">Basic</h3>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CToast animation={false} autohide={false} visible={true}>
          <CToastHeader closeButton>
            <svg
              className="rounded me-2"
              width="20"
              height="20"
              xmlns={c[9]}
              preserveAspectRatio={c[10]}
              focusable="false"
              role="img"
            >
              <rect width="100%" height="100%" fill={c[11]} />
            </svg>
            <div className={c[12]}>{c[6]}</div>
            <small>{c[7]}</small>
          </CToastHeader>
          <CToastBody>{c[8]}</CToastBody>
        </CToast>
      </TestDocCard>

      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CButton color="primary" onClick={createToast}>
          {c[14]}
        </CButton>
        <CToaster className="p-3" placement="top-end" push={toast} ref={toaster} />
      </TestDocCard>

      <h3 id="translucent">Translucent</h3>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CToast autohide={false} visible={true}>
          <CToastHeader closeButton>
            <svg
              className="rounded me-2"
              width="20"
              height="20"
              xmlns={c[9]}
              preserveAspectRatio={c[10]}
              focusable="false"
              role="img"
            >
              <rect width="100%" height="100%" fill={c[11]} />
            </svg>
            <div className={c[12]}>{c[6]}</div>
            <small>{c[7]}</small>
          </CToastHeader>
          <CToastBody>{c[8]}</CToastBody>
        </CToast>
      </TestDocCard>

      <h3 id="stacking">Stacking</h3>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CToaster className="position-static">
          {[1, 2].map((n) => (
            <CToast key={n} autohide={false} visible={true}>
              <CToastHeader closeButton>
                <svg
                  className="rounded me-2"
                  width="20"
                  height="20"
                  xmlns={c[9]}
                  preserveAspectRatio={c[10]}
                  focusable="false"
                  role="img"
                >
                  <rect width="100%" height="100%" fill={c[11]} />
                </svg>
                <div className={c[12]}>{c[6]}</div>
                <small>{c[7]}</small>
              </CToastHeader>
              <CToastBody>{c[8]}</CToastBody>
            </CToast>
          ))}
        </CToaster>
      </TestDocCard>

      <h3 id="custom-content">Custom content</h3>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <CToast autohide={false} visible={true} className={c[13]}>
          <div className="d-flex">
            <CToastBody>{c[8]}</CToastBody>
            <CToastClose className="me-2 m-auto" />
          </div>
        </CToast>
      </TestDocCard>

      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        <CToast autohide={false} visible={true} className={c[13]}>
          <CToastBody>
            {c[8]}
            <div className="mt-2 pt-2 border-top">
              <CButton type="button" color="primary" size="sm">
                {c[15]}
              </CButton>
              <CToastClose as={CButton} color="secondary" size="sm" className="ms-1">
                {c[16]}
              </CToastClose>
            </div>
          </CToastBody>
        </CToast>
      </TestDocCard>

      <h3 id="color-schemes">Color schemes</h3>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        <CToast autohide={false} visible={true} color="primary" className={`text-white ${c[13]}`}>
          <div className="d-flex">
            <CToastBody>{c[8]}</CToastBody>
            <CToastClose className="me-2 m-auto" white />
          </div>
        </CToast>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default ToastPage
