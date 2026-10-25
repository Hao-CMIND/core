/**
 * 下拉選單組件文檔與實體驗證頁面 (DropdownPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CDropdown } from '@/coreui/components/CDropdown.jsx'
import { CDropdownToggle } from '@/coreui/components/CDropdownToggle.jsx'
import { CDropdownMenu } from '@/coreui/components/CDropdownMenu.jsx'
import { CDropdownItem } from '@/coreui/components/CDropdownItem.jsx'
import { CDropdownDivider } from '@/coreui/components/CDropdownDivider.jsx'
import { CDropdownHeader } from '@/coreui/components/CDropdownHeader.jsx'
import { CButton } from '@/coreui/components/CButton.jsx'
import { CNavbar } from '@/coreui/components/CNavbar.jsx'
import { CContainer } from '@/coreui/components/CContainer.jsx'
import { CNavbarBrand } from '@/coreui/components/CNavbarBrand.jsx'
import { CNavbarNav } from '@/coreui/components/CNavbarNav.jsx'
import { CButtonGroup } from '@/coreui/components/CButtonGroup.jsx'
import { CForm } from '@/coreui/components/CForm.jsx'
import { CFormLabel } from '@/coreui/components/CFormLabel.jsx'
import { CFormInput } from '@/coreui/components/CFormInput.jsx'
import { CFormCheck } from '@/coreui/components/CFormCheck.jsx'

const items = ['Action', 'Another action', 'Something else here']
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'danger']

const sizes = [
  { size: 'lg', label: 'Large' },
  { size: 'sm', label: 'Small' },
]

const directions = [
  { id: 'centered', title: 'Centered', dir: 'center', label: 'Centered dropdown', scIdx: 3 },
  {
    id: 'dropup',
    title: 'Dropup',
    dir: 'dropup',
    label: 'Dropup',
    splitBtn: 'Split dropup',
    scIdx: 2,
  },
  {
    id: 'dropup-centered',
    title: 'Dropup centered',
    dir: 'dropup-center',
    label: 'Centered dropup',
    scIdx: 3,
  },
  {
    id: 'dropend',
    title: 'Dropend',
    dir: 'dropend',
    label: 'Dropend',
    splitBtn: 'Split dropend',
    splitLabel: 'Toggle Dropend',
    scIdx: 2,
  },
  {
    id: 'dropstart',
    title: 'Dropstart',
    dir: 'dropstart',
    label: 'Dropstart',
    splitStart: 'Split dropstart',
    splitLabel: 'Toggle Dropstart',
    scIdx: 5,
  },
]

const alignments = [
  {
    align: { lg: 'end' },
    attr: "{{ lg: 'end' }}",
    label: 'Left-aligned but right aligned when large screen',
  },
  {
    align: { xs: 'end', lg: 'start' },
    attr: "{{ xs: 'end', lg: 'start' }}",
    label: 'Right-aligned but left aligned when large screen',
  },
]

const formFields = [
  {
    id: 'exampleDropdownFormEmail1',
    label: 'Email address',
    type: 'email',
    placeholder: 'email@example.com',
  },
  {
    id: 'exampleDropdownFormPassword1',
    label: 'Password',
    type: 'password',
    placeholder: 'Password',
  },
]

const formLinks = ['New around here? Sign up', 'Forgot password?']

const autoCloseItems = [
  { label: 'Default dropdown', hAttr: '', pAttr: '' },
  {
    label: 'Clickable inside',
    val: 'inside',
    hAttr: ' autoClose="inside"',
    pAttr: '(autoClose="inside")',
  },
  {
    label: 'Clickable outside',
    val: 'outside',
    hAttr: ' autoClose="outside"',
    pAttr: '(autoClose="outside")',
  },
  {
    label: 'Manual close',
    val: false,
    hAttr: ' autoClose={false}',
    pAttr: '(autoClose=false)',
  },
]

const c = [
  'CDropdown',
  'CDropdownToggle',
  'CDropdownMenu',
  'CDropdownItem',
  'CDropdownDivider',
  'CButton',
  'CNavbar',
  'CContainer',
  'CNavbarBrand',
  'CNavbarNav',
  'CButtonGroup',
  'CDropdownHeader',
  'CForm',
  'CFormLabel',
  'CFormInput',
  'CFormCheck',
  'Dropdown Button',
  'Separated link',
  'Dropdown header',
  "Some example text that's free-flowing within the dropdown menu.",
  'And this is more example text.',
  (list, multiline = false) =>
    `import React from 'react'\nimport {${multiline ? `\n  ${list.join(',\n  ')},\n` : ` ${list.join(', ')} `}} from '@coreui/react'`,
  (body, script, isFragment = false) =>
    isFragment
      ? `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``,
  (itemsStr, div = false, pad = '    ', attr = '') =>
    `${pad}<${c[2]}${attr}>${itemsStr}${div ? `\n${pad}  <${c[4]} />\n${pad}  <${c[3]} href="#">${c[17]}</${c[3]}>` : ''}\n${pad}</${c[2]}>`,
  (itemsStr, div = false, pad = '    ', attr = '') =>
    `${pad}${c[2]}${attr}${itemsStr}${div ? `\n${pad}  ${c[4]}\n${pad}  ${c[3]}(href="#") ${c[17]}` : ''}`,
]

const sc = [
  c[21]([c[0], c[1], c[2], c[3]]),
  c[21]([c[0], c[5], c[1], c[2], c[3]]),
  c[21]([c[0], c[1], c[2], c[3], c[4], c[5]], true),
  c[21]([c[0], c[1], c[2], c[3], c[4]], true),
  c[21]([c[6], c[7], c[8], c[9], c[0], c[1], c[2], c[3], c[4]], true),
  c[21]([c[0], c[1], c[2], c[3], c[4], c[10], c[5]], true),
  c[21]([c[11], c[3]]),
  c[21]([c[3], c[4]]),
  c[21]([]),
  c[21]([c[12], c[13], c[14], c[15], c[5], c[4], c[3]], true),
  c[21]([c[0], c[1], c[2], c[3], c[5]]),
]

const s = Array(14).fill('')

for (const [idx, t] of items.entries()) {
  s[0] += `\n    <${c[3]} href="#">${t}</${c[3]}>`
  s[1] += `\n    ${c[3]}(href="#") ${t}`
  s[2] += `\n      <${c[3]} href="#">${t}</${c[3]}>`
  s[3] += `\n      ${c[3]}(href="#") ${t}`
  s[4] += `\n        <${c[3]} href="#">${t}</${c[3]}>`
  s[5] += `\n        ${c[3]}(href="#") ${t}`
  s[6] += `\n            <${c[3]} href="#">${t}</${c[3]}>`
  s[7] += `\n            ${c[3]}(href="#") ${t}`
  if (idx < 2) {
    s[8] += `\n    <${c[3]} href="#">${t}</${c[3]}>`
    s[9] += `\n    ${c[3]}(href="#") ${t}`
  }
}

for (const f of formFields) {
  s[10] += `\n      <div className="mb-3">\n        <${c[13]} htmlFor="${f.id}">${f.label}</${c[13]}>\n        <${c[14]} id="${f.id}" type="${f.type}" placeholder="${f.placeholder}" />\n      </div>`
  s[11] += `\n      div.mb-3\n        ${c[13]}(htmlFor="${f.id}") ${f.label}\n        ${c[14]}#${f.id}(type="${f.type}" placeholder="${f.placeholder}")`
}

for (const ac of autoCloseItems) {
  s[12] += `\n    <${c[0]}${ac.hAttr}>\n      <${c[1]} color="secondary">${ac.label}</${c[1]}>\n${c[24](s[4], false, '      ')}\n    </${c[0]}>`
  s[13] += `\n    ${c[0]}${ac.pAttr}\n      ${c[1]}(color="secondary") ${ac.label}\n${c[25](s[5], false, '      ')}`
}

const ex = [
  [
    `  <${c[0]}>\n    <${c[1]} color="primary">${c[16]}</${c[1]}>\n${c[24](s[2])}\n  </${c[0]}>`,
    `  ${c[0]}\n    ${c[1]}(color="primary") ${c[16]}\n${c[25](s[3])}`,
    0,
  ],
  [
    `  <${c[0]} color="secondary">\n    <${c[1]} as="a" color="primary">${c[16]}</${c[1]}>\n${c[24](s[2])}\n  </${c[0]}>`,
    `  ${c[0]}(color="secondary")\n    ${c[1]}(as="a", color="primary") ${c[16]}\n${c[25](s[3])}`,
    0,
  ],
  [
    `  {['primary', 'secondary', 'success', 'info', 'warning', 'danger'].map((item) => (\n    <${c[0]} key={item} color={item} variant="btn-group">\n      <${c[1]} color={item}>{item}</${c[1]}>\n${c[24](s[4], false, '      ')}\n    </${c[0]}>\n  ))}`,
    `  each item in ['primary', 'secondary', 'success', 'info', 'warning', 'danger']\n    ${c[0]}(key=item, color=item, variant="btn-group")\n      ${c[1]}(color=item) #{item}\n${c[25](s[5], false, '      ')}`,
    0,
    true,
  ],
  [
    `  {['primary', 'secondary', 'success', 'info', 'warning', 'danger'].map((item) => (\n    <${c[0]} key={item} color={item} variant="btn-group">\n      <${c[5]} color={item}>{item}</${c[5]}>\n      <${c[1]} color={item} split>{item}</${c[1]}>\n${c[24](s[4], false, '      ')}\n    </${c[0]}>\n  ))}`,
    `  each item in ['primary', 'secondary', 'success', 'info', 'warning', 'danger']\n    ${c[0]}(key=item, color=item, variant="btn-group")\n      ${c[5]}(color=item) #{item}\n      ${c[1]}(color=item, split) #{item}\n${c[25](s[5], false, '      ')}`,
    1,
    true,
  ],
  ...sizes.map(({ size, label }) => [
    `  <${c[0]} variant="btn-group">\n    <${c[1]} color="secondary" size="${size}">${label} button</${c[1]}>\n${c[24](s[2], true)}\n  </${c[0]}>\n  <${c[0]} variant="btn-group">\n    <${c[5]} color="secondary" size="${size}">${label} split button</${c[5]}>\n    <${c[1]} color="secondary" size="${size}" split>${label} button</${c[1]}>\n${c[24](s[2], true)}\n  </${c[0]}>`,
    `  ${c[0]}(variant="btn-group")\n    ${c[1]}(color="secondary", size="${size}") ${label} button\n${c[25](s[3], true)}\n  ${c[0]}(variant="btn-group")\n    ${c[5]}(color="secondary", size="${size}") ${label} split button\n    ${c[1]}(color="secondary", size="${size}", split) ${label} button\n${c[25](s[3], true)}`,
    2,
    true,
  ]),
  [
    `  <${c[0]} color="secondary" dark>\n    <${c[1]} color="primary">${c[16]}</${c[1]}>\n${c[24](s[2], true)}\n  </${c[0]}>`,
    `  ${c[0]}(color="secondary", dark)\n    ${c[1]}(color="primary") ${c[16]}\n${c[25](s[3], true)}`,
    3,
  ],
  [
    `  <${c[6]} expand="lg" colorScheme="dark" className="bg-dark">\n    <${c[7]} fluid>\n      <${c[8]} href="#">Navbar</${c[8]}>\n      <${c[9]}>\n        <${c[0]} dark variant="nav-item">\n          <${c[1]} color="dark" navLink={false}>${c[16]}</${c[1]}>\n${c[24](s[6], true, '          ')}\n        </${c[0]}>\n      </${c[9]}>\n    </${c[7]}>\n  </${c[6]}>`,
    `  ${c[6]}.bg-dark(expand="lg", colorScheme="dark")\n    ${c[7]}(fluid)\n      ${c[8]}(href="#") Navbar\n      ${c[9]}\n        ${c[0]}(dark, variant="nav-item")\n          ${c[1]}(color="dark", navLink=false) ${c[16]}\n${c[25](s[7], true, '          ')}`,
    4,
  ],
  ...directions.map((d) => {
    const sl = d.splitLabel ? ` splitLabel="${d.splitLabel}"` : ''
    let h = `  <${c[0]} color="secondary" direction="${d.dir}">\n    <${c[1]} color="secondary">${d.label}</${c[1]}>\n${c[24](s[2], true)}\n  </${c[0]}>`
    let p = `  ${c[0]}(color="secondary", direction="${d.dir}")\n    ${c[1]}(color="secondary") ${d.label}\n${c[25](s[3], true)}`
    if (d.splitBtn) {
      h += `\n  <${c[0]} color="secondary" direction="${d.dir}">\n    <${c[5]} color="secondary">${d.splitBtn}</${c[5]}>\n    <${c[1]} color="secondary" split${sl} />\n${c[24](s[2], true)}\n  </${c[0]}>`
      p += `\n  ${c[0]}(color="secondary", direction="${d.dir}")\n    ${c[5]}(color="secondary") ${d.splitBtn}\n    ${c[1]}(color="secondary", split${sl})\n${c[25](s[3], true)}`
    }
    if (d.splitStart) {
      h += `\n  <${c[10]}>\n    <${c[0]} color="secondary" direction="${d.dir}">\n      <${c[1]} color="secondary" split${sl} />\n${c[24](s[4], true, '      ')}\n    </${c[0]}>\n    <${c[5]} color="secondary">${d.splitStart}</${c[5]}>\n  </${c[10]}>`
      p += `\n  ${c[10]}\n    ${c[0]}(color="secondary", direction="${d.dir}")\n      ${c[1]}(color="secondary", split${sl})\n${c[25](s[5], true, '      ')}\n    ${c[5]}(color="secondary") ${d.splitStart}`
    }
    return [h, p, d.scIdx, Boolean(d.splitBtn || d.splitStart)]
  }),
  ...alignments.map((al) => [
    `  <${c[0]} color="secondary" alignment=${al.attr}>\n    <${c[1]} color="secondary">\n      ${al.label}\n    </${c[1]}>\n${c[24](s[2], true)}\n  </${c[0]}>`,
    `  ${c[0]}(color="secondary", alignment=${al.attr})\n    ${c[1]}(color="secondary")\n      | ${al.label}\n${c[25](s[3], true)}`,
    3,
  ]),
  [
    `  <div className="dropdown-menu">\n    <${c[11]}>${c[18]}</${c[11]}>${s[8]}\n  </div>`,
    `  div.dropdown-menu\n    ${c[11]} ${c[18]}${s[9]}`,
    6,
  ],
  [
    `  <div className="dropdown-menu">${s[0]}\n    <${c[4]} />\n    <${c[3]} href="#">${c[17]}</${c[3]}>\n  </div>`,
    `  div.dropdown-menu${s[1]}\n    ${c[4]}\n    ${c[3]}(href="#") ${c[17]}`,
    7,
  ],
  [
    `  <div className="border rounded p-4 text-body-secondary" style={{ maxWidth: '200px' }}>\n    <p>${c[19]}</p>\n    <p className="mb-0">${c[20]}</p>\n  </div>`,
    `  div.border.rounded.p-4.text-body-secondary(style={{ maxWidth: '200px' }})\n    p ${c[19]}\n    p.mb-0 ${c[20]}`,
    8,
  ],
  [
    `  <div className="dropdown-menu">\n    <${c[12]} className="px-4 py-4">${s[10]}\n      <div className="mb-3">\n        <${c[15]} id="dropdownCheck" label="Remember me" />\n      </div>\n      <${c[5]} color="primary" type="submit">Sign in</${c[5]}>\n    </${c[12]}>\n    <${c[4]} />\n    <${c[3]} href="#">${formLinks[0]}</${c[3]}>\n    <${c[3]} href="#">${formLinks[1]}</${c[3]}>\n  </div>`,
    `  div.dropdown-menu\n    ${c[12]}.px-4.py-4${s[11]}\n      div.mb-3\n        ${c[15]}#dropdownCheck(label="Remember me")\n      ${c[5]}(color="primary", type="submit") Sign in\n    ${c[4]}\n    ${c[3]}(href="#") ${formLinks[0]}\n    ${c[3]}(href="#") ${formLinks[1]}`,
    9,
  ],
  [
    `  <div className="d-flex gap-1">\n    <${c[0]} offset={[10, 20]}>\n      <${c[1]} color="secondary">Offset</${c[1]}>\n${c[24](s[4], false, '      ')}\n    </${c[0]}>\n    <${c[0]} portal>\n      <${c[1]} color="secondary" aria-controls="dropdownMenuInPortal">\n        Portal\n      </${c[1]}>\n${c[24](s[4], false, '      ', ' id="dropdownMenuInPortal"')}\n    </${c[0]}>\n    <${c[0]} reference="parent">\n      <${c[5]} color="secondary">Reference</${c[5]}>\n      <${c[1]} color="secondary" split />\n${c[24](s[4], false, '      ')}\n    </${c[0]}>\n  </div>`,
    `  div.d-flex.gap-1\n    ${c[0]}(offset={[10, 20]})\n      ${c[1]}(color="secondary") Offset\n${c[25](s[5], false, '      ')}\n    ${c[0]}(portal)\n      ${c[1]}(color="secondary", aria-controls="dropdownMenuInPortal") Portal\n${c[25](s[5], false, '      ', '#dropdownMenuInPortal')}\n    ${c[0]}(reference="parent")\n      ${c[5]}(color="secondary") Reference\n      ${c[1]}(color="secondary", split)\n${c[25](s[5], false, '      ')}`,
    10,
  ],
  [`  <div className="d-flex gap-1">${s[12]}\n  </div>`, `  div.d-flex.gap-1${s[13]}`, 0],
].map(([h, p, i, isFrag]) => [c[22](h, sc[i], isFrag), c[23](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[0],
    note: 'alignment、container、dark、popper、portal、variant 會在元件建立時透過 Context 提供給子元件（CDropdownMenu、CDropdownToggle）。',
    props: [
      {
        name: 'alignment',
        type: "'start' | 'end' | { xs?: 'start' | 'end', sm?: 'start' | 'end', md?: 'start' | 'end', lg?: 'start' | 'end', xl?: 'start' | 'end', xxl?: 'start' | 'end' }",
        desc: "選單的水平對齊方式，套用 dropdown-menu-{alignment} class；傳入物件（響應式）時會停用 Popper 定位，選單改用 data-popper='static'。",
      },
      {
        name: 'as',
        type: 'elementType',
        default: "'div'",
        desc: '外層容器所用的 HTML 標籤或組件。',
      },
      {
        name: 'autoClose',
        type: "boolean | 'inside' | 'outside'",
        default: 'true',
        desc: "選單開啟後的自動關閉行為：true 為點擊選單內外或按 Esc 皆關閉；'inside' 只在點擊選單內關閉；'outside' 只在點擊選單外關閉；false 則不會自動關閉。",
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂 CSS 類別名稱。',
      },
      {
        name: 'container',
        type: 'Element | DocumentFragment | (() => Element | DocumentFragment) | null',
        desc: '搭配 portal 使用，指定選單要渲染到的容器。',
      },
      {
        name: 'dark',
        type: 'boolean',
        default: 'false',
        desc: '為選單加上 data-coreui-theme="dark"，使用深色主題。',
      },
      {
        name: 'direction',
        type: "'center' | 'dropup' | 'dropup-center' | 'dropend' | 'dropstart'",
        desc: '選單展開方向（向下置中、向上、向上置中、向右、向左）；未指定為向下展開。會覆蓋 placement 的方向，且 alignment 為 end 時以 alignment 為準。',
      },
      {
        name: 'offset',
        type: '[number, number]',
        default: '[0, 2]',
        desc: '選單相對參照元素的位移 [skidding, distance]，傳給 Popper 的 offset modifier。',
      },
      {
        name: 'placement',
        type: 'string',
        default: "'bottom-start'",
        desc: 'Popper 的 placement；若設定了 direction 或 alignment，最終位置會被它們覆蓋。',
      },
      {
        name: 'popper',
        type: 'boolean',
        default: 'true',
        desc: '是否使用 Popper 計算選單位置；設為 false 時選單加上 data-popper="static"，由 CSS 定位。',
      },
      {
        name: 'popperConfig',
        type: 'object | ((defaultConfig: object) => object)',
        desc: '自訂 Popper 設定；傳入物件會與預設設定合併，傳入函式則接收預設設定並回傳要合併的設定。',
      },
      {
        name: 'portal',
        type: 'boolean',
        default: 'false',
        desc: '是否將選單透過 Portal 渲染到 container 指定的容器；啟用後開啟時會鎖定焦點在選單與切換按鈕內。',
      },
      {
        name: 'reference',
        type: "'toggle' | 'parent' | HTMLElement | RefObject",
        default: "'toggle'",
        desc: "選單定位所參照的元素：'toggle' 為切換按鈕、'parent' 為 dropdown 外層元素，也可傳入 HTMLElement 或 ref。",
      },
      {
        name: 'variant',
        type: "'btn-group' | 'dropdown' | 'input-group' | 'nav-item'",
        default: "'dropdown'",
        desc: "外層容器樣式：'btn-group'、'dropdown'、'nav-item'（nav-item dropdown）會渲染對應 class 的容器；'input-group' 則不渲染外層元素，直接輸出內容。",
      },
      {
        name: 'visible',
        type: 'boolean',
        default: 'false',
        desc: '控制選單是否開啟。',
      },
    ],
    events: [
      { name: 'onHide', desc: '選單關閉後觸發。' },
      { name: 'onShow', desc: '選單開啟後觸發。' },
    ],
  },
  {
    name: c[1],
    props: [
      {
        name: 'as',
        type: 'elementType',
        default: "'button'",
        desc: '切換按鈕所用的 HTML 標籤，傳給 CButton 的 as。',
      },
      {
        name: 'caret',
        type: 'boolean',
        default: 'true',
        desc: '是否顯示下拉箭頭（dropdown-toggle class）。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂 CSS 類別名稱。',
      },
      {
        name: 'color',
        type: 'string',
        desc: '按鈕顏色，傳給 CButton 的 color。',
      },
      {
        name: 'custom',
        type: 'boolean',
        default: 'false',
        desc: '改用 children 內的自訂元素或 render prop 作為切換按鈕。',
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        desc: '停用切換按鈕，停用時不會觸發開關。',
      },
      {
        name: 'navLink',
        type: 'boolean',
        default: 'true',
        desc: '在 CDropdown 的 variant 為 nav-item 時，是否渲染為 nav-link 樣式的 a 連結而非按鈕。',
      },
      {
        name: 'shape',
        type: 'string',
        desc: '按鈕圓角樣式（如 rounded-pill），傳給 CButton 的 shape。',
      },
      {
        name: 'size',
        type: "'sm' | 'lg'",
        desc: '按鈕尺寸，傳給 CButton 的 size。',
      },
      {
        name: 'split',
        type: 'boolean',
        default: 'false',
        desc: '作為分裂按鈕的箭頭部分（dropdown-toggle-split）；啟用後顯示 splitLabel。',
      },
      {
        name: 'splitLabel',
        type: 'string',
        default: "'Toggle Dropdown'",
        desc: 'split 模式下提供給螢幕閱讀器的文字。',
      },
      {
        name: 'trigger',
        type: "'click' | 'focus'",
        default: "'click'",
        desc: '觸發開關的方式：click 為點擊切換、focus 為取得焦點時開啟與失焦時關閉；方向鍵上下一律可開啟選單。',
      },
      {
        name: 'variant',
        type: "'ghost' | 'outline'",
        desc: '按鈕樣式變體，傳給 CButton 的 variant。',
      },
    ],
  },
  {
    name: c[2],
    note: '此元件會根據 CDropdown Context 自動處理定位、主題與顯示狀態；設為 "ul" 時子項目會自動包覆在 li 標籤中。',
    props: [
      {
        name: 'as',
        type: 'elementType',
        default: "'ul'",
        desc: '選單所用的 HTML 標籤；設為 "ul" 時，子節點會自動包在 li 內。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂 CSS 類別名稱。',
      },
    ],
  },
  {
    name: c[3],
    props: [
      {
        name: 'active',
        type: 'boolean',
        default: 'false',
        desc: '標示為作用中項目，加上 active class。',
      },
      {
        name: 'as',
        type: 'elementType',
        default: "'a'",
        desc: '渲染項目所用的 HTML 標籤或元件名稱（如 button）。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂 CSS 類別名稱。',
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        desc: '停用項目，加上 disabled class。',
      },
      {
        name: 'href',
        type: 'string',
        desc: '連結網址。',
      },
    ],
  },
  {
    name: c[4],
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂 CSS 類別名稱。',
      },
    ],
  },
  {
    name: c[11],
    props: [
      {
        name: 'as',
        type: 'elementType',
        default: "'h6'",
        desc: '渲染標題所用的 HTML 標籤。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂 CSS 類別名稱。',
      },
    ],
  },
]

export default function DropdownPage() {
  return (
    <>
      <h2 id="examples">Examples</h2>
      <h3 id="single-button">Single button</h3>
      <TestDocCard code={ex[0][0]} pugCode={ex[0][1]}>
        <CDropdown>
          <CDropdownToggle color="primary">{c[16]}</CDropdownToggle>
          <CDropdownMenu>
            {items.map((t) => (
              <CDropdownItem key={t} href="#">
                {t}
              </CDropdownItem>
            ))}
          </CDropdownMenu>
        </CDropdown>
      </TestDocCard>

      <TestDocCard code={ex[1][0]} pugCode={ex[1][1]}>
        <CDropdown color="secondary">
          <CDropdownToggle as="a" color="primary">
            {c[16]}
          </CDropdownToggle>
          <CDropdownMenu>
            {items.map((t) => (
              <CDropdownItem key={t} href="#">
                {t}
              </CDropdownItem>
            ))}
          </CDropdownMenu>
        </CDropdown>
      </TestDocCard>

      <TestDocCard code={ex[2][0]} pugCode={ex[2][1]}>
        {colors.map((item) => (
          <CDropdown key={item} color={item} variant="btn-group">
            <CDropdownToggle color={item}>{item}</CDropdownToggle>
            <CDropdownMenu>
              {items.map((t) => (
                <CDropdownItem key={t} href="#">
                  {t}
                </CDropdownItem>
              ))}
            </CDropdownMenu>
          </CDropdown>
        ))}
      </TestDocCard>

      <h3 id="split-button">Split button</h3>
      <TestDocCard code={ex[3][0]} pugCode={ex[3][1]}>
        {colors.map((item) => (
          <CDropdown key={item} color={item} variant="btn-group">
            <CButton color={item}>{item}</CButton>
            <CDropdownToggle color={item} split>
              {item}
            </CDropdownToggle>
            <CDropdownMenu>
              {items.map((t) => (
                <CDropdownItem key={t} href="#">
                  {t}
                </CDropdownItem>
              ))}
            </CDropdownMenu>
          </CDropdown>
        ))}
      </TestDocCard>

      <h2 id="sizing">Sizing</h2>
      {sizes.map((sz, i) => (
        <TestDocCard key={sz.size} code={ex[4 + i][0]} pugCode={ex[4 + i][1]}>
          {[false, true].map((split) => (
            <CDropdown key={String(split)} variant="btn-group">
              {split && (
                <CButton color="secondary" size={sz.size}>
                  {sz.label} split button
                </CButton>
              )}
              <CDropdownToggle color="secondary" size={sz.size} split={split}>
                {sz.label} button
              </CDropdownToggle>
              <CDropdownMenu>
                {items.map((t) => (
                  <CDropdownItem key={t} href="#">
                    {t}
                  </CDropdownItem>
                ))}
                <CDropdownDivider />
                <CDropdownItem href="#">{c[17]}</CDropdownItem>
              </CDropdownMenu>
            </CDropdown>
          ))}
        </TestDocCard>
      ))}

      <h2 id="dark-dropdowns">Dark dropdowns</h2>
      <TestDocCard code={ex[6][0]} pugCode={ex[6][1]}>
        <CDropdown color="secondary" dark>
          <CDropdownToggle color="primary">{c[16]}</CDropdownToggle>
          <CDropdownMenu>
            {items.map((t) => (
              <CDropdownItem key={t} href="#">
                {t}
              </CDropdownItem>
            ))}
            <CDropdownDivider />
            <CDropdownItem href="#">{c[17]}</CDropdownItem>
          </CDropdownMenu>
        </CDropdown>
      </TestDocCard>

      <TestDocCard code={ex[7][0]} pugCode={ex[7][1]}>
        <CNavbar expand="lg" colorScheme="dark" className="bg-dark">
          <CContainer fluid>
            <CNavbarBrand href="#">Navbar</CNavbarBrand>
            <CNavbarNav>
              <CDropdown dark variant="nav-item">
                <CDropdownToggle color="dark" navLink={false}>
                  {c[16]}
                </CDropdownToggle>
                <CDropdownMenu>
                  {items.map((t) => (
                    <CDropdownItem key={t} href="#">
                      {t}
                    </CDropdownItem>
                  ))}
                  <CDropdownDivider />
                  <CDropdownItem href="#">{c[17]}</CDropdownItem>
                </CDropdownMenu>
              </CDropdown>
            </CNavbarNav>
          </CContainer>
        </CNavbar>
      </TestDocCard>

      <h2 id="directions">Directions</h2>
      {directions.map((d, i) => (
        <React.Fragment key={d.id}>
          <h3 id={d.id}>{d.title}</h3>
          <TestDocCard code={ex[8 + i][0]} pugCode={ex[8 + i][1]}>
            <CDropdown color="secondary" direction={d.dir}>
              <CDropdownToggle color="secondary">{d.label}</CDropdownToggle>
              <CDropdownMenu>
                {items.map((t) => (
                  <CDropdownItem key={t} href="#">
                    {t}
                  </CDropdownItem>
                ))}
                <CDropdownDivider />
                <CDropdownItem href="#">{c[17]}</CDropdownItem>
              </CDropdownMenu>
            </CDropdown>
            {d.splitBtn && (
              <CDropdown color="secondary" direction={d.dir}>
                <CButton color="secondary">{d.splitBtn}</CButton>
                <CDropdownToggle color="secondary" split splitLabel={d.splitLabel} />
                <CDropdownMenu>
                  {items.map((t) => (
                    <CDropdownItem key={t} href="#">
                      {t}
                    </CDropdownItem>
                  ))}
                  <CDropdownDivider />
                  <CDropdownItem href="#">{c[17]}</CDropdownItem>
                </CDropdownMenu>
              </CDropdown>
            )}
            {d.splitStart && (
              <CButtonGroup>
                <CDropdown color="secondary" direction={d.dir}>
                  <CDropdownToggle color="secondary" split splitLabel={d.splitLabel} />
                  <CDropdownMenu>
                    {items.map((t) => (
                      <CDropdownItem key={t} href="#">
                        {t}
                      </CDropdownItem>
                    ))}
                    <CDropdownDivider />
                    <CDropdownItem href="#">{c[17]}</CDropdownItem>
                  </CDropdownMenu>
                </CDropdown>
                <CButton color="secondary">{d.splitStart}</CButton>
              </CButtonGroup>
            )}
          </TestDocCard>
        </React.Fragment>
      ))}

      <h3 id="responsive-alignment">Responsive alignment</h3>
      {alignments.map((al, i) => (
        <TestDocCard key={al.attr} code={ex[13 + i][0]} pugCode={ex[13 + i][1]}>
          <CDropdown color="secondary" alignment={al.align}>
            <CDropdownToggle color="secondary">{al.label}</CDropdownToggle>
            <CDropdownMenu>
              {items.map((t) => (
                <CDropdownItem key={t} href="#">
                  {t}
                </CDropdownItem>
              ))}
              <CDropdownDivider />
              <CDropdownItem href="#">{c[17]}</CDropdownItem>
            </CDropdownMenu>
          </CDropdown>
        </TestDocCard>
      ))}

      <h2 id="menu-content">Menu content</h2>
      <h3 id="headers">Headers</h3>
      <TestDocCard code={ex[15][0]} pugCode={ex[15][1]}>
        <div className="dropdown-menu d-block position-static">
          <CDropdownHeader>{c[18]}</CDropdownHeader>
          {items.slice(0, 2).map((t) => (
            <CDropdownItem key={t} href="#">
              {t}
            </CDropdownItem>
          ))}
        </div>
      </TestDocCard>

      <h3 id="dividers">Dividers</h3>
      <TestDocCard code={ex[16][0]} pugCode={ex[16][1]}>
        <div className="dropdown-menu d-block position-static">
          {items.map((t) => (
            <CDropdownItem key={t} href="#">
              {t}
            </CDropdownItem>
          ))}
          <CDropdownDivider />
          <CDropdownItem href="#">{c[17]}</CDropdownItem>
        </div>
      </TestDocCard>

      <h3 id="text">Text</h3>
      <TestDocCard code={ex[17][0]} pugCode={ex[17][1]}>
        <div className="border rounded p-4 text-body-secondary" style={{ maxWidth: '200px' }}>
          <p>{c[19]}</p>
          <p className="mb-0">{c[20]}</p>
        </div>
      </TestDocCard>

      <h3 id="forms">Forms</h3>
      <TestDocCard code={ex[18][0]} pugCode={ex[18][1]}>
        <div className="dropdown-menu d-block position-static" style={{ maxWidth: '320px' }}>
          <CForm className="px-4 py-4">
            {formFields.map((f) => (
              <div key={f.id} className="mb-3">
                <CFormLabel htmlFor={f.id}>{f.label}</CFormLabel>
                <CFormInput id={f.id} type={f.type} placeholder={f.placeholder} />
              </div>
            ))}
            <div className="mb-3">
              <CFormCheck id="dropdownCheck" label="Remember me" />
            </div>
            <CButton color="primary" type="submit">
              Sign in
            </CButton>
          </CForm>
          <CDropdownDivider />
          {formLinks.map((l) => (
            <CDropdownItem key={l} href="#">
              {l}
            </CDropdownItem>
          ))}
        </div>
      </TestDocCard>

      <h2 id="dropdown-options">Dropdown options</h2>
      <TestDocCard code={ex[19][0]} pugCode={ex[19][1]}>
        <div className="d-flex gap-1">
          <CDropdown offset={[10, 20]}>
            <CDropdownToggle color="secondary">Offset</CDropdownToggle>
            <CDropdownMenu>
              {items.map((t) => (
                <CDropdownItem key={t} href="#">
                  {t}
                </CDropdownItem>
              ))}
            </CDropdownMenu>
          </CDropdown>
          <CDropdown portal>
            <CDropdownToggle color="secondary" aria-controls="dropdownMenuInPortal">
              Portal
            </CDropdownToggle>
            <CDropdownMenu id="dropdownMenuInPortal">
              {items.map((t) => (
                <CDropdownItem key={t} href="#">
                  {t}
                </CDropdownItem>
              ))}
            </CDropdownMenu>
          </CDropdown>
          <CDropdown reference="parent">
            <CButton color="secondary">Reference</CButton>
            <CDropdownToggle color="secondary" split />
            <CDropdownMenu>
              {items.map((t) => (
                <CDropdownItem key={t} href="#">
                  {t}
                </CDropdownItem>
              ))}
            </CDropdownMenu>
          </CDropdown>
        </div>
      </TestDocCard>

      <h3 id="auto-close-behavior">Auto close behavior</h3>
      <TestDocCard code={ex[20][0]} pugCode={ex[20][1]}>
        <div className="d-flex gap-1">
          {autoCloseItems.map((ac) => (
            <CDropdown
              key={ac.label}
              {...(ac.val !== undefined ? { autoClose: ac.val } : {})}
            >
              <CDropdownToggle color="secondary">{ac.label}</CDropdownToggle>
              <CDropdownMenu>
                {items.map((t) => (
                  <CDropdownItem key={t} href="#">
                    {t}
                  </CDropdownItem>
                ))}
              </CDropdownMenu>
            </CDropdown>
          ))}
        </div>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}
