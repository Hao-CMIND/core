/**
 * ChipInput 標籤輸入組件文檔與實體驗證頁面 (ChipInputPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CChipInput } from '@/coreui/components/CChipInput.jsx'
import { CForm } from '@/coreui/components/CForm.jsx'
import { CButton } from '@/coreui/components/CButton.jsx'

const c = [
  'CChipInput',
  'CForm',
  'CButton',
  'mt-2 text-muted',
  'mt-3 text-muted small',
  'mt-3 text-body-secondary',
  'Type and press Enter...',
  'Add skill...',
  'Add color name (primary, secondary, etc.)',
  'Try adding: primary, secondary, success, danger, warning, info',
  'Add tagged items...',
  'Type and use ; to separate...',
  'Use semicolon (;) as separator',
  'Separator disabled - use Enter key to create chips',
  'Max 5 chips',
  'Must press Enter',
  "Blurring won't create a chip - you must press Enter",
  'Click chips to select them...',
  'No chips selected',
  'Add tags...',
  'Submit',
  'Form submitted with tags: ',
  'Type to trigger events...',
  'Event Log:',
  'Add more...',
  'No changes yet',
  'Try pasting: apple,banana,cherry',
  'Paste comma-separated values to create multiple chips at once',
  'Add recipients...',
  'Your skills',
  'Type skills...',
  'Product Tags',
  'Add product tags (comma separated)...',
  (used, rem) => `${used} of 5 chips used (${rem} remaining)`,
  (vals) => `Current values: ${vals}`,
  (vals) => `Last change: ${vals}`,
  (list, reactImports = 'React', extra = '') =>
    `import ${reactImports} from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'${extra ? `\n${extra}` : ''}`,
]

const sc = [
  c[36]([c[0]], 'React, { useState }'),
  c[36]([c[0]]),
  c[36]([c[0], c[1], c[2]], 'React, { useState }'),
]

const ex = [
  // 0: Basic example
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const [tags, setTags] = useState([])\n\n  return (\n    <${c[0]} value={tags} onChange={setTags} placeholder="${c[6]}" />\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const [tags, setTags] = useState([])\n\n  return pug\`\n    ${c[0]}(value=tags, onChange=setTags, placeholder="${c[6]}")\n  \`\n}`,
  ],
  // 1: With label
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const [skills, setSkills] = useState(['JavaScript', 'React'])\n\n  return (\n    <${c[0]}\n      id="skills-input"\n      value={skills}\n      onChange={setSkills}\n      label="Skills"\n      placeholder="${c[7]}"\n    />\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const [skills, setSkills] = useState(['JavaScript', 'React'])\n\n  return pug\`\n    ${c[0]}#skills-input(\n      value=skills,\n      onChange=setSkills,\n      label="Skills",\n      placeholder="${c[7]}"\n    )\n  \`\n}`,
  ],
  // 2: Sizes
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const [sizeSm, setSizeSm] = useState(['Small'])\n  const [sizeMd, setSizeMd] = useState(['Default'])\n  const [sizeLg, setSizeLg] = useState(['Large'])\n\n  return (\n    <div>\n      <div className="mb-3">\n        <${c[0]} id="size-sm" size="sm" value={sizeSm} onChange={setSizeSm} label="Small" placeholder="Small size..." />\n      </div>\n      <div className="mb-3">\n        <${c[0]} id="size-md" value={sizeMd} onChange={setSizeMd} label="Default" placeholder="Default size..." />\n      </div>\n      <div>\n        <${c[0]} id="size-lg" size="lg" value={sizeLg} onChange={setSizeLg} label="Large" placeholder="Large size..." />\n      </div>\n    </div>\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const [sizeSm, setSizeSm] = useState(['Small'])\n  const [sizeMd, setSizeMd] = useState(['Default'])\n  const [sizeLg, setSizeLg] = useState(['Large'])\n\n  return pug\`\n    div\n      div.mb-3\n        ${c[0]}#size-sm(size="sm", value=sizeSm, onChange=setSizeSm, label="Small", placeholder="Small size...")\n      div.mb-3\n        ${c[0]}#size-md(value=sizeMd, onChange=setSizeMd, label="Default", placeholder="Default size...")\n      div\n        ${c[0]}#size-lg(size="lg", value=sizeLg, onChange=setSizeLg, label="Large", placeholder="Large size...")\n  \`\n}`,
  ],
  // 3: Color variants
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const [colorTags, setColorTags] = useState(['primary', 'success', 'danger'])\n\n  return (\n    <div>\n      <${c[0]}\n        value={colorTags}\n        onChange={setColorTags}\n        chipClassName={(value) => \`chip-\${value}\`}\n        placeholder="${c[8]}"\n      />\n      <p className="${c[3]}">\n        <small>${c[9]}</small>\n      </p>\n    </div>\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const [colorTags, setColorTags] = useState(['primary', 'success', 'danger'])\n\n  return pug\`\n    div\n      ${c[0]}(\n        value=colorTags,\n        onChange=setColorTags,\n        chipClassName=(value) => \\\`chip-\\\${value}\\\`,\n        placeholder="${c[8]}"\n      )\n      p.${c[3].replace(/ /g, '.')}\n        small ${c[9]}\n  \`\n}`,
  ],
  // 4: Static chip class
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const [tags, setTags] = useState(['Feature', 'Bug'])\n\n  return (\n    <${c[0]}\n      value={tags}\n      onChange={setTags}\n      chipClassName="chip-info"\n      placeholder="${c[10]}"\n    />\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const [tags, setTags] = useState(['Feature', 'Bug'])\n\n  return pug\`\n    ${c[0]}(\n      value=tags,\n      onChange=setTags,\n      chipClassName="chip-info",\n      placeholder="${c[10]}"\n    )\n  \`\n}`,
  ],
  // 5: Separator
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const [tags, setTags] = useState(['Alpha', 'Beta'])\n\n  return (\n    <div>\n      <${c[0]} value={tags} onChange={setTags} separator=";" placeholder="${c[11]}" />\n      <p className="${c[3]}">\n        <small>${c[12]}</small>\n      </p>\n    </div>\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const [tags, setTags] = useState(['Alpha', 'Beta'])\n\n  return pug\`\n    div\n      ${c[0]}(value=tags, onChange=setTags, separator=";", placeholder="${c[11]}")\n      p.${c[3].replace(/ /g, '.')}\n        small ${c[12]}\n  \`\n}`,
  ],
  // 6: No separator
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const [tags, setTags] = useState(['First', 'Second'])\n\n  return (\n    <div>\n      <${c[0]} value={tags} onChange={setTags} separator={null} placeholder="${c[6]}" />\n      <p className="${c[3]}">\n        <small>${c[13]}</small>\n      </p>\n    </div>\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const [tags, setTags] = useState(['First', 'Second'])\n\n  return pug\`\n    div\n      ${c[0]}(value=tags, onChange=setTags, separator=null, placeholder="${c[6]}")\n      p.${c[3].replace(/ /g, '.')}\n        small ${c[13]}\n  \`\n}`,
  ],
  // 7: Maximum chips
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const [tags, setTags] = useState(['One', 'Two', 'Three'])\n\n  return (\n    <div>\n      <${c[0]} value={tags} onChange={setTags} maxChips={5} placeholder="${c[14]}" />\n      <p className="${c[3]}">\n        <small>{\`\${tags.length} of 5 chips used (\${5 - tags.length} remaining)\`}</small>\n      </p>\n    </div>\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const [tags, setTags] = useState(['One', 'Two', 'Three'])\n\n  return pug\`\n    div\n      ${c[0]}(value=tags, onChange=setTags, maxChips=5, placeholder="${c[14]}")\n      p.${c[3].replace(/ /g, '.')}\n        small #{\`\${tags.length} of 5 chips used (\${5 - tags.length} remaining)\`}\n  \`\n}`,
  ],
  // 8: Create on blur
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const [tags, setTags] = useState(['EnterOnly'])\n\n  return (\n    <div>\n      <${c[0]} value={tags} onChange={setTags} createOnBlur={false} placeholder="${c[15]}" />\n      <p className="${c[3]}">\n        <small>${c[16]}</small>\n      </p>\n    </div>\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const [tags, setTags] = useState(['EnterOnly'])\n\n  return pug\`\n    div\n      ${c[0]}(value=tags, onChange=setTags, createOnBlur=false, placeholder="${c[15]}")\n      p.${c[3].replace(/ /g, '.')}\n        small ${c[16]}\n  \`\n}`,
  ],
  // 9: Disabled
  [
    `${sc[1]}\n\nexport const Example = () => (\n  <${c[0]} disabled defaultValue={['React', 'Vue', 'Angular']} />\n)`,
    `${sc[1]}\n\nexport const Example = () => pug\`\n  ${c[0]}(disabled, defaultValue=['React', 'Vue', 'Angular'])\n\``,
  ],
  // 10: Readonly
  [
    `${sc[1]}\n\nexport const Example = () => (\n  <${c[0]} readOnly defaultValue={['Read', 'Only', 'Chips']} />\n)`,
    `${sc[1]}\n\nexport const Example = () => pug\`\n  ${c[0]}(readOnly, defaultValue=['Read', 'Only', 'Chips'])\n\``,
  ],
  // 11: Selectable chips
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const [items, setItems] = useState(['Design', 'Code', 'Test'])\n  const [selectedItems, setSelectedItems] = useState([])\n\n  return (\n    <div>\n      <${c[0]}\n        value={items}\n        onChange={setItems}\n        selectable\n        placeholder="${c[17]}"\n        onSelect={setSelectedItems}\n      />\n      <p className="${c[4]}">\n        {selectedItems.length ? \`Selected: \${selectedItems.join(', ')}\` : '${c[18]}'}\n      </p>\n    </div>\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const [items, setItems] = useState(['Design', 'Code', 'Test'])\n  const [selectedItems, setSelectedItems] = useState([])\n\n  return pug\`\n    div\n      ${c[0]}(\n        value=items,\n        onChange=setItems,\n        selectable,\n        placeholder="${c[17]}",\n        onSelect=setSelectedItems\n      )\n      p.${c[4].replace(/ /g, '.')}\n        | #{selectedItems.length ? \`Selected: \${selectedItems.join(', ')}\` : '${c[18]}'}\n  \`\n}`,
  ],
  // 12: Form integration
  [
    `${sc[2]}\n\nexport const Example = () => {\n  const [tags, setTags] = useState(['CoreUI', 'React'])\n  const [submittedTags, setSubmittedTags] = useState([])\n  const [submitted, setSubmitted] = useState(false)\n\n  const handleSubmit = (e) => {\n    e.preventDefault()\n    setSubmittedTags([...tags])\n    setSubmitted(true)\n  }\n\n  return (\n    <${c[1]} onSubmit={handleSubmit}>\n      <${c[0]} value={tags} onChange={setTags} name="tags" label="Tags" placeholder="${c[19]}" />\n      <${c[2]} type="submit" color="primary" className="mt-2">\n        ${c[20]}\n      </${c[2]}>\n      {submitted && (\n        <div className="mt-2 text-success">\n          <small>${c[21]}{submittedTags.join(', ')}</small>\n        </div>\n      )}\n    </${c[1]}>\n  )\n}`,
    `${sc[2]}\n\nexport const Example = () => {\n  const [tags, setTags] = useState(['CoreUI', 'React'])\n  const [submittedTags, setSubmittedTags] = useState([])\n  const [submitted, setSubmitted] = useState(false)\n\n  const handleSubmit = (e) => {\n    e.preventDefault()\n    setSubmittedTags([...tags])\n    setSubmitted(true)\n  }\n\n  return pug\`\n    ${c[1]}(onSubmit=handleSubmit)\n      ${c[0]}(value=tags, onChange=setTags, name="tags", label="Tags", placeholder="${c[19]}")\n      ${c[2]}.mt-2(type="submit", color="primary") ${c[20]}\n      if submitted\n        div.mt-2.text-success\n          small ${c[21]}#{submittedTags.join(', ')}\n  \`\n}`,
  ],
  // 13: Events
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const [tags, setTags] = useState(['Event1', 'Event2'])\n  const [events, setEvents] = useState([])\n\n  const onAdd = (value) => setEvents((prev) => [...prev, { type: 'add', value }])\n  const onRemove = (value) => setEvents((prev) => [...prev, { type: 'remove', value }])\n\n  return (\n    <div>\n      <${c[0]} value={tags} onChange={setTags} placeholder="${c[22]}" onAdd={onAdd} onRemove={onRemove} />\n      {events.length > 0 && (\n        <div className="mt-3 p-3 bg-light rounded">\n          <h6>${c[23]}</h6>\n          <ul className="list-unstyled small mb-0">\n            {events.slice(-5).map((evt, idx) => (\n              <li key={idx}>\n                <span className="badge bg-secondary me-2">{evt.type}</span>\n                {evt.value}\n              </li>\n            ))}\n          </ul>\n        </div>\n      )}\n    </div>\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const [tags, setTags] = useState(['Event1', 'Event2'])\n  const [events, setEvents] = useState([])\n\n  const onAdd = (value) => setEvents((prev) => [...prev, { type: 'add', value }])\n  const onRemove = (value) => setEvents((prev) => [...prev, { type: 'remove', value }])\n\n  return pug\`\n    div\n      ${c[0]}(value=tags, onChange=setTags, placeholder="${c[22]}", onAdd=onAdd, onRemove=onRemove)\n      if events.length > 0\n        div.mt-3.p-3.bg-light.rounded\n          h6 ${c[23]}\n          ul.list-unstyled.small.mb-0\n            each evt, idx in events.slice(-5)\n              li(key=idx)\n                span.badge.bg-secondary.me-2 #{evt.type}\n                | #{evt.value}\n  \`\n}`,
  ],
  // 14: Usage with v-model (Controlled state)
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const [tags, setTags] = useState(['React', 'Pug'])\n\n  return (\n    <div>\n      <${c[0]} value={tags} onChange={setTags} placeholder="${c[6]}" />\n      <div className="${c[5]}">${c[34]('{tags.join(\', \') || \'(empty)\'}')}</div>\n    </div>\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const [tags, setTags] = useState(['React', 'Pug'])\n\n  return pug\`\n    div\n      ${c[0]}(value=tags, onChange=setTags, placeholder="${c[6]}")\n      div.${c[5].replace(/ /g, '.')} Current values: #{tags.join(', ') || '(empty)'}\n  \`\n}`,
  ],
  // 15: Default values
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const [lastChange, setLastChange] = useState('')\n\n  return (\n    <div>\n      <${c[0]}\n        defaultValue={['HTML', 'CSS', 'JavaScript']}\n        placeholder="${c[24]}"\n        onChange={(chips) => setLastChange(chips.join(', '))}\n      />\n      <div className="${c[5]}">${c[35]('{lastChange || \'' + c[25] + '\'}')}</div>\n    </div>\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const [lastChange, setLastChange] = useState('')\n\n  return pug\`\n    div\n      ${c[0]}(\n        defaultValue=['HTML', 'CSS', 'JavaScript'],\n        placeholder="${c[24]}",\n        onChange=(chips) => setLastChange(chips.join(', '))\n      )\n      div.${c[5].replace(/ /g, '.')} Last change: #{lastChange || '${c[25]}'}\n  \`\n}`,
  ],
  // 16: Paste support
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const [tags, setTags] = useState([])\n\n  return (\n    <div>\n      <${c[0]} value={tags} onChange={setTags} placeholder="${c[26]}" />\n      <p className="${c[3]}">\n        <small>${c[27]}</small>\n      </p>\n    </div>\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const [tags, setTags] = useState([])\n\n  return pug\`\n    div\n      ${c[0]}(value=tags, onChange=setTags, placeholder="${c[26]}")\n      p.${c[3].replace(/ /g, '.')}\n        small ${c[27]}\n  \`\n}`,
  ],
  // 17: Email recipients
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const [emails, setEmails] = useState(['alice@example.com', 'bob@example.com'])\n\n  return (\n    <${c[0]} size="sm" value={emails} onChange={setEmails} label="Recipients" placeholder="${c[28]}" />\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const [emails, setEmails] = useState(['alice@example.com', 'bob@example.com'])\n\n  return pug\`\n    ${c[0]}(size="sm", value=emails, onChange=setEmails, label="Recipients", placeholder="${c[28]}")\n  \`\n}`,
  ],
  // 18: Skills selector
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const [skills, setSkills] = useState(['HTML5', 'CSS3', 'JavaScript', 'React'])\n\n  return (\n    <${c[0]}\n      value={skills}\n      onChange={setSkills}\n      label="${c[29]}"\n      placeholder="${c[30]}"\n      maxChips={8}\n      chipClassName="chip-primary"\n    />\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const [skills, setSkills] = useState(['HTML5', 'CSS3', 'JavaScript', 'React'])\n\n  return pug\`\n    ${c[0]}(\n      value=skills,\n      onChange=setSkills,\n      label="${c[29]}",\n      placeholder="${c[30]}",\n      maxChips=8,\n      chipClassName="chip-primary"\n    )\n  \`\n}`,
  ],
  // 19: Product tags
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const [tags, setTags] = useState(['electronics', 'gadgets', 'sale'])\n\n  return (\n    <${c[0]}\n      value={tags}\n      onChange={setTags}\n      label="${c[31]}"\n      placeholder="${c[32]}"\n      separator=","\n    />\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const [tags, setTags] = useState(['electronics', 'gadgets', 'sale'])\n\n  return pug\`\n    ${c[0]}(\n      value=tags,\n      onChange=setTags,\n      label="${c[31]}",\n      placeholder="${c[32]}",\n      separator=","\n    )\n  \`\n}`,
  ],
]

const apiItems = [
  {
    name: 'CChipInput',
    props: [
      {
        name: 'chipClassName',
        type: 'string | ((item: string) => string)',
        desc: '自訂各個 chip 的 CSS 類別名稱或以函式動態回傳。',
      },
      {
        name: 'createOnBlur',
        type: 'boolean',
        default: 'true',
        desc: '輸入框失焦時是否自動將當前文字轉換為 chip。',
      },
      {
        name: 'defaultValue',
        type: 'string[]',
        default: '[]',
        desc: '非受控模式時的初始 chip 清單。',
      },
      {
        name: 'disabled',
        type: 'boolean',
        desc: '停用整個輸入框與所有 chip。',
      },
      {
        name: 'filter',
        type: 'boolean',
        desc: '讓產生的 chip 支援勾選圖示與篩選樣式。',
      },
      {
        name: 'id',
        type: 'string',
        desc: '輸入框的 HTML ID。',
      },
      {
        name: 'label',
        type: 'string',
        desc: '輸入框上方顯示的標籤文字。',
      },
      {
        name: 'maxChips',
        type: 'number | null',
        default: 'null',
        desc: '允許加入的最大 chip 數量上限。',
      },
      {
        name: 'name',
        type: 'string',
        desc: '用於表單整合的原生 input 欄位名稱。',
      },
      {
        name: 'placeholder',
        type: 'string',
        default: "''",
        desc: '輸入框的提示佔位文字。',
      },
      {
        name: 'readOnly',
        type: 'boolean',
        desc: '設為唯讀狀態，無法新增或刪除 chip。',
      },
      {
        name: 'removable',
        type: 'boolean',
        default: 'true',
        desc: '產生的 chip 是否顯示移除按鈕並允許移除。',
      },
      {
        name: 'selectable',
        type: 'boolean',
        desc: '產生的 chip 是否允許點擊選取。',
      },
      {
        name: 'selectionMode',
        type: "'single' | 'multiple'",
        desc: 'chip 選取模式，單選或多選。',
      },
      {
        name: 'separator',
        type: 'string | null',
        default: "','",
        desc: '用來自動分割字串為 chip 的分隔符號字元，設為 null 時僅 Enter 鍵生效。',
      },
      {
        name: 'size',
        type: "'sm' | 'lg'",
        desc: '輸入框尺寸大小。',
      },
      {
        name: 'value',
        type: 'string[]',
        desc: '受控模式下的 chip 陣列資料。',
      },
    ],
    events: [
      {
        name: 'onAdd',
        args: '(value: string) => void',
        desc: '新增 chip 時觸發。',
      },
      {
        name: 'onChange',
        args: '(chips: string[]) => void',
        desc: 'chip 清單變動時觸發。',
      },
      {
        name: 'onInput',
        args: '(event: React.FormEvent) => void',
        desc: '文字輸入框內容改變時觸發。',
      },
      {
        name: 'onRemove',
        args: '(value: string) => void',
        desc: '移除 chip 時觸發。',
      },
      {
        name: 'onSelect',
        args: '(selectedChips: string[]) => void',
        desc: 'chip 被選取或反選時觸發。',
      },
    ],
  },
]

export function ChipInputPage() {
  const [tags1, setTags1] = useState([])
  const [skills2, setSkills2] = useState(['JavaScript', 'React'])
  const [sizeSm, setSizeSm] = useState(['Small'])
  const [sizeMd, setSizeMd] = useState(['Default'])
  const [sizeLg, setSizeLg] = useState(['Large'])
  const [colorTags, setColorTags] = useState(['primary', 'success', 'danger'])
  const [tags5, setTags5] = useState(['Feature', 'Bug'])
  const [tags6, setTags6] = useState(['Alpha', 'Beta'])
  const [tags7, setTags7] = useState(['First', 'Second'])
  const [tags8, setTags8] = useState(['One', 'Two', 'Three'])
  const [tags9, setTags9] = useState(['EnterOnly'])
  const [items, setItems] = useState(['Design', 'Code', 'Test'])
  const [selectedItems, setSelectedItems] = useState([])
  const [tags13, setTags13] = useState(['CoreUI', 'React'])
  const [submittedTags, setSubmittedTags] = useState([])
  const [submitted, setSubmitted] = useState(false)
  const [tags14, setTags14] = useState(['Event1', 'Event2'])
  const [events, setEvents] = useState([])
  const [tags15, setTags15] = useState(['React', 'Pug'])
  const [lastChange, setLastChange] = useState('')
  const [tags17, setTags17] = useState([])
  const [emails, setEmails] = useState(['alice@example.com', 'bob@example.com'])
  const [skills, setSkills] = useState(['HTML5', 'CSS3', 'JavaScript', 'React'])
  const [prodTags, setProdTags] = useState(['electronics', 'gadgets', 'sale'])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmittedTags([...tags13])
    setSubmitted(true)
  }

  const onAdd = (value) => setEvents((prev) => [...prev, { type: 'add', value }])
  const onRemove = (value) => setEvents((prev) => [...prev, { type: 'remove', value }])

  return (
    <>
      <h2 id="basic-example">Basic example</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CChipInput value={tags1} onChange={setTags1} placeholder={c[6]} />
      </TestDocCard>

      <h2 id="with-label">With label</h2>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CChipInput
          id="skills-input"
          value={skills2}
          onChange={setSkills2}
          label="Skills"
          placeholder={c[7]}
        />
      </TestDocCard>

      <h2 id="sizes">Sizes</h2>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <div>
          <div className="mb-3">
            <CChipInput
              id="size-sm"
              size="sm"
              value={sizeSm}
              onChange={setSizeSm}
              label="Small"
              placeholder="Small size..."
            />
          </div>
          <div className="mb-3">
            <CChipInput
              id="size-md"
              value={sizeMd}
              onChange={setSizeMd}
              label="Default"
              placeholder="Default size..."
            />
          </div>
          <div>
            <CChipInput
              id="size-lg"
              size="lg"
              value={sizeLg}
              onChange={setSizeLg}
              label="Large"
              placeholder="Large size..."
            />
          </div>
        </div>
      </TestDocCard>

      <h2 id="color-variants">Color variants</h2>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <div>
          <CChipInput
            value={colorTags}
            onChange={setColorTags}
            chipClassName={(value) => `chip-${value}`}
            placeholder={c[8]}
          />
          <p className={c[3]}>
            <small>{c[9]}</small>
          </p>
        </div>
      </TestDocCard>

      <h3 id="static-chip-class">Static chip class</h3>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <CChipInput
          value={tags5}
          onChange={setTags5}
          chipClassName="chip-info"
          placeholder={c[10]}
        />
      </TestDocCard>

      <h2 id="separator">Separator</h2>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        <div>
          <CChipInput
            value={tags6}
            onChange={setTags6}
            separator=";"
            placeholder={c[11]}
          />
          <p className={c[3]}>
            <small>{c[12]}</small>
          </p>
        </div>
      </TestDocCard>

      <h3 id="no-separator">No separator</h3>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        <div>
          <CChipInput
            value={tags7}
            onChange={setTags7}
            separator={null}
            placeholder={c[6]}
          />
          <p className={c[3]}>
            <small>{c[13]}</small>
          </p>
        </div>
      </TestDocCard>

      <h2 id="maximum-chips">Maximum chips</h2>
      <TestDocCard code={ex[7][0]} jsxCode={ex[7][0]} pugCode={ex[7][1]}>
        <div>
          <CChipInput
            value={tags8}
            onChange={setTags8}
            maxChips={5}
            placeholder={c[14]}
          />
          <p className={c[3]}>
            <small>{c[33](tags8.length, 5 - tags8.length)}</small>
          </p>
        </div>
      </TestDocCard>

      <h2 id="create-on-blur">Create on blur</h2>
      <TestDocCard code={ex[8][0]} jsxCode={ex[8][0]} pugCode={ex[8][1]}>
        <div>
          <CChipInput
            value={tags9}
            onChange={setTags9}
            createOnBlur={false}
            placeholder={c[15]}
          />
          <p className={c[3]}>
            <small>{c[16]}</small>
          </p>
        </div>
      </TestDocCard>

      <h2 id="disabled">Disabled</h2>
      <TestDocCard code={ex[9][0]} jsxCode={ex[9][0]} pugCode={ex[9][1]}>
        <CChipInput disabled defaultValue={['React', 'Vue', 'Angular']} />
      </TestDocCard>

      <h2 id="readonly">Readonly</h2>
      <TestDocCard code={ex[10][0]} jsxCode={ex[10][0]} pugCode={ex[10][1]}>
        <CChipInput readOnly defaultValue={['Read', 'Only', 'Chips']} />
      </TestDocCard>

      <h2 id="selectable-chips">Selectable chips</h2>
      <TestDocCard code={ex[11][0]} jsxCode={ex[11][0]} pugCode={ex[11][1]}>
        <div>
          <CChipInput
            value={items}
            onChange={setItems}
            selectable
            placeholder={c[17]}
            onSelect={setSelectedItems}
          />
          <p className={c[4]}>
            {selectedItems.length ? `Selected: ${selectedItems.join(', ')}` : c[18]}
          </p>
        </div>
      </TestDocCard>

      <h2 id="form-integration">Form integration</h2>
      <TestDocCard code={ex[12][0]} jsxCode={ex[12][0]} pugCode={ex[12][1]}>
        <CForm onSubmit={handleSubmit}>
          <CChipInput
            value={tags13}
            onChange={setTags13}
            name="tags"
            label="Tags"
            placeholder={c[19]}
          />
          <CButton type="submit" color="primary" className="mt-2">
            {c[20]}
          </CButton>
          {submitted && (
            <div className="mt-2 text-success">
              <small>
                {c[21]}
                {submittedTags.join(', ')}
              </small>
            </div>
          )}
        </CForm>
      </TestDocCard>

      <h2 id="events">Events</h2>
      <TestDocCard code={ex[13][0]} jsxCode={ex[13][0]} pugCode={ex[13][1]}>
        <div>
          <CChipInput
            value={tags14}
            onChange={setTags14}
            placeholder={c[22]}
            onAdd={onAdd}
            onRemove={onRemove}
          />
          {events.length > 0 && (
            <div className="mt-3 p-3 bg-light rounded">
              <h6>{c[23]}</h6>
              <ul className="list-unstyled small mb-0">
                {events.slice(-5).map((evt, idx) => (
                  <li key={idx}>
                    <span className="badge bg-secondary me-2">{evt.type}</span>
                    {evt.value}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </TestDocCard>

      <h2 id="usage-with-v-model">Usage with v-model</h2>
      <TestDocCard code={ex[14][0]} jsxCode={ex[14][0]} pugCode={ex[14][1]}>
        <div>
          <CChipInput value={tags15} onChange={setTags15} placeholder={c[6]} />
          <div className={c[5]}>{c[34](tags15.join(', ') || '(empty)')}</div>
        </div>
      </TestDocCard>

      <h3 id="default-values">Default values</h3>
      <TestDocCard code={ex[15][0]} jsxCode={ex[15][0]} pugCode={ex[15][1]}>
        <div>
          <CChipInput
            defaultValue={['HTML', 'CSS', 'JavaScript']}
            placeholder={c[24]}
            onChange={(chips) => setLastChange(chips.join(', '))}
          />
          <div className={c[5]}>{c[35](lastChange || c[25])}</div>
        </div>
      </TestDocCard>

      <h2 id="paste-support">Paste support</h2>
      <TestDocCard code={ex[16][0]} jsxCode={ex[16][0]} pugCode={ex[16][1]}>
        <div>
          <CChipInput value={tags17} onChange={setTags17} placeholder={c[26]} />
          <p className={c[3]}>
            <small>{c[27]}</small>
          </p>
        </div>
      </TestDocCard>

      <h2 id="examples-with-real-world-scenarios">Examples with real-world scenarios</h2>
      <h3 id="email-recipients">Email recipients</h3>
      <TestDocCard code={ex[17][0]} jsxCode={ex[17][0]} pugCode={ex[17][1]}>
        <CChipInput
          size="sm"
          value={emails}
          onChange={setEmails}
          label="Recipients"
          placeholder={c[28]}
        />
      </TestDocCard>

      <h3 id="skills-selector">Skills selector</h3>
      <TestDocCard code={ex[18][0]} jsxCode={ex[18][0]} pugCode={ex[18][1]}>
        <CChipInput
          value={skills}
          onChange={setSkills}
          label={c[29]}
          placeholder={c[30]}
          maxChips={8}
          chipClassName="chip-primary"
        />
      </TestDocCard>

      <h3 id="product-tags">Product tags</h3>
      <TestDocCard code={ex[19][0]} jsxCode={ex[19][0]} pugCode={ex[19][1]}>
        <CChipInput
          value={prodTags}
          onChange={setProdTags}
          label={c[31]}
          placeholder={c[32]}
          separator=","
        />
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default ChipInputPage
