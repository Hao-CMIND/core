/**
 * 進度條組件文檔與實體驗證頁面 (ProgressPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CProgress } from '@/coreui/components/CProgress.jsx'
import { CProgressBar } from '@/coreui/components/CProgressBar.jsx'
import { CProgressStacked } from '@/coreui/components/CProgressStacked.jsx'

const basicValues = [0, 25, 50, 75, 100]
const heights = [1, 20]
const bgItems = [
  { color: 'success', value: 25 },
  { color: 'info', value: 50, dark: true },
  { color: 'warning', value: 75, dark: true },
  { color: 'danger', value: 100 },
]
const stackedItems = [
  { value: 15 },
  { color: 'success', value: 30 },
  { color: 'info', value: 20 },
]

const c = [
  'CProgress',
  'CProgressBar',
  'CProgressStacked',
  'Long label text for the progress bar, set to a dark color',
  'text-dark',
  'striped',
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script, isFragment = false) =>
    isFragment
      ? `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``,
]

const sc = [c[6]([c[0]]), c[6]([c[0], c[1]]), c[6]([c[2], c[0]])]
const s = Array(14).fill('')

for (const v of basicValues) {
  s[0] += `\n    <${c[0]} value={${v}} />`
  s[1] += `\n  ${c[0]}(value=${v})`
}

for (const h of heights) {
  s[2] += `\n    <${c[0]} height={${h}} value={25} />`
  s[3] += `\n  ${c[0]}(height=${h}, value=25)`
}

for (const { color, value, dark } of bgItems) {
  s[4] += `\n    <${c[0]} color="${color}" value={${value}} />`
  s[5] += `\n  ${c[0]}(color="${color}", value=${value})`

  const clsAttr = dark ? ` className="${c[4]}"` : ''
  const clsPug = dark ? `.${c[4]}` : ''
  s[6] += `\n    <${c[0]} color="${color}" value={${value}}>\n      <${c[1]}${clsAttr}>${value}%</${c[1]}>\n    </${c[0]}>`
  s[7] += `\n  ${c[0]}(color="${color}", value=${value})\n    ${c[1]}${clsPug} ${value}%`

  s[8] += `\n    <${c[0]} color="${color}" variant="${c[5]}" value={${value}} />`
  s[9] += `\n  ${c[0]}(color="${color}", variant="${c[5]}", value=${value})`

  s[10] += `\n    <${c[0]} color="${color}" variant="${c[5]}" animated value={${value}} />`
  s[11] += `\n  ${c[0]}(color="${color}", variant="${c[5]}", animated, value=${value})`
}

for (const { color, value } of stackedItems) {
  const colorAttr = color ? ` color="${color}"` : ''
  const colorPug = color ? `color="${color}", ` : ''
  s[12] += `\n      <${c[0]}${colorAttr} value={${value}} />`
  s[13] += `\n    ${c[0]}(${colorPug}value=${value})`
}

const ex = [
  [c[7](s[0].slice(1), sc[0], true), c[8](s[1].slice(1), sc[0])],
  [c[7](`  <${c[0]} value={25}>25%</${c[0]}>`, sc[0]), c[8](`  ${c[0]}(value=25) 25%`, sc[0])],
  [
    c[7](
      `  <${c[0]} value={10} color="success">\n    <${c[1]} className="overflow-visible ${c[4]} px-2">\n      ${c[3]}\n    </${c[1]}>\n  </${c[0]}>`,
      sc[1],
    ),
    c[8](
      `  ${c[0]}(value=10, color="success")\n    ${c[1]}.overflow-visible.${c[4]}.px-2\n      | ${c[3]}`,
      sc[1],
    ),
  ],
  [c[7](s[2].slice(1), sc[0], true), c[8](s[3].slice(1), sc[0])],
  [c[7](s[4].slice(1), sc[0], true), c[8](s[5].slice(1), sc[0])],
  [c[7](s[6].slice(1), sc[1], true), c[8](s[7].slice(1), sc[1])],
  [c[7](`  <${c[2]}>${s[12]}\n  </${c[2]}>`, sc[2]), c[8](`  ${c[2]}${s[13]}`, sc[2])],
  [c[7](s[8].slice(1), sc[0], true), c[8](s[9].slice(1), sc[0])],
  [c[7](s[10].slice(1), sc[0], true), c[8](s[11].slice(1), sc[0])],
]

const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'animated',
        type: 'boolean',
        default: 'false',
        desc: '進度條是否有動畫條紋。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂根容器 CSS 類別名稱。',
      },
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light'",
        desc: '進度條顏色（bg-{color}）。',
      },
      {
        name: 'height',
        type: 'number',
        desc: '進度容器的高度，單位 px。',
      },
      {
        name: 'progressBarClassName',
        type: 'string',
        desc: '額外套用在內部自動產生的進度條上的 class。',
      },
      {
        name: 'thin',
        type: 'boolean',
        default: 'false',
        desc: '是否使用細版進度條（progress-thin）。',
      },
      {
        name: 'value',
        type: 'number',
        default: '0',
        desc: '進度值 0–100（百分比）；在 CProgressStacked 內作為該段寬度百分比。',
      },
      {
        name: 'variant',
        type: "'striped'",
        desc: '進度條樣式，目前支援條紋（striped）。',
      },
      {
        name: 'white',
        type: 'boolean',
        default: 'false',
        desc: '是否使用白色版進度條（progress-white）。',
      },
    ],
  },
  {
    name: c[1],
    props: [
      {
        name: 'animated',
        type: 'boolean',
        default: 'false',
        desc: '是否有動畫條紋。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂進度條 CSS 類別名稱。',
      },
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light'",
        desc: '進度條顏色（bg-{color}）。',
      },
      {
        name: 'value',
        type: 'number',
        default: '0',
        desc: '進度值（百分比），設為進度條寬度。',
      },
      {
        name: 'variant',
        type: "'striped'",
        desc: '進度條樣式，目前支援條紋。',
      },
    ],
  },
  {
    name: c[2],
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂堆疊容器 CSS 類別名稱。',
      },
    ],
  },
]

export function ProgressPage() {
  return (
    <>
      <h2 id="basic-usage">Basic usage</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        {basicValues.map((v) => (
          <CProgress key={v} value={v} />
        ))}
      </TestDocCard>

      <h2 id="labels">Labels</h2>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CProgress value={25}>25%</CProgress>
      </TestDocCard>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CProgress value={10} color="success">
          <CProgressBar className="overflow-visible text-dark px-2">{c[3]}</CProgressBar>
        </CProgress>
      </TestDocCard>

      <h2 id="height">Height</h2>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        {heights.map((h) => (
          <CProgress key={h} height={h} value={25} />
        ))}
      </TestDocCard>

      <h2 id="backgrounds">Backgrounds</h2>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        {bgItems.map((item) => (
          <CProgress key={item.color} color={item.color} value={item.value} />
        ))}
      </TestDocCard>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        {bgItems.map((item) => (
          <CProgress key={item.color} color={item.color} value={item.value}>
            <CProgressBar className={item.dark ? c[4] : undefined}>{item.value}%</CProgressBar>
          </CProgress>
        ))}
      </TestDocCard>

      <h2 id="multiple-bars">Multiple bars</h2>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        <CProgressStacked>
          {stackedItems.map((item, idx) => (
            <CProgress key={idx} color={item.color} value={item.value} />
          ))}
        </CProgressStacked>
      </TestDocCard>

      <h2 id="striped">Striped</h2>
      <TestDocCard code={ex[7][0]} jsxCode={ex[7][0]} pugCode={ex[7][1]}>
        {bgItems.map((item) => (
          <CProgress
            key={item.color}
            color={item.color}
            variant={c[5]}
            value={item.value}
          />
        ))}
      </TestDocCard>

      <h2 id="animated-stripes">Animated stripes</h2>
      <TestDocCard code={ex[8][0]} jsxCode={ex[8][0]} pugCode={ex[8][1]}>
        {bgItems.map((item) => (
          <CProgress
            key={item.color}
            color={item.color}
            variant={c[5]}
            animated
            value={item.value}
          />
        ))}
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default ProgressPage
