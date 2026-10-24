/**
 * 範圍滑桿高級組件文檔與實體驗證頁面 (RangeSliderPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CRangeSlider } from '@/coreui/components/CRangeSlider.jsx'

const multiVals = [
  [20, 40],
  [20, 40, 60],
  [20, 40, 60, 80]
]
const vertVals = [20, [20, 80], [20, 80, 100]]
const pairVals = [50, [50, 75]]
const trackVals = [50, [50, 75], [25, 50, 75]]
const prices = [0, 250, 500, 1000]
const priceLabels = prices.map((value) => ({ value, label: `$${value}` }))
const tempLabels = [
  { value: -50, label: '-50°C', className: 'text-info' },
  { value: 0, label: '0°C', style: { fontWeight: 'bold' } },
  { value: 20, label: '20°C', className: ['text-warning'] },
  { value: 100, label: '100°C', className: 'text-danger' }
]

const c = [
  'CRangeSlider',
  ['Low', 'Medium', 'High'],
  'Selected value: ',
  ['Start', 'Middle', 'End'],
  "labels={['Low', 'Medium', 'High']}",
  "labels=['Low', 'Medium', 'High']",
  "labels={['Start', 'Middle', 'End']}",
  "labels=['Start', 'Middle', 'End']",
  `[\n        {\n          value: -50,\n          label: '-50°C',\n          className: 'text-info',\n        },\n        {\n          value: 0,\n          label: '0°C',\n          style: {\n            fontWeight: 'bold',\n          },\n        },\n        {\n          value: 20,\n          label: '20°C',\n          className: ['text-warning'],\n        },\n        {\n          value: 100,\n          label: '100°C',\n          className: 'text-danger',\n        },\n      ]`,
  (v) => (Array.isArray(v) ? `[${v.join(', ')}]` : v),
  (list, stateDecl = '', pkg = '@coreui/react-pro') => {
    const hook = stateDecl ? ', { useState }' : ''
    return `import React${hook} from 'react'\nimport { ${list.join(', ')} } from '${pkg}'`
  },
  (body, script, isFragment = false, stateDecl = '') => {
    if (stateDecl) {
      return `${script}\n\nexport const Example = () => {\n  ${stateDecl}\n\n  return (\n    <>\n${body}\n    </>\n  )\n}`
    }
    return isFragment
      ? `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const Example = () => (\n${body}\n)`
  },
  (body, script, stateDecl = '') => {
    if (stateDecl) {
      return `${script}\n\nexport const Example = () => {\n  ${stateDecl}\n\n  return pug\`\n${body}\n  \`\n}`
    }
    return `${script}\n\nexport const Example = () => pug\`\n${body}\n\``
  }
]

const sc = [c[10]([c[0]]), c[10]([c[0]], 'true')]

const s = Array(13).fill('')

for (const v of multiVals) {
  const fv = c[9](v)
  s[0] += `\n    <${c[0]} className="mb-3" value={${fv}} />`
  s[1] += `\n    ${c[0]}.mb-3(value=${fv})`
}

vertVals.forEach((v, i) => {
  const fv = c[9](v)
  s[2] += `\n      <${c[0]}${i < 2 ? ' className="me-3"' : ''} value={${fv}} vertical />`
  s[3] += `\n      ${c[0]}${i < 2 ? '.me-3' : ''}(value=${fv}, vertical)`
})

pairVals.forEach((v, i) => {
  const fv = c[9](v)
  const hCls = i === 0 ? ' className="mb-3"' : ''
  const pCls = i === 0 ? '.mb-3' : ''
  s[4] += `\n    <${c[0]}${hCls} value={${fv}} disabled />`
  s[5] += `\n    ${c[0]}${pCls}(value=${fv}, disabled)`
  s[6] += `\n    <${c[0]}${hCls} min={-50} max={150} value={${fv}} />`
  s[7] += `\n    ${c[0]}${pCls}(min=-50, max=150, value=${fv})`
  s[8] += `\n    <${c[0]}${hCls} step={0.25} value={${fv}} />`
  s[9] += `\n    ${c[0]}${pCls}(step=0.25, value=${fv})`
})

trackVals.forEach((v, i) => {
  const fv = c[9](v)
  s[10] += `\n    <${c[0]}${i < 2 ? ' className="mb-3"' : ''} track={false} value={${fv}} />`
  s[11] += `\n    ${c[0]}${i < 2 ? '.mb-3' : ''}(track=false, value=${fv})`
})

for (const v of prices) {
  s[12] += `\n        {\n          value: ${v},\n          label: '$${v}',\n        },`
}
const priceLabelsStr = `[${s[12]}\n      ]`

const vModelDecl = 'const [selected, setSelected] = useState(2)'

const ex = [
  [
    c[11](`  <${c[0]} value={[25, 75]} ${c[4]} />`, sc[0]),
    c[12](`  ${c[0]}(value=[25, 75], ${c[5]})`, sc[0])
  ],
  [
    c[11](
      `    <${c[0]}\n      value={selected}\n      onChange={setSelected}\n      ${c[4]}\n    />\n    <div className="mt-3">${c[2]}{Array.isArray(selected) ? \`[\${selected.join(', ')}]\` : selected}</div>`,
      sc[1],
      true,
      vModelDecl
    ),
    c[12](
      `    ${c[0]}(\n      value=selected,\n      onChange=setSelected,\n      ${c[5]}\n    )\n    div.mt-3 ${c[2]}#{Array.isArray(selected) ? \`[\${selected.join(', ')}]\` : selected}`,
      sc[1],
      vModelDecl
    )
  ],
  [
    c[11](`  <${c[0]} value={50} />`, sc[0]),
    c[12](`  ${c[0]}(value=50)`, sc[0])
  ],
  [c[11](s[0].slice(1), sc[0], true), c[12](s[1].slice(1), sc[0])],
  [
    c[11](`    <div className="d-flex">${s[2]}\n    </div>`, sc[0]),
    c[12](`    div.d-flex${s[3]}`, sc[0])
  ],
  [c[11](s[4].slice(1), sc[0], true), c[12](s[5].slice(1), sc[0])],
  [c[11](s[6].slice(1), sc[0], true), c[12](s[7].slice(1), sc[0])],
  [c[11](s[8].slice(1), sc[0], true), c[12](s[9].slice(1), sc[0])],
  [
    c[11](`  <${c[0]} distance={10} value={[50, 75]} />`, sc[0]),
    c[12](`  ${c[0]}(distance=10, value=[50, 75])`, sc[0])
  ],
  [
    c[11](`  <${c[0]} ${c[6]} value={[30, 70]} />`, sc[0]),
    c[12](`  ${c[0]}(${c[7]}, value=[30, 70])`, sc[0])
  ],
  [
    c[11](
      `  <${c[0]}\n    min={-50}\n    max={100}\n    labels=${c[8]}\n    tooltipsFormat={(value) => \`\${value}°C\`}\n    value={[-10, 40]}\n  />`,
      sc[0]
    ),
    c[12](
      `  ${c[0]}(\n    min=-50,\n    max=100,\n    labels=${c[8]},\n    tooltipsFormat=(value) => \`\${value}°C\`,\n    value=[-10, 40]\n  )`,
      sc[0]
    )
  ],
  [
    c[11](`  <${c[0]} clickableLabels={false} ${c[4]} value={[20, 80]} />`, sc[0]),
    c[12](`  ${c[0]}(\n    clickableLabels=false,\n    ${c[5]},\n    value=[20, 80]\n  )`, sc[0])
  ],
  [
    c[11](`  <${c[0]} tooltips={false} value={[40, 60]} />`, sc[0]),
    c[12](`  ${c[0]}(tooltips=false, value=[40, 60])`, sc[0])
  ],
  [
    c[11](
      `  <${c[0]}\n    max={1000}\n    labels=${priceLabelsStr}\n    tooltipsFormat={(value) => \`$\${value}\`}\n    value={[100, 350]}\n  />`,
      sc[0]
    ),
    c[12](
      `  ${c[0]}(\n    max=1000,\n    labels=${priceLabelsStr},\n    tooltipsFormat=(value) => \`$\${value}\`,\n    value=[100, 350]\n  )`,
      sc[0]
    )
  ],
  [c[11](s[10].slice(1), sc[0], true), c[12](s[11].slice(1), sc[0])]
]

const apiItems = [
  {
    name: 'CRangeSlider',
    props: [
      {
        name: 'ariaLabels',
        type: 'string[]',
        desc: '各滑桿的 aria-label，依索引對應；未提供時單一滑桿不顯示，兩顆為 "Minimum value" / "Maximum value"，其餘為 "Value n"。'
      },
      { name: 'className', type: 'string', desc: '自訂根容器 CSS 類別名稱。' },
      {
        name: 'clickableLabels',
        type: 'boolean',
        default: 'true',
        desc: '點擊 labels 時，是否將最接近的滑桿移動到該標籤對應的值。'
      },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用滑桿，無法拖曳、點擊軌道或點擊標籤。' },
      { name: 'distance', type: 'number', default: '0', desc: '相鄰兩顆滑桿之間至少需保持的間距（以值計算）。' },
      {
        name: 'labels',
        type: '(string | number | { label: string | number, value?: number, style?: object, className?: string })[]',
        default: '[]',
        desc: '軌道下方（垂直時為旁邊）的標籤。純字串／數字會依索引等距分佈；物件可用 value 指定位置、label 指定顯示內容。'
      },
      { name: 'max', type: 'number', default: '100', desc: '最大值。' },
      { name: 'min', type: 'number', default: '0', desc: '最小值。' },
      {
        name: 'name',
        type: 'string | string[]',
        default: "''",
        desc: '滑桿 input 的 name：傳字串時各 input 為 "name-索引"，傳陣列時依索引取用。'
      },
      { name: 'step', type: 'number', default: '1', desc: '滑桿的步進值，同時用於點擊／拖曳軌道時的取整。' },
      { name: 'tooltips', type: 'boolean', default: 'true', desc: '是否在每顆滑桿上方顯示目前值的提示框。' },
      {
        name: 'tooltipsFormat',
        type: '(value: number) => string | number',
        desc: '格式化提示框顯示內容的函式；未提供則顯示原始數值。'
      },
      {
        name: 'track',
        type: "boolean | 'fill'",
        default: "'fill'",
        desc: "是否為軌道填上選取範圍的底色。true 與 'fill' 行為相同，false 則不填色。"
      },
      {
        name: 'value',
        type: 'number | number[]',
        default: '[0]',
        desc: '滑桿的值；陣列長度決定滑桿數量。'
      },
      { name: 'vertical', type: 'boolean', default: 'false', desc: '改為垂直方向顯示。' }
    ],
    events: [
      {
        name: 'onChange',
        args: '(value: number[]) => void',
        desc: '輸入、拖曳、點擊軌道或點擊標籤造成值改變時觸發，回傳所有滑桿的目前值。'
      }
    ]
  }
]

export function RangeSliderPage() {
  const [selected, setSelected] = useState(2)

  return (
    <>
      <style>{`
        .range-slider {
          --cui-range-slider-thumb-width: var(--range-slider-thumb-width, 1rem);
          --cui-range-slider-thumb-height: var(--range-slider-thumb-height, 1rem);
          --cui-range-slider-track-in-range-bg: var(--range-slider-track-in-range-bg, rgba(var(--cui-primary-rgb, 88, 86, 214), 0.5));
        }
      `}</style>

      <h2 id="overview">Overview</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CRangeSlider value={[25, 75]} labels={c[1]} />
      </TestDocCard>

      <h3 id="vmodel">vModel</h3>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CRangeSlider value={selected} onChange={setSelected} labels={c[1]} />
        <div className="mt-3">
          {c[2]}
          {Array.isArray(selected) ? `[${selected.join(', ')}]` : selected}
        </div>
      </TestDocCard>

      <h2 id="basic-react-range-slider">Basic React Range Slider</h2>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CRangeSlider value={50} />
      </TestDocCard>

      <h2 id="multiple-handles">Multiple handles</h2>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        {multiVals.map((v, i) => (
          <CRangeSlider key={i} className="mb-3" value={v} />
        ))}
      </TestDocCard>

      <h2 id="vertical-range-slider">Vertical Range Slider</h2>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <div className="d-flex">
          {vertVals.map((v, i) => (
            <CRangeSlider
              key={i}
              className={i < 2 ? 'me-3' : undefined}
              value={v}
              vertical
            />
          ))}
        </div>
      </TestDocCard>

      <h2 id="disabled">Disabled</h2>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        {pairVals.map((v, i) => (
          <CRangeSlider
            key={i}
            className={i === 0 ? 'mb-3' : undefined}
            value={v}
            disabled
          />
        ))}
      </TestDocCard>

      <h2 id="min-and-max">Min and max</h2>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        {pairVals.map((v, i) => (
          <CRangeSlider
            key={i}
            className={i === 0 ? 'mb-3' : undefined}
            min={-50}
            max={150}
            value={v}
          />
        ))}
      </TestDocCard>

      <h2 id="steps">Steps</h2>
      <TestDocCard code={ex[7][0]} jsxCode={ex[7][0]} pugCode={ex[7][1]}>
        {pairVals.map((v, i) => (
          <CRangeSlider
            key={i}
            className={i === 0 ? 'mb-3' : undefined}
            step={0.25}
            value={v}
          />
        ))}
      </TestDocCard>

      <h2 id="distance">Distance</h2>
      <TestDocCard code={ex[8][0]} jsxCode={ex[8][0]} pugCode={ex[8][1]}>
        <CRangeSlider distance={10} value={[50, 75]} />
      </TestDocCard>

      <h2 id="labels">Labels</h2>
      <TestDocCard code={ex[9][0]} jsxCode={ex[9][0]} pugCode={ex[9][1]}>
        <CRangeSlider labels={c[3]} value={[30, 70]} />
      </TestDocCard>

      <h3 id="labels-customization">Labels customization</h3>
      <TestDocCard code={ex[10][0]} jsxCode={ex[10][0]} pugCode={ex[10][1]}>
        <CRangeSlider
          min={-50}
          max={100}
          labels={tempLabels}
          tooltipsFormat={(value) => `${value}°C`}
          value={[-10, 40]}
        />
      </TestDocCard>

      <h3 id="clickable-labels">Clickable labels</h3>
      <TestDocCard code={ex[11][0]} jsxCode={ex[11][0]} pugCode={ex[11][1]}>
        <CRangeSlider clickableLabels={false} labels={c[1]} value={[20, 80]} />
      </TestDocCard>

      <h2 id="tooltips">Tooltips</h2>
      <TestDocCard code={ex[12][0]} jsxCode={ex[12][0]} pugCode={ex[12][1]}>
        <CRangeSlider tooltips={false} value={[40, 60]} />
      </TestDocCard>

      <h3 id="tooltips-formatting">Tooltips formatting</h3>
      <TestDocCard code={ex[13][0]} jsxCode={ex[13][0]} pugCode={ex[13][1]}>
        <CRangeSlider
          max={1000}
          labels={priceLabels}
          tooltipsFormat={(value) => `$${value}`}
          value={[100, 350]}
        />
      </TestDocCard>

      <h2 id="track">Track</h2>
      <h3 id="disable-filling">Disable filling</h3>
      <TestDocCard code={ex[14][0]} jsxCode={ex[14][0]} pugCode={ex[14][1]}>
        {trackVals.map((v, i) => (
          <CRangeSlider
            key={i}
            className={i < 2 ? 'mb-3' : undefined}
            track={false}
            value={v}
          />
        ))}
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default RangeSliderPage
