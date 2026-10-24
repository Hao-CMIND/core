/**
 * 工具提示組件文檔與實體驗證頁面 (TooltipPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CTooltip } from '@/coreui/components/CTooltip.jsx'
import { CButton } from '@/coreui/components/CButton.jsx'
import { CLink } from '@/coreui/components/CLink.jsx'

const placements = ['top', 'right', 'bottom', 'left']

const linkItems = [
  ['Tight pants next level keffiyeh', 'you\u00a0probably'],
  [
    "haven't heard of them. Photo booth beard raw denim letterpress vegan messenger bag stumptown. Farm-to-table seitan, mcsweeney's fixie sustainable quinoa 8-bit american apparel",
    'have\u00a0a',
  ],
  [
    "terry richardson vinyl chambray. Beard stumptown, cardigans banh mi lomo thundercats. Tofu biodiesel williamsburg marfa, four loko mcsweeney's cleanse vegan chambray. A really ironic artisan",
    'whatever\u00a0keytar',
  ],
  ['scenester farm-to-table banksy Austin', 'twitter\u00a0handle'],
]

const customTooltipStyle = {
  '--cui-tooltip-bg': 'var(--cui-primary)',
}

const c = [
  'CTooltip',
  'CButton',
  'CLink',
  'Tooltip on ',
  'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
  'Tooltip text',
  'freegan cred raw denim single-origin coffee viral.',
  'Vivamus sagittis lacus vel augue laoreet rutrum faucibus',
  'This top tooltip is themed via CSS variables.',
  'Custom tooltip',
  'Disabled tooltip',
  'Disabled button',
  (p) => `Tooltip on ${p}`,
  (list, reactImports = 'React', extra = '') =>
    `import ${reactImports} from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'${extra ? `\n${extra}` : ''}`,
  (body, script, isFragment = false) =>
    isFragment
      ? `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``,
]

const sc = [
  c[13]([c[2], c[0]]),
  c[13]([c[1], c[0]]),
  c[13]([c[1], c[0]]),
  c[13]([c[1], c[0]], 'React', "const customTooltipStyle = {\n  '--cui-tooltip-bg': 'var(--cui-primary)',\n}"),
  c[13]([c[1], c[0]]),
]

const s = Array(6).fill('')

for (const p of placements) {
  const label = c[12](p)
  s[0] += `\n    <${c[0]} content="${c[4]}" placement="${p}">\n      <${c[1]} color="secondary">${label}</${c[1]}>\n    </${c[0]}>`
  s[1] += `\n  ${c[0]}(content="${c[4]}", placement="${p}")\n    ${c[1]}(color="secondary") ${label}`

  s[2] += `\n    <${c[0]} content="${c[7]}." placement="${p}">\n      <${c[1]} color="secondary">${label}</${c[1]}>\n    </${c[0]}>`
  s[3] += `\n  ${c[0]}(content="${c[7]}.", placement="${p}")\n    ${c[1]}(color="secondary") ${label}`
}

linkItems.forEach(([text, link], idx) => {
  s[4] += `\n    ${text} <${c[0]} content="${c[5]}"><${c[2]} href="#">${link.replace('\u00a0', '&nbsp;')}</${c[2]}></${c[0]}>`
  s[5] += `\n    | ${idx ? ' ' : ''}${text} \n    ${c[0]}(content="${c[5]}")\n      ${c[2]}(href="#") ${link}`
})

const ex = [
  [
    `${sc[0]}\n\nexport const Example = () => (\n  <p className="text-body-secondary">${s[4]}\n    ${c[6]}\n  </p>\n)`,
    `${sc[0]}\n\nexport const Example = () => pug\`\n  p.text-body-secondary${s[5]}\n    |  ${c[6]}\n\``,
  ],
  [c[14](s[0].slice(1), sc[1], true), c[15](s[1].slice(1), sc[1])],
  [
    `// React 中無 Vue 的 v-c-tooltip 指令，一律使用 CTooltip 元件直接包裹觸發目標\n${c[14](s[2].slice(1), sc[2], true)}`,
    `//- React 中無 Vue 的 v-c-tooltip 指令，一律使用 CTooltip 元件直接包裹觸發目標\n${c[15](s[3].slice(1), sc[2])}`,
  ],
  [
    `${sc[3]}\n\nexport const Example = () => (\n  <${c[0]}\n    content="${c[8]}"\n    placement="top"\n    style={customTooltipStyle}\n  >\n    <${c[1]} color="secondary">${c[9]}</${c[1]}>\n  </${c[0]}>\n)`,
    `${sc[3]}\n\nexport const Example = () => pug\`\n  ${c[0]}(content="${c[8]}", placement="top", style=customTooltipStyle)\n    ${c[1]}(color="secondary") ${c[9]}\n\``,
  ],
  [
    `${sc[4]}\n\nexport const Example = () => (\n  <${c[0]} content="${c[10]}" trigger={['hover', 'focus']}>\n    <span className="d-inline-block" tabIndex={0}>\n      <${c[1]} color="primary" disabled>\n        ${c[11]}\n      </${c[1]}>\n    </span>\n  </${c[0]}>\n)`,
    `${sc[4]}\n\nexport const Example = () => pug\`\n  ${c[0]}(content="${c[10]}", trigger=['hover', 'focus'])\n    span.d-inline-block(tabIndex=0)\n      ${c[1]}(color="primary", disabled) ${c[11]}\n\``,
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
        desc: '自訂提示框的 CSS 類別名稱。',
      },
      {
        name: 'container',
        type: 'Element | DocumentFragment | string',
        default: 'document.body',
        desc: '提示框傳送的目的 DOM 容器（Portal 目標）。',
      },
      {
        name: 'content',
        type: 'ReactNode | string',
        desc: '提示文字內容或自訂 React 節點。',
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
        default: '[0, 6]',
        desc: '提示框相對於觸發元素的位移 [skidding, distance]。',
      },
      {
        name: 'onHide',
        type: '() => void',
        desc: '提示框開始隱藏動畫時觸發的回呼函式。',
      },
      {
        name: 'onShow',
        type: '() => void',
        desc: '提示框開始顯示動畫時觸發的回呼函式。',
      },
      {
        name: 'placement',
        type: "'auto' | 'top' | 'right' | 'bottom' | 'left'",
        default: "'top'",
        desc: '提示框相對於觸發元素的位置；在 RTL 模式下會自動鏡射左右。',
      },
      {
        name: 'popperConfig',
        type: 'object | ((defaultConfig: object) => object)',
        desc: '自訂 Popper.js 設定選項；可傳入設定物件或設定轉換函式。',
      },
      {
        name: 'trigger',
        type: "'click' | 'focus' | 'hover' | Array<'click' | 'focus' | 'hover'>",
        default: "['hover', 'focus']",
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

export function TooltipPage() {
  return (
    <>
      <h2 id="examples">Examples</h2>
      <h3 id="tooltips-on-links">Tooltips on links</h3>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <p className="text-body-secondary">
          {linkItems.map(([text, link], idx) => (
            <React.Fragment key={idx}>
              {text}{' '}
              <CTooltip content={c[5]}>
                <CLink href="#">{link}</CLink>
              </CTooltip>{' '}
            </React.Fragment>
          ))}
          {c[6]}
        </p>
      </TestDocCard>

      <h3 id="component">Component</h3>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <div className="d-flex flex-wrap gap-2">
          {placements.map((p) => (
            <CTooltip key={p} content={c[4]} placement={p}>
              <CButton color="secondary">{c[12](p)}</CButton>
            </CTooltip>
          ))}
        </div>
      </TestDocCard>

      <h3 id="directive">Directive</h3>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <p className="text-body-secondary mb-3">
          React 中無 Vue 的 <code>v-c-tooltip</code> 指令語法，一律使用 <code>&lt;CTooltip&gt;</code> 組件直接包裹目標元件達到相同效果。
        </p>
        <div className="d-flex flex-wrap gap-2">
          {placements.map((p) => (
            <CTooltip key={p} content={`${c[7]}.`} placement={p}>
              <CButton color="secondary">{c[12](p)}</CButton>
            </CTooltip>
          ))}
        </div>
      </TestDocCard>

      <h3 id="custom-tooltips">Custom tooltips</h3>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CTooltip
          content={c[8]}
          placement="top"
          style={customTooltipStyle}
        >
          <CButton color="secondary">{c[9]}</CButton>
        </CTooltip>
      </TestDocCard>

      <h2 id="usage">Usage</h2>
      <h3 id="disabled-elements">Disabled elements</h3>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <CTooltip content={c[10]} trigger={['hover', 'focus']}>
          <span className="d-inline-block" tabIndex={0}>
            <CButton color="primary" disabled>
              {c[11]}
            </CButton>
          </span>
        </CTooltip>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default TooltipPage
