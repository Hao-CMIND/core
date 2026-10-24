/**
 * 彈出提示框組件文檔與實體驗證頁面 (PopoverPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CPopover } from '@/coreui/components/CPopover.jsx'
import { CButton } from '@/coreui/components/CButton.jsx'

const directions = ['top', 'right', 'bottom', 'left']

const customPopoverStyle = {
  '--cui-popover-max-width': '200px',
  '--cui-popover-border-color': 'var(--cui-primary)',
  '--cui-popover-header-bg': 'var(--cui-primary)',
  '--cui-popover-header-color': 'var(--cui-white)',
  '--cui-popover-body-padding-x': '1rem',
  '--cui-popover-body-padding-y': '.5rem',
}

const customPopoverStyleStr = `const customPopoverStyle = {\n  '--cui-popover-max-width': '200px',\n  '--cui-popover-border-color': 'var(--cui-primary)',\n  '--cui-popover-header-bg': 'var(--cui-primary)',\n  '--cui-popover-header-color': 'var(--cui-white)',\n  '--cui-popover-body-padding-x': '1rem',\n  '--cui-popover-body-padding-y': '.5rem',\n}`

const c = [
  'CPopover',
  'CButton',
  'Popover title',
  "And here's some amazing content. It's very engaging. Right?",
  'Click to toggle popover',
  'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
  'Custom popover',
  'This popover is themed via CSS variables.',
  'Disabled popover',
  'Disabled button',
  (dir) => `Popover on ${dir}`,
  (list, reactImports = 'React', extra = '') =>
    `import ${reactImports} from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'${extra ? `\n${extra}` : ''}`,
  (body, script, isFragment = false) =>
    isFragment
      ? `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``,
]

const sc = [
  c[11]([c[1], c[0]]),
  c[11]([c[1], c[0]], 'React', customPopoverStyleStr),
]

const s = Array(2).fill('')

for (const dir of directions) {
  const label = c[10](dir)
  s[0] += `\n    <${c[0]} content="${c[5]}" placement="${dir}">\n      <${c[1]} color="secondary">${label}</${c[1]}>\n    </${c[0]}>`
  s[1] += `\n  ${c[0]}(content="${c[5]}", placement="${dir}")\n    ${c[1]}(color="secondary") ${label}`
}

const ex = [
  [
    `${sc[0]}\n\nexport const Example = () => (\n  <${c[0]}\n    title="${c[2]}"\n    content="${c[3]}"\n    placement="right"\n  >\n    <${c[1]} color="danger" size="lg">\n      ${c[4]}\n    </${c[1]}>\n  </${c[0]}>\n)`,
    `${sc[0]}\n\nexport const Example = () => pug\`\n  ${c[0]}(\n    title="${c[2]}",\n    content="${c[3]}",\n    placement="right"\n  )\n    ${c[1]}(color="danger", size="lg") ${c[4]}\n\``,
  ],
  [
    `// React 中無 Vue 的 v-c-popover 指令，一律使用 CPopover 元件直接包裹觸發目標\n${sc[0]}\n\nexport const Example = () => (\n  <${c[0]}\n    title="${c[2]}"\n    content="${c[3]}"\n    placement="right"\n  >\n    <${c[1]} color="danger" size="lg">\n      ${c[4]}\n    </${c[1]}>\n  </${c[0]}>\n)`,
    `//- React 中無 Vue 的 v-c-popover 指令，一律使用 CPopover 元件直接包裹觸發目標\n${sc[0]}\n\nexport const Example = () => pug\`\n  ${c[0]}(\n    title="${c[2]}",\n    content="${c[3]}",\n    placement="right"\n  )\n    ${c[1]}(color="danger", size="lg") ${c[4]}\n\``,
  ],
  [c[12](s[0].slice(1), sc[0], true), c[13](s[1].slice(1), sc[0])],
  [
    `${sc[1]}\n\nexport const Example = () => (\n  <${c[0]}\n    content="${c[7]}"\n    placement="right"\n    title="${c[6]}"\n    style={customPopoverStyle}\n  >\n    <${c[1]} color="secondary">${c[6]}</${c[1]}>\n  </${c[0]}>\n)`,
    `${sc[1]}\n\nexport const Example = () => pug\`\n  ${c[0]}(\n    content="${c[7]}",\n    placement="right",\n    title="${c[6]}",\n    style=customPopoverStyle\n  )\n    ${c[1]}(color="secondary") ${c[6]}\n\``,
  ],
  [
    `${sc[0]}\n\nexport const Example = () => (\n  <${c[0]} content="${c[8]}" placement="right" trigger={['hover', 'focus']}>\n    <span className="d-inline-block" tabIndex={0}>\n      <${c[1]} color="primary" disabled>\n        ${c[9]}\n      </${c[1]}>\n    </span>\n  </${c[0]}>\n)`,
    `${sc[0]}\n\nexport const Example = () => pug\`\n  ${c[0]}(content="${c[8]}", placement="right", trigger=['hover', 'focus'])\n    span.d-inline-block(tabIndex=0)\n      ${c[1]}(color="primary", disabled) ${c[9]}\n\``,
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
        desc: '是否加上淡入淡出（fade）過渡動畫。',
      },
      {
        name: 'as',
        type: 'elementType',
        default: "'span'",
        desc: '包裹觸發子元素的容器 HTML 標籤（當 children 不為函式時生效）。',
      },
      {
        name: 'children',
        type: 'ReactNode | ((props: object) => ReactNode)',
        desc: '觸發元件節點，或接收 ref 與事件處理器的 render prop 函式。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂彈出框的 CSS 類別名稱。',
      },
      {
        name: 'container',
        type: 'Element | DocumentFragment | string',
        default: 'document.body',
        desc: '彈出框傳送的目的 DOM 容器（Portal 目標）。',
      },
      {
        name: 'content',
        type: 'ReactNode | string',
        desc: '彈出框主體內容文字或自訂 React 節點（popover-body）。',
      },
      {
        name: 'delay',
        type: 'number | { show: number, hide: number }',
        default: '0',
        desc: '顯示與隱藏的延遲毫秒數；傳入數字時雙向通用，傳入物件可分別指定。',
      },
      {
        name: 'fallbackPlacements',
        type: "string | Array<'top' | 'right' | 'bottom' | 'left'>",
        default: "['top', 'right', 'bottom', 'left']",
        desc: '空間不足時依序嘗試的備用位置清單（Popper flip 機制）。',
      },
      {
        name: 'offset',
        type: '[number, number]',
        default: '[0, 8]',
        desc: '彈出框相對於觸發元素的位移 [skidding, distance]。',
      },
      {
        name: 'onHide',
        type: '() => void',
        desc: '彈出框開始隱藏動畫時觸發的回呼函式。',
      },
      {
        name: 'onShow',
        type: '() => void',
        desc: '彈出框開始顯示動畫時觸發的回呼函式。',
      },
      {
        name: 'placement',
        type: "'auto' | 'top' | 'right' | 'bottom' | 'left'",
        default: "'top'",
        desc: '彈出框相對於觸發元素的位置；在 RTL 模式下會自動鏡射左右。',
      },
      {
        name: 'popperConfig',
        type: 'object | ((defaultConfig: object) => object)',
        desc: '自訂 Popper.js 設定選項；可傳入設定物件或設定轉換函式。',
      },
      {
        name: 'title',
        type: 'ReactNode | string',
        desc: '彈出框標題文字或自訂 React 節點（popover-header）。',
      },
      {
        name: 'trigger',
        type: "'click' | 'focus' | 'hover' | Array<'click' | 'focus' | 'hover'>",
        default: "'click'",
        desc: '觸發顯示的方式，可為單一字串或觸發類型陣列。',
      },
      {
        name: 'visible',
        type: 'boolean',
        desc: '手動受控模式下的顯示狀態。',
      },
    ],
  },
]

export function PopoverPage() {
  return (
    <>
      <h2 id="example">Example</h2>
      <h3 id="component">Component</h3>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CPopover
          title={c[2]}
          content={c[3]}
          placement="right"
        >
          <CButton color="danger" size="lg">
            {c[4]}
          </CButton>
        </CPopover>
      </TestDocCard>

      <h3 id="directive">Directive</h3>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <p className="text-body-secondary mb-3">
          React 中無 Vue 的 <code>v-c-popover</code> 指令語法，一律使用 <code>&lt;CPopover&gt;</code> 組件直接包裹目標元件達到相同效果。
        </p>
        <CPopover
          title={c[2]}
          content={c[3]}
          placement="right"
        >
          <CButton color="danger" size="lg">
            {c[4]}
          </CButton>
        </CPopover>
      </TestDocCard>

      <h3 id="four-directions">Four directions</h3>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <div className="d-flex flex-wrap gap-2">
          {directions.map((dir) => (
            <CPopover key={dir} content={c[5]} placement={dir}>
              <CButton color="secondary">{c[10](dir)}</CButton>
            </CPopover>
          ))}
        </div>
      </TestDocCard>

      <h3 id="custom-popovers">Custom popovers</h3>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CPopover
          content={c[7]}
          placement="right"
          title={c[6]}
          style={customPopoverStyle}
        >
          <CButton color="secondary">{c[6]}</CButton>
        </CPopover>
      </TestDocCard>

      <h2 id="usage">Usage</h2>
      <h3 id="disabled-elements">Disabled elements</h3>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <CPopover content={c[8]} placement="right" trigger={['hover', 'focus']}>
          <span className="d-inline-block" tabIndex={0}>
            <CButton color="primary" disabled>
              {c[9]}
            </CButton>
          </span>
        </CPopover>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default PopoverPage
