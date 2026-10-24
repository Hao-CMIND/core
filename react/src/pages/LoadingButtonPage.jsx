/**
 * 載入按鈕組件文檔與實體驗證頁面 (LoadingButtonPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CLoadingButton } from '@/coreui/components/CLoadingButton.jsx'

const variants = [undefined, 'outline', 'ghost']

const spinnerItems = [
  { color: 'info' },
  { color: 'success', variant: 'outline' },
  { color: 'warning', variant: 'ghost' }
]

const c = [
  'CLoadingButton',
  'primary',
  'Submit',
  'grow',
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react-pro'`,
  (body, script) => `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``
]

const sc = [c[4]([c[0]])]
const s = Array(6).fill('')

for (const v of variants) {
  const vAttr = v ? ` variant="${v}"` : ''
  const vPug = v ? `, variant="${v}"` : ''
  s[0] += `\n    <${c[0]} color="${c[1]}" timeout={2000}${vAttr}>${c[2]}</${c[0]}>`
  s[1] += `\n  ${c[0]}(color="${c[1]}", timeout=2000${vPug}) ${c[2]}`
}

for (const { color, variant } of spinnerItems) {
  const vAttr = variant ? ` variant="${variant}"` : ''
  const vPug = variant ? `, variant="${variant}"` : ''
  s[2] += `\n    <${c[0]} color="${color}" timeout={2000}${vAttr}>${c[2]}</${c[0]}>`
  s[3] += `\n  ${c[0]}(color="${color}", timeout=2000${vPug}) ${c[2]}`
  s[4] += `\n    <${c[0]} color="${color}" spinnerType="${c[3]}" timeout={2000}${vAttr}>${c[2]}</${c[0]}>`
  s[5] += `\n  ${c[0]}(color="${color}", spinnerType="${c[3]}", timeout=2000${vPug}) ${c[2]}`
}

const ex = [
  [s[0].slice(1), s[1].slice(1), 0],
  [s[2].slice(1), s[3].slice(1), 0],
  [s[4].slice(1), s[5].slice(1), 0]
].map(([h, p, i]) => [c[5](h, sc[i]), c[6](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[0],
    note: '以內部的 CButton 渲染；CButton 的所有 props（active、as、color、disabled、href、shape、size、toggle、type、variant）皆可使用並原樣傳入，下表一併列出。',
    props: [
      {
        name: 'disabledOnLoading',
        type: 'boolean',
        default: 'false',
        desc: '載入中是否同時停用按鈕。'
      },
      {
        name: 'loading',
        type: 'boolean',
        default: 'false',
        desc: '是否為載入中狀態：顯示 spinner 並加上 is-loading；父層變更時同步。'
      },
      {
        name: 'spinnerType',
        type: "'border' | 'grow'",
        default: "'border'",
        desc: '載入中 spinner 的樣式。'
      },
      {
        name: 'timeout',
        type: 'number',
        desc: '毫秒數；設定後每次點擊會立即進入載入中狀態，並在該時間後自動結束。'
      },
      {
        name: 'active',
        type: 'boolean',
        default: 'false',
        desc: '繼承自 CButton：是否為啟用（按下）狀態；父層變更時會同步，toggle 模式下點擊也會在內部切換。'
      },
      {
        name: 'as',
        type: 'string',
        default: "'button'",
        desc: '繼承自 CButton：渲染的標籤；有設定 href 時一律渲染為 a（僅在元件建立時判斷，之後變更 as 或 href 不會切換標籤）。'
      },
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        desc: '繼承自 CButton：按鈕顏色；搭配 variant 時套用對應的 outline／ghost 樣式。'
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        desc: '繼承自 CButton：停用按鈕：點擊時不會觸發 click；button／input 會加上 disabled 屬性，a 會加上 aria-disabled 與 tabindex="-1"。'
      },
      {
        name: 'href',
        type: 'string',
        desc: '繼承自 CButton：連結網址；設定後元件渲染為 a 並帶上 href。'
      },
      {
        name: 'shape',
        type: "'rounded' | 'rounded-top' | 'rounded-end' | 'rounded-bottom' | 'rounded-start' | 'rounded-circle' | 'rounded-pill' | 'rounded-0' | 'rounded-1' | 'rounded-2' | 'rounded-3'",
        desc: '繼承自 CButton：圓角樣式，直接作為 class 套用。'
      },
      {
        name: 'size',
        type: "'sm' | 'lg'",
        desc: '繼承自 CButton：按鈕尺寸。'
      },
      {
        name: 'toggle',
        type: 'boolean',
        default: 'false',
        desc: '繼承自 CButton：切換按鈕：點擊時阻止預設行為、切換 active 狀態並加上 aria-pressed。'
      },
      {
        name: 'type',
        type: "'button' | 'submit' | 'reset'",
        default: "'button'",
        desc: '繼承自 CButton：按鈕的 type 屬性；僅在渲染為 button／input 時套用。'
      },
      {
        name: 'variant',
        type: "'ghost' | 'outline'",
        desc: '繼承自 CButton：按鈕樣式變體。'
      }
    ],
    events: [
      {
        name: 'onClick',
        desc: '點擊時觸發；按鈕停用時不會觸發。'
      }
    ]
  }
]

export function LoadingButtonPage() {
  return (
    <>
      <h2 id="example">Example</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        {variants.map((v, i) => (
          <CLoadingButton key={i} color={c[1]} timeout={2000} variant={v}>
            {c[2]}
          </CLoadingButton>
        ))}
      </TestDocCard>

      <h2 id="spinners">Spinners</h2>
      <h3 id="border-default">Border (Default)</h3>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        {spinnerItems.map((item) => (
          <CLoadingButton
            key={item.color}
            color={item.color}
            variant={item.variant}
            timeout={2000}
          >
            {c[2]}
          </CLoadingButton>
        ))}
      </TestDocCard>

      <h3 id="grow">Grow</h3>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        {spinnerItems.map((item) => (
          <CLoadingButton
            key={item.color}
            color={item.color}
            spinnerType={c[3]}
            variant={item.variant}
            timeout={2000}
          >
            {c[2]}
          </CLoadingButton>
        ))}
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default LoadingButtonPage
