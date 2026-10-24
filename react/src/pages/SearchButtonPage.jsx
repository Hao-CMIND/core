/**
 * 搜尋按鈕組件文檔與實體驗證頁面 (SearchButtonPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CSearchButton } from '@/coreui/components/CSearchButton.jsx'
import { CBadge } from '@/coreui/components/CBadge.jsx'
import { CFormInput } from '@/coreui/components/CFormInput.jsx'
import { CListGroup } from '@/coreui/components/CListGroup.jsx'
import { CListGroupItem } from '@/coreui/components/CListGroupItem.jsx'
import { CModal } from '@/coreui/components/CModal.jsx'
import { CModalBody } from '@/coreui/components/CModalBody.jsx'
import { CModalHeader } from '@/coreui/components/CModalHeader.jsx'
import { CModalTitle } from '@/coreui/components/CModalTitle.jsx'
import { CAlert } from '@/coreui/components/CAlert.jsx'
import { CCloseButton } from '@/coreui/components/CCloseButton.jsx'
import { COffcanvas } from '@/coreui/components/COffcanvas.jsx'
import { COffcanvasBody } from '@/coreui/components/COffcanvasBody.jsx'
import { COffcanvasHeader } from '@/coreui/components/COffcanvasHeader.jsx'
import { COffcanvasTitle } from '@/coreui/components/COffcanvasTitle.jsx'

const recentItems = [
  'CoreUI components overview',
  'Modal dialog examples',
  'Sidebar navigation customization'
]

const c = [
  'CSearchButton',
  'CBadge',
  'CFormInput',
  'CListGroup',
  'CListGroupItem',
  'CModal',
  'CModalBody',
  'CModalHeader',
  'CModalTitle',
  'CAlert',
  'CCloseButton',
  'COffcanvas',
  'COffcanvasBody',
  'COffcanvasHeader',
  'COffcanvasTitle',
  'Open search dialog',
  'Search',
  'Recent searches',
  'Open',
  'd-flex justify-content-between align-items-center',
  'Open command palette',
  'Command palette',
  ' with click or shortcut.',
  'Open search panel',
  'Search panel',
  'Search in panel',
  'Use this space for filters, recent searches, or command shortcuts.',
  (list, multi = true) =>
    `import React, { useState } from 'react'\nimport {${
      multi ? `\n  ${list.join(',\n  ')},\n` : ` ${list.join(', ')} `
    }} from '@coreui/react'`,
  (name, body, script, isFragment = true) =>
    isFragment
      ? `${script}\n\nexport const ${name} = () => {\n  const [visible, setVisible] = useState(false)\n\n  return (\n    <>\n${body}\n    </>\n  )\n}`
      : `${script}\n\nexport const ${name} = () => {\n  const [count, setCount] = useState(0)\n\n  return (\n${body}\n  )\n}`,
  (name, body, script, isCount = false) =>
    isCount
      ? `${script}\n\nexport const ${name} = () => {\n  const [count, setCount] = useState(0)\n\n  return pug\`\n${body}\n  \`\n}`
      : `${script}\n\nexport const ${name} = () => {\n  const [visible, setVisible] = useState(false)\n\n  return pug\`\n${body}\n  \`\n}`
]

const sc = [
  c[27]([...c.slice(1, 9), c[0]]),
  c[27]([c[9], c[0]], false),
  c[27]([c[10], c[2], ...c.slice(11, 15), c[0]])
]

const s = ['', '']
for (const item of recentItems) {
  s[0] += `\n            <${c[4]}\n              as="button"\n              type="button"\n              className="${c[19]}"\n            >\n              ${item}\n              <${c[1]} color="secondary" shape="rounded-pill">\n                ${c[18]}\n              </${c[1]}>\n            </${c[4]}>`
  s[1] += `\n          ${c[4]}.${c[19].replace(/ /g, '.')}(as="button", type="button")\n            | ${item}\n            ${c[1]}(color="secondary", shape="rounded-pill") ${c[18]}`
}

const ex = [
  [
    `      <${c[0]}\n        onTrigger={() => setVisible(true)}\n        aria-label="${c[15]}"\n        aria-controls="search-button-modal"\n        shortcut="meta+/,ctrl+/"\n      />\n      <${c[5]}\n        visible={visible}\n        onClose={() => setVisible(false)}\n        aria-labelledby="search-button-modal-title"\n      >\n        <${c[7]}>\n          <${c[8]} id="search-button-modal-title" className="w-100">\n            <${c[2]} type="search" placeholder="${c[16]}" aria-label="${c[16]}" />\n          </${c[8]}>\n        </${c[7]}>\n        <${c[6]}>\n          <p className="text-body-secondary small mb-2">${c[17]}</p>\n          <${c[3]} flush>${s[0]}\n          </${c[3]}>\n        </${c[6]}>\n      </${c[5]}>`,
    `    ${c[0]}(\n      onTrigger=() => setVisible(true)\n      aria-label="${c[15]}"\n      aria-controls="search-button-modal"\n      shortcut="meta+/,ctrl+/"\n    )\n    ${c[5]}(\n      visible=visible\n      onClose=() => setVisible(false)\n      aria-labelledby="search-button-modal-title"\n    )\n      ${c[7]}\n        ${c[8]}#search-button-modal-title.w-100\n          ${c[2]}(type="search", placeholder="${c[16]}", aria-label="${c[16]}")\n      ${c[6]}\n        p.text-body-secondary.small.mb-2 ${c[17]}\n        ${c[3]}(flush)${s[1]}`,
    'SearchButtonExample',
    0,
    true
  ],
  [
    `    <div>\n      <${c[0]}\n        placeholder="${c[21]}"\n        shortcut="meta+i,ctrl+i"\n        onTrigger={() => setCount((value) => value + 1)}\n        aria-label="${c[20]}"\n      />\n      <${c[9]} color="info" className="mt-3 mb-0">\n        Triggered {count} {count === 1 ? 'time' : 'times'}${c[22]}\n      </${c[9]}>\n    </div>`,
    `    div\n      ${c[0]}(\n        placeholder="${c[21]}"\n        shortcut="meta+i,ctrl+i"\n        onTrigger=() => setCount((value) => value + 1)\n        aria-label="${c[20]}"\n      )\n      ${c[9]}.mt-3.mb-0(color="info")\n        | Triggered #{count} #{count === 1 ? 'time' : 'times'}${c[22]}`,
    'SearchButtonCustomShortcutExample',
    1,
    false
  ],
  [
    `      <${c[0]}\n        onTrigger={() => setVisible(true)}\n        shortcut="meta+shift+o,ctrl+shift+o"\n        aria-label="${c[23]}"\n        aria-controls="search-button-offcanvas"\n      />\n      <${c[11]}\n        id="search-button-offcanvas"\n        placement="end"\n        visible={visible}\n        onHide={() => setVisible(false)}\n      >\n        <${c[13]}>\n          <${c[14]}>${c[24]}</${c[14]}>\n          <${c[10]} className="text-reset" onClick={() => setVisible(false)} />\n        </${c[13]}>\n        <${c[12]}>\n          <${c[2]}\n            type="search"\n            className="mb-3"\n            placeholder="Search..."\n            aria-label="${c[25]}"\n          />\n          <p className="mb-0">${c[26]}</p>\n        </${c[12]}>\n      </${c[11]}>`,
    `    ${c[0]}(\n      onTrigger=() => setVisible(true)\n      shortcut="meta+shift+o,ctrl+shift+o"\n      aria-label="${c[23]}"\n      aria-controls="search-button-offcanvas"\n    )\n    ${c[11]}#search-button-offcanvas(\n      placement="end"\n      visible=visible\n      onHide=() => setVisible(false)\n    )\n      ${c[13]}\n        ${c[14]} ${c[24]}\n        ${c[10]}.text-reset(onClick=() => setVisible(false))\n      ${c[12]}\n        ${c[2]}.mb-3(type="search", placeholder="Search...", aria-label="${c[25]}")\n        p.mb-0 ${c[26]}`,
    'SearchButtonOffcanvasExample',
    2,
    true
  ]
].map(([h, p, name, i, isFrag]) => [
  c[28](name, h, sc[i], isFrag),
  c[29](name, p, sc[i], !isFrag)
])

// ---- API ----
const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        desc: '停用按鈕，同時不再回應快捷鍵。'
      },
      {
        name: 'icon',
        type: 'ReactNode',
        desc: '自訂搜尋圖示節點；未提供時使用預設放大鏡 SVG 圖示。'
      },
      {
        name: 'placeholder',
        type: 'ReactNode',
        default: "'Search'",
        desc: '按鈕上的提示文字；提供 children 時整個內容被取代，不會顯示。'
      },
      {
        name: 'preventDefault',
        type: 'boolean',
        default: 'true',
        desc: '快捷鍵符合時是否呼叫 event.preventDefault() 阻止瀏覽器預設行為。'
      },
      {
        name: 'shortcut',
        type: 'string',
        default: "'meta+/,ctrl+/'",
        desc: '全域快捷鍵；以逗號分隔多組、以 + 組合按鍵（支援 alt、ctrl、meta、shift 及 cmd、command、option、esc 等別名）。按鈕上顯示的按鍵提示在 macOS 優先採用含 meta 的組合，其他平台優先採用含 ctrl 的組合，找不到則用第一組。在輸入框等可編輯元素中，只有按住 ctrl 或 meta 時才會觸發。'
      },
      {
        name: 'type',
        type: 'string',
        default: "'button'",
        desc: '按鈕原生 HTML type 屬性。'
      }
    ],
    events: [
      {
        name: 'onClick',
        args: '(event: MouseEvent)',
        desc: '點擊按鈕時觸發，隨後立即觸發 onTrigger。'
      },
      {
        name: 'onTrigger',
        desc: '點擊按鈕或按下符合的快捷鍵時觸發，用來開啟搜尋介面。'
      }
    ]
  }
]

export function SearchButtonPage() {
  const [visible1, setVisible1] = useState(false)
  const [count, setCount] = useState(0)
  const [visible3, setVisible3] = useState(false)

  return (
    <>
      <h2 id="basic-example">Basic example</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CSearchButton
          aria-label={c[15]}
          aria-controls="search-button-modal"
          shortcut="meta+/,ctrl+/"
          onTrigger={() => setVisible1(true)}
        />
        <CModal
          visible={visible1}
          onClose={() => setVisible1(false)}
          aria-labelledby="search-button-modal-title"
        >
          <CModalHeader>
            <CModalTitle id="search-button-modal-title" className="w-100">
              <CFormInput type="search" placeholder={c[16]} aria-label={c[16]} />
            </CModalTitle>
          </CModalHeader>
          <CModalBody>
            <p className="text-body-secondary small mb-2">{c[17]}</p>
            <CListGroup flush>
              {recentItems.map((item) => (
                <CListGroupItem
                  key={item}
                  as="button"
                  type="button"
                  className={c[19]}
                >
                  {item}
                  <CBadge color="secondary" shape="rounded-pill">
                    {c[18]}
                  </CBadge>
                </CListGroupItem>
              ))}
            </CListGroup>
          </CModalBody>
        </CModal>
      </TestDocCard>

      <h2 id="custom-shortcut">Custom shortcut</h2>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <div>
          <CSearchButton
            aria-label={c[20]}
            placeholder={c[21]}
            shortcut="meta+i,ctrl+i"
            onTrigger={() => setCount((prev) => prev + 1)}
          />
          <CAlert color="info" className="mt-3 mb-0">
            Triggered {count} {count === 1 ? 'time' : 'times'}{c[22]}
          </CAlert>
        </div>
      </TestDocCard>

      <h2 id="launch-an-offcanvas">Launch an offcanvas</h2>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CSearchButton
          aria-label={c[23]}
          aria-controls="search-button-offcanvas"
          shortcut="meta+shift+o,ctrl+shift+o"
          onTrigger={() => setVisible3(true)}
        />
        <COffcanvas
          id="search-button-offcanvas"
          placement="end"
          visible={visible3}
          onHide={() => setVisible3(false)}
        >
          <COffcanvasHeader>
            <COffcanvasTitle>{c[24]}</COffcanvasTitle>
            <CCloseButton className="text-reset" onClick={() => setVisible3(false)} />
          </COffcanvasHeader>
          <COffcanvasBody>
            <CFormInput
              type="search"
              className="mb-3"
              placeholder="Search..."
              aria-label={c[25]}
            />
            <p className="mb-0">{c[26]}</p>
          </COffcanvasBody>
        </COffcanvas>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default SearchButtonPage
