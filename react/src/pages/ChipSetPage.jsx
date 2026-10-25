/**
 * ChipSet 標籤群組組件文檔與實體驗證頁面 (ChipSetPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CChipSet } from '@/coreui/components/CChipSet.jsx'
import { CButton } from '@/coreui/components/CButton.jsx'

const c = [
  'CChipSet',
  'CChip',
  'CButton',
  ['Apple', 'Banana', 'Cherry', 'Date'],
  ['Design', 'Development', 'Marketing', 'Sales'],
  ['Small', 'Medium', 'Large'],
  'mt-2 text-muted small',
  'Reset Chips',
  (list, reactImports = 'React', extra = '') =>
    `import ${reactImports} from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'${extra ? `\n${extra}` : ''}`,
]

const sc = [
  c[8]([c[0]]),
  c[8]([c[0]], 'React, { useState }'),
  c[8]([c[0], c[2]], 'React, { useState }'),
]

const ex = [
  // 0: Basic chip set
  [
    `${sc[0]}\n\nexport const Example = () => (\n  <${c[0]} chips={['Apple', 'Banana', 'Cherry', 'Date']} />\n)`,
    `${sc[0]}\n\nexport const Example = () => pug\`\n  ${c[0]}(chips=['Apple', 'Banana', 'Cherry', 'Date'])\n\``,
  ],
  // 1: Selectable chips
  [
    `${sc[1]}\n\nexport const Example = () => {\n  const [selected, setSelected] = useState(['Development', 'Sales'])\n\n  return (\n    <div>\n      <${c[0]}\n        selectable\n        chips={['Design', 'Development', 'Marketing', 'Sales']}\n        selected={selected}\n        onSelect={setSelected}\n      />\n      <div className="${c[6]}">Selected: {selected.join(', ') || 'None'}</div>\n    </div>\n  )\n}`,
    `${sc[1]}\n\nexport const Example = () => {\n  const [selected, setSelected] = useState(['Development', 'Sales'])\n\n  return pug\`\n    div\n      ${c[0]}(\n        selectable,\n        chips=['Design', 'Development', 'Marketing', 'Sales'],\n        selected=selected,\n        onSelect=setSelected\n      )\n      div.${c[6].replace(/ /g, '.')} Selected: #{selected.join(', ') || 'None'}\n  \`\n}`,
  ],
  // 2: Single selection
  [
    `${sc[1]}\n\nexport const Example = () => {\n  const [selected, setSelected] = useState(['Small'])\n\n  return (\n    <div>\n      <${c[0]}\n        selectable\n        selectionMode="single"\n        chips={['Small', 'Medium', 'Large']}\n        selected={selected}\n        onSelect={setSelected}\n      />\n      <div className="${c[6]}">Selected: {selected.join(', ') || 'None'}</div>\n    </div>\n  )\n}`,
    `${sc[1]}\n\nexport const Example = () => {\n  const [selected, setSelected] = useState(['Small'])\n\n  return pug\`\n    div\n      ${c[0]}(\n        selectable,\n        selectionMode="single",\n        chips=['Small', 'Medium', 'Large'],\n        selected=selected,\n        onSelect=setSelected\n      )\n      div.${c[6].replace(/ /g, '.')} Selected: #{selected.join(', ') || 'None'}\n  \`\n}`,
  ],
  // 3: Filter chips
  [
    `${sc[1]}\n\nexport const Example = () => {\n  const [selected, setSelected] = useState(['Development', 'Sales'])\n\n  return (\n    <div>\n      <${c[0]}\n        filter\n        chips={['Design', 'Development', 'Marketing', 'Sales']}\n        selected={selected}\n        onSelect={setSelected}\n      />\n      <div className="${c[6]}">Selected: {selected.join(', ') || 'None'}</div>\n    </div>\n  )\n}`,
    `${sc[1]}\n\nexport const Example = () => {\n  const [selected, setSelected] = useState(['Development', 'Sales'])\n\n  return pug\`\n    div\n      ${c[0]}(\n        filter,\n        chips=['Design', 'Development', 'Marketing', 'Sales'],\n        selected=selected,\n        onSelect=setSelected\n      )\n      div.${c[6].replace(/ /g, '.')} Selected: #{selected.join(', ') || 'None'}\n  \`\n}`,
  ],
  // 4: Removable chips
  [
    `${sc[2]}\n\nexport const Example = () => {\n  const initialChips = [\n    { value: 'filter-one', label: 'Filter one' },\n    { value: 'filter-two', label: 'Filter two' },\n    { value: 'filter-three', label: 'Filter three', disabled: true },\n  ]\n  const [chips, setChips] = useState(initialChips)\n\n  const handleRemove = (val) => {\n    setChips((prev) => prev.filter((item) => (typeof item === 'string' ? item : item.value) !== val))\n  }\n\n  const resetChips = () => {\n    setChips(initialChips)\n  }\n\n  return (\n    <div>\n      <${c[0]}\n        removable\n        chips={chips}\n        onRemove={handleRemove}\n      />\n      {chips.length === 0 && (\n        <${c[2]} size="sm" color="secondary" className="mt-2" onClick={resetChips}>\n          ${c[7]}\n        </${c[2]}>\n      )}\n    </div>\n  )\n}`,
    `${sc[2]}\n\nexport const Example = () => {\n  const initialChips = [\n    { value: 'filter-one', label: 'Filter one' },\n    { value: 'filter-two', label: 'Filter two' },\n    { value: 'filter-three', label: 'Filter three', disabled: true },\n  ]\n  const [chips, setChips] = useState(initialChips)\n\n  const handleRemove = (val) => {\n    setChips((prev) => prev.filter((item) => (typeof item === 'string' ? item : item.value) !== val))\n  }\n\n  const resetChips = () => {\n    setChips(initialChips)\n  }\n\n  return pug\`\n    div\n      ${c[0]}(\n        removable,\n        chips=chips,\n        onRemove=handleRemove\n      )\n      if chips.length === 0\n        ${c[2]}.mt-2(size="sm", color="secondary", onClick=resetChips) ${c[7]}\n  \`\n}`,
  ],
]

const apiItems = [
  {
    name: 'CChipSet',
    note: '其餘屬性（含 className）會落在根容器元素（as 指定的標籤，class 含 chip-set）上。',
    props: [
      {
        name: 'ariaRemoveLabel',
        type: 'string',
        default: "'Remove'",
        desc: '所有子 chip 移除按鈕共用的 aria-label。',
      },
      {
        name: 'as',
        type: 'string | React.ElementType',
        default: "'div'",
        desc: '渲染容器所用的 HTML 標籤。',
      },
      {
        name: 'chips',
        type: 'Array<string | { value: string, label?: string }>',
        desc: '以資料產生 chips；字串同時作為 value 與顯示文字，物件的 value 為識別值、label 為顯示文字。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂容器 CSS 類別名稱。',
      },
      {
        name: 'defaultChips',
        type: 'Array<string | { value: string, label?: string }>',
        desc: '非受控模式時的初始 chips 陣列。',
      },
      {
        name: 'defaultSelected',
        type: 'string[]',
        desc: '非受控模式時的初始選取 values。',
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        desc: '停用整組 chips（chip 本身未指定 disabled 時沿用）。',
      },
      {
        name: 'filter',
        type: 'boolean',
        default: 'false',
        desc: '讓 chips 使用篩選樣式（chip 本身未指定 filter 時沿用）。',
      },
      {
        name: 'removable',
        type: 'boolean',
        default: 'false',
        desc: '讓 chips 顯示移除按鈕（chip 本身未指定 removable 時沿用）。',
      },
      {
        name: 'removeIcon',
        type: 'React.ReactNode',
        desc: '所有 chips 共用的移除圖示。',
      },
      {
        name: 'selectable',
        type: 'boolean',
        default: 'false',
        desc: '讓 chips 可選取（chip 本身未指定 selectable 時沿用）。',
      },
      {
        name: 'selected',
        type: 'string[]',
        desc: '受控模式下的已選取 chip values 清單。',
      },
      {
        name: 'selectedIcon',
        type: 'React.ReactNode',
        desc: '所有 filter chips 共用的選取勾選圖示。',
      },
      {
        name: 'selectionMode',
        type: "'single' | 'multiple'",
        default: "'multiple'",
        desc: '選取模式：單選或多選。',
      },
    ],
    events: [
      {
        name: 'onKeyDown',
        args: '(event: React.KeyboardEvent) => void',
        desc: '按下鍵盤按鍵時觸發，支援方向鍵與 Home/End 巡覽焦點。',
      },
      {
        name: 'onRemove',
        args: '(value: string, event: React.MouseEvent | React.KeyboardEvent) => void',
        desc: '任一 chip 被移除時觸發。',
      },
      {
        name: 'onSelect',
        args: '(selectedValues: string[]) => void',
        desc: '選取狀態發生改變時觸發。',
      },
    ],
  },
]

export function ChipSetPage() {
  const [selected2, setSelected2] = useState(['Development', 'Sales'])
  const [selected3, setSelected3] = useState(['Small'])
  const [selected4, setSelected4] = useState(['Development', 'Sales'])
  const initialChips5 = [
    { value: 'filter-one', label: 'Filter one' },
    { value: 'filter-two', label: 'Filter two' },
    { value: 'filter-three', label: 'Filter three', disabled: true },
  ]
  const [chips5, setChips5] = useState(initialChips5)

  const handleRemove5 = (val) => {
    setChips5((prev) =>
      prev.filter((item) => (typeof item === 'string' ? item : item.value) !== val),
    )
  }

  const resetChips5 = () => {
    setChips5(initialChips5)
  }

  return (
    <>
      <h2 id="basic-chip-set">Basic chip set</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CChipSet chips={c[3]} />
      </TestDocCard>

      <h2 id="selectable-chips">Selectable chips</h2>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <div>
          <CChipSet
            selectable
            chips={c[4]}
            selected={selected2}
            onSelect={setSelected2}
          />
          <div className={c[6]}>Selected: {selected2.join(', ') || 'None'}</div>
        </div>
      </TestDocCard>

      <h3 id="single-selection">Single selection</h3>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <div>
          <CChipSet
            selectable
            selectionMode="single"
            chips={c[5]}
            selected={selected3}
            onSelect={setSelected3}
          />
          <div className={c[6]}>Selected: {selected3.join(', ') || 'None'}</div>
        </div>
      </TestDocCard>

      <h2 id="filter-chips">Filter chips</h2>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <div>
          <CChipSet
            filter
            chips={c[4]}
            selected={selected4}
            onSelect={setSelected4}
          />
          <div className={c[6]}>Selected: {selected4.join(', ') || 'None'}</div>
        </div>
      </TestDocCard>

      <h2 id="removable-chips">Removable chips</h2>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <div>
          <CChipSet removable chips={chips5} onRemove={handleRemove5} />
          {chips5.length === 0 && (
            <CButton size="sm" color="secondary" className="mt-2" onClick={resetChips5}>
              {c[7]}
            </CButton>
          )}
        </div>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default ChipSetPage
