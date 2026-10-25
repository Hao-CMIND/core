/**
 * Chip 標籤組件文檔與實體驗證頁面 (ChipPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CChip } from '@/coreui/components/CChip.jsx'
import { CAvatar } from '@/coreui/components/CAvatar.jsx'
import { CButton } from '@/coreui/components/CButton.jsx'
import avatar1 from '@/assets/1.jpg'
import { cilUser, cilCheckCircle, cilXCircle, cilWarning, cilTrash } from '@coreui/icons'

const CIcon = ({ icon, className = '', width = 16, height = 16 }) => {
  const [rawBox, svgContent] = Array.isArray(icon) ? icon : ['0 0 64 64', icon || '']
  const viewBox = rawBox && String(rawBox).trim().split(/\s+/).length === 2 ? '0 0 ' + String(rawBox).trim() : rawBox
  return (
    <svg
      className={`icon${className ? ` ${className}` : ''}`}
      viewBox={viewBox}
      width={width}
      height={height}
      dangerouslySetInnerHTML={{ __html: svgContent }}
      role="img"
    />
  )
}

const colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']
const basicColors = [undefined, ...colors.slice(0, 6)]
const label = (color) => color.charAt(0).toUpperCase() + color.slice(1)

const iconChips = [
  { color: 'primary', icon: cilUser, iconName: 'cilUser', text: 'User' },
  { color: 'success', icon: cilCheckCircle, iconName: 'cilCheckCircle', text: 'Verified' },
  { color: 'danger', icon: cilXCircle, iconName: 'cilXCircle', text: 'Error' },
  { color: 'warning', icon: cilWarning, iconName: 'cilWarning', text: 'Warning' },
]

const avatarChips = [
  { color: 'primary', initial: 'J', text: 'John Doe' },
  { color: 'secondary', src: avatar1, codeSrc: '/assets/img/avatars/1.jpg', text: 'Jane Smith' },
  { color: 'success', initial: 'A', text: 'Alice Brown' },
]

const sizeChips = [
  { size: 'sm', text: 'Small' },
  { text: 'Default' },
  { size: 'lg', text: 'Large' },
]

const activeChips = [
  { text: 'Inactive' },
  { active: true, text: 'Active' },
  { variant: 'outline', text: 'Inactive Outline' },
  { variant: 'outline', active: true, text: 'Active Outline' },
]

const clickableChips = [
  { color: 'primary', text: 'Click me' },
  { color: 'secondary', text: 'Hover effect' },
]

const disabledChips = [
  { text: 'Disabled' },
  { color: 'primary', text: 'Disabled Primary' },
  { selectable: true, color: 'success', text: 'Disabled Selectable' },
  { removable: true, color: 'danger', text: 'Disabled Removable' },
]

const c = [
  'CChip',
  'CIcon',
  'CAvatar',
  'CButton',
  'd-flex gap-2 flex-wrap',
  'Default',
  'Reset Tags',
  'Custom icon',
  (list, reactImports = 'React', extra = '') =>
    `import ${reactImports} from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'${extra ? `\n${extra}` : ''}`,
  (body, script) => `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``,
]

const sc = [
  c[8]([c[0]]),
  c[8](
    [c[0]],
    'React',
    `\nimport CIcon from '@coreui/icons-react'\nimport { cilUser, cilCheckCircle, cilXCircle, cilWarning } from '@coreui/icons'`,
  ),
  c[8]([c[0], c[2]], 'React', `\nimport avatar1 from '@/assets/1.jpg'`),
  c[8](
    [c[0]],
    'React',
    `\n\nconst colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']\nconst label = (color) => color.charAt(0).toUpperCase() + color.slice(1)`,
  ),
  c[8]([c[0]], 'React, { useState }'),
  c[8]([c[0], c[3]], 'React, { useState }'),
  c[8](
    [c[0]],
    'React',
    `\nimport CIcon from '@coreui/icons-react'\nimport { cilTrash } from '@coreui/icons'`,
  ),
]

const s = Array(16).fill('')

for (const color of basicColors) {
  const txt = color ? label(color) : c[5]
  const hColor = color ? ` color="${color}"` : ''
  const pColor = color ? `(color="${color}")` : ''
  const pOutlineColor = color ? ` color="${color}"` : ''

  s[0] += `\n    <${c[0]}${hColor}>${txt}</${c[0]}>`
  s[1] += `\n    ${c[0]}${pColor} ${txt}`
  s[2] += `\n    <${c[0]} variant="outline"${hColor}>${txt}</${c[0]}>`
  s[3] += `\n    ${c[0]}(variant="outline"${pOutlineColor}) ${txt}`
}

for (const item of iconChips) {
  s[4] += `\n    <${c[0]} color="${item.color}">\n      <span className="chip-icon">\n        <${c[1]} icon={${item.iconName}} />\n      </span>\n      ${item.text}\n    </${c[0]}>`
  s[5] += `\n    ${c[0]}(color="${item.color}")\n      span.chip-icon\n        ${c[1]}(icon=${item.iconName})\n      |  ${item.text}`
}

for (const item of avatarChips) {
  const hAvatar = item.src
    ? `<${c[2]} src={avatar1} />`
    : `<${c[2]} color="${item.color}" textColor="white">${item.initial}</${c[2]}>`
  const pAvatar = item.src
    ? `${c[2]}(src=avatar1)`
    : `${c[2]}(color="${item.color}", textColor="white") ${item.initial}`

  s[6] += `\n    <${c[0]} color="${item.color}">\n      ${hAvatar}\n      ${item.text}\n    </${c[0]}>`
  s[7] += `\n    ${c[0]}(color="${item.color}")\n      ${pAvatar}\n      |  ${item.text}`
}

for (const item of sizeChips) {
  const hSize = item.size ? ` size="${item.size}"` : ''
  const pSize = item.size ? `size="${item.size}", ` : ''
  s[8] += `\n    <${c[0]}${hSize} color="primary">${item.text}</${c[0]}>`
  s[9] += `\n    ${c[0]}(${pSize}color="primary") ${item.text}`
}

for (const item of activeChips) {
  const hVar = item.variant ? ` variant="${item.variant}"` : ''
  const pVar = item.variant ? `variant="${item.variant}", ` : ''
  const act = item.active ? ' active' : ''
  s[10] += `\n    <${c[0]}${hVar} color="primary"${act}>${item.text}</${c[0]}>`
  s[11] += `\n    ${c[0]}(${pVar}color="primary"${act}) ${item.text}`
}

for (const item of clickableChips) {
  s[12] += `\n    <${c[0]} clickable color="${item.color}">${item.text}</${c[0]}>`
  s[13] += `\n    ${c[0]}(clickable, color="${item.color}") ${item.text}`
}

for (const item of disabledChips) {
  const extraH = `${item.selectable ? ' selectable' : ''}${item.removable ? ' removable' : ''}${item.color ? ` color="${item.color}"` : ''}`
  const extraP = `${item.selectable ? ', selectable' : ''}${item.removable ? ', removable' : ''}${item.color ? `, color="${item.color}"` : ''}`
  s[14] += `\n    <${c[0]} disabled${extraH}>${item.text}</${c[0]}>`
  s[15] += `\n    ${c[0]}(disabled${extraP}) ${item.text}`
}

const variantEx = (hVar, pVar) => [
  `  <div className="d-flex flex-wrap gap-1">\n    {colors.map((color) => (\n      <React.Fragment key={color}>\n        <${c[0]}${hVar} color={color} clickable>{label(color)} chip</${c[0]}>\n        <${c[0]}${hVar} color={color} active>{label(color)} chip</${c[0]}>\n      </React.Fragment>\n    ))}\n  </div>`,
  `  div.d-flex.flex-wrap.gap-1\n    each color in colors\n      ${c[0]}(key=color + "-1"${pVar}, color=color, clickable) #{label(color)} chip\n      ${c[0]}(key=color + "-2"${pVar}, color=color, active) #{label(color)} chip`,
]

const ex = [
  [c[9](`  <div className="${c[4]}">${s[0]}\n  </div>`, sc[0]), c[10](`  div.${c[4].replace(/ /g, '.')}${s[1]}`, sc[0])],
  [c[9](`  <div className="${c[4]}">${s[2]}\n  </div>`, sc[0]), c[10](`  div.${c[4].replace(/ /g, '.')}${s[3]}`, sc[0])],
  [c[9](`  <div className="${c[4]}">${s[4]}\n  </div>`, sc[1]), c[10](`  div.${c[4].replace(/ /g, '.')}${s[5]}`, sc[1])],
  [c[9](`  <div className="${c[4]}">${s[6]}\n  </div>`, sc[2]), c[10](`  div.${c[4].replace(/ /g, '.')}${s[7]}`, sc[2])],
  [c[9](variantEx('', '')[0], sc[3]), c[10](variantEx('', '')[1], sc[3])],
  [c[9](variantEx(' variant="outline"', ', variant="outline"')[0], sc[3]), c[10](variantEx(' variant="outline"', ', variant="outline"')[1], sc[3])],
  [
    c[9](`  <div className="d-flex gap-2 align-items-center flex-wrap">${s[8]}\n  </div>`, sc[0]),
    c[10](`  div.d-flex.gap-2.align-items-center.flex-wrap${s[9]}`, sc[0]),
  ],
  [c[9](`  <div className="${c[4]}">${s[10]}\n  </div>`, sc[0]), c[10](`  div.${c[4].replace(/ /g, '.')}${s[11]}`, sc[0])],
  [c[9](`  <div className="${c[4]}">${s[12]}\n  </div>`, sc[0]), c[10](`  div.${c[4].replace(/ /g, '.')}${s[13]}`, sc[0])],
  [
    `${sc[4]}\n\nexport const Example = () => {\n  const [chips, setChips] = useState([\n    { label: 'Option 1', selected: false },\n    { label: 'Option 2', selected: false },\n    { label: 'Option 3', selected: false },\n    { label: 'Option 4', selected: false },\n  ])\n\n  const toggleChip = (index) => {\n    setChips((prev) =>\n      prev.map((item, i) => (i === index ? { ...item, selected: !item.selected } : item))\n    )\n  }\n\n  const selectedChips = chips.filter((item) => item.selected).map((item) => item.label)\n\n  return (\n    <div>\n      <div className="d-flex gap-2 flex-wrap mb-3">\n        {chips.map((chip, index) => (\n          <${c[0]}\n            key={chip.label}\n            selectable\n            selected={chip.selected}\n            color="primary"\n            onSelectedChange={() => toggleChip(index)}\n          >\n            {chip.label}\n          </${c[0]}>\n        ))}\n      </div>\n      <p className="text-muted small">Selected: {selectedChips.join(', ') || 'None'}</p>\n    </div>\n  )\n}`,
    `${sc[4]}\n\nexport const Example = () => {\n  const [chips, setChips] = useState([\n    { label: 'Option 1', selected: false },\n    { label: 'Option 2', selected: false },\n    { label: 'Option 3', selected: false },\n    { label: 'Option 4', selected: false },\n  ])\n\n  const toggleChip = (index) => {\n    setChips((prev) =>\n      prev.map((item, i) => (i === index ? { ...item, selected: !item.selected } : item))\n    )\n  }\n\n  const selectedChips = chips.filter((item) => item.selected).map((item) => item.label)\n\n  return pug\`\n    div\n      div.d-flex.gap-2.flex-wrap.mb-3\n        each chip, index in chips\n          ${c[0]}(\n            key=chip.label,\n            selectable,\n            selected=chip.selected,\n            color="primary",\n            onSelectedChange=() => toggleChip(index)\n          )= chip.label\n      p.text-muted.small Selected: #{selectedChips.join(', ') || 'None'}\n  \`\n}`,
  ],
  [
    `${sc[5]}\n\nexport const Example = () => {\n  const initialTags = ['React.js', 'TypeScript', 'CoreUI', 'Components']\n  const [tags, setTags] = useState(initialTags)\n\n  const removeTag = (index) => {\n    setTags((prev) => prev.filter((_, i) => i !== index))\n  }\n\n  const resetTags = () => {\n    setTags(initialTags)\n  }\n\n  return (\n    <div>\n      <div className="d-flex gap-2 flex-wrap">\n        {tags.map((tag, index) => (\n          <${c[0]}\n            key={tag}\n            removable\n            color="primary"\n            onRemove={() => removeTag(index)}\n          >\n            {tag}\n          </${c[0]}>\n        ))}\n      </div>\n      {tags.length === 0 && (\n        <${c[3]} size="sm" color="secondary" className="mt-3" onClick={resetTags}>\n          ${c[6]}\n        </${c[3]}>\n      )}\n    </div>\n  )\n}`,
    `${sc[5]}\n\nexport const Example = () => {\n  const initialTags = ['React.js', 'TypeScript', 'CoreUI', 'Components']\n  const [tags, setTags] = useState(initialTags)\n\n  const removeTag = (index) => {\n    setTags((prev) => prev.filter((_, i) => i !== index))\n  }\n\n  const resetTags = () => {\n    setTags(initialTags)\n  }\n\n  return pug\`\n    div\n      div.d-flex.gap-2.flex-wrap\n        each tag, index in tags\n          ${c[0]}(\n            key=tag,\n            removable,\n            color="primary",\n            onRemove=() => removeTag(index)\n          )= tag\n      if tags.length === 0\n        ${c[3]}.mt-3(size="sm", color="secondary", onClick=resetTags) ${c[6]}\n  \`\n}`,
  ],
  [
    c[9](`  <div className="${c[4]}">\n    <${c[0]} removable color="primary" removeIcon={<${c[1]} icon={cilTrash} />}>\n      ${c[7]}\n    </${c[0]}>\n  </div>`, sc[6]),
    c[10](`  div.${c[4].replace(/ /g, '.')}\n    ${c[0]}(removable, color="primary", removeIcon=pug\`${c[1]}(icon=cilTrash)\`) ${c[7]}`, sc[6]),
  ],
  [c[9](`  <div className="${c[4]}">${s[14]}\n  </div>`, sc[0]), c[10](`  div.${c[4].replace(/ /g, '.')}${s[15]}`, sc[0])],
]

const apiItems = [
  {
    name: 'CChip',
    note: '若未設定 tabindex，可選取或可移除且未停用的 chip 會自動帶 tabindex="0"。若 chip 位於 CChipSet 中，disabled、filter、removable、selectable、removeIcon、selectedIcon 未指定時會沿用 CChipSet 的設定。',
    props: [
      {
        name: 'active',
        type: 'boolean',
        default: 'false',
        desc: '套用 active 樣式；僅在 chip 不可選取（非 selectable／filter）時生效，可選取時 active 改由選取狀態決定。',
      },
      {
        name: 'ariaRemoveLabel',
        type: 'string',
        default: "'Remove'",
        desc: '移除按鈕的 aria-label。',
      },
      {
        name: 'as',
        type: 'string | React.ElementType',
        default: "'span'",
        desc: '渲染 chip 所用的 HTML 標籤；為 button 時會同步帶上 disabled 屬性。',
      },
      {
        name: 'clickable',
        type: 'boolean',
        default: 'false',
        desc: '加上 chip-clickable 樣式；可選取（selectable／filter）的 chip 也會自動加上。',
      },
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light'",
        desc: '套用 chip-{color} 色彩樣式。',
      },
      {
        name: 'disabled',
        type: 'boolean',
        desc: '停用 chip：加上 disabled 樣式與 aria-disabled，不響應點擊、選取與移除，也不顯示移除按鈕；未指定時沿用 CChipSet 的 disabled。',
      },
      {
        name: 'filter',
        type: 'boolean',
        desc: '篩選樣式：視為可選取，選取時在內容前顯示勾選圖示（chip-check）；未指定時沿用 CChipSet 的 filter。',
      },
      {
        name: 'removable',
        type: 'boolean',
        desc: '顯示移除按鈕，並可用 Backspace／Delete 鍵移除；未指定時沿用 CChipSet 的 removable。',
      },
      {
        name: 'removeIcon',
        type: 'React.ReactNode',
        desc: '自訂移除按鈕內容，未指定時使用內建 X 圖示。',
      },
      {
        name: 'selectable',
        type: 'boolean',
        desc: '讓 chip 可被點擊、按 Enter／Space 切換選取並帶 aria-selected；未指定時沿用 CChipSet 的 selectable。',
      },
      {
        name: 'selected',
        type: 'boolean',
        desc: '受控的選取狀態；未設定時由 chip 自行管理選取狀態。chip 位於 CChipSet 且有設定 value 時，選取狀態一律由 CChipSet 決定。',
      },
      {
        name: 'selectedIcon',
        type: 'React.ReactNode',
        desc: '自訂 filter chip 選取時顯示的勾選圖示，未指定時使用內建勾選圖示。',
      },
      {
        name: 'size',
        type: "'sm' | 'lg'",
        desc: '套用 chip-sm／chip-lg 尺寸樣式。',
      },
      {
        name: 'tabIndex',
        type: 'number',
        desc: '自訂鍵盤焦點 tabindex。',
      },
      {
        name: 'value',
        type: 'string',
        desc: 'chip 的識別值，位於 CChipSet 中時以此值記錄選取與移除。',
      },
      {
        name: 'variant',
        type: "'outline'",
        desc: '設為 outline 時套用 chip-outline 外框樣式。',
      },
    ],
    events: [
      {
        name: 'onClick',
        args: '(event: React.MouseEvent)',
        desc: '點擊 chip 時觸發；chip 已停用或點擊落在移除按鈕上時不觸發。',
      },
      {
        name: 'onDeselect',
        args: '(event: React.MouseEvent | React.KeyboardEvent)',
        desc: '可選取的 chip 由選取變為未選取時觸發。',
      },
      {
        name: 'onKeyDown',
        args: '(event: React.KeyboardEvent)',
        desc: 'chip 上按下按鍵時觸發。',
      },
      {
        name: 'onRemove',
        args: '(event: React.MouseEvent | React.KeyboardEvent)',
        desc: '點擊移除按鈕或在 removable 的 chip 上按 Backspace／Delete 時觸發。',
      },
      {
        name: 'onSelect',
        args: '(event: React.MouseEvent | React.KeyboardEvent)',
        desc: '可選取的 chip 由未選取變為選取時觸發。',
      },
      {
        name: 'onSelectedChange',
        args: '(selected: boolean, event: React.MouseEvent | React.KeyboardEvent)',
        desc: '選取狀態改變時觸發。',
      },
    ],
  },
]

export function ChipPage() {
  const [chips, setChips] = useState([
    { label: 'Option 1', selected: false },
    { label: 'Option 2', selected: false },
    { label: 'Option 3', selected: false },
    { label: 'Option 4', selected: false },
  ])

  const toggleChip = (index) => {
    setChips((prev) =>
      prev.map((item, i) => (i === index ? { ...item, selected: !item.selected } : item)),
    )
  }

  const selectedChips = chips.filter((item) => item.selected).map((item) => item.label)

  const initialTags = ['React.js', 'TypeScript', 'CoreUI', 'Components']
  const [tags, setTags] = useState(initialTags)

  const removeTag = (index) => {
    setTags((prev) => prev.filter((_, i) => i !== index))
  }

  const resetTags = () => {
    setTags(initialTags)
  }

  return (
    <>
      <h2 id="basic-chips">Basic chips</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <div className={c[4]}>
          {basicColors.map((color) => (
            <CChip key={color || 'default'} color={color}>
              {color ? label(color) : c[5]}
            </CChip>
          ))}
        </div>
      </TestDocCard>

      <h2 id="outline-chips">Outline chips</h2>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <div className={c[4]}>
          {basicColors.map((color) => (
            <CChip key={color || 'default'} variant="outline" color={color}>
              {color ? label(color) : c[5]}
            </CChip>
          ))}
        </div>
      </TestDocCard>

      <h2 id="chips-with-icons">Chips with icons</h2>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <div className={c[4]}>
          {iconChips.map((item) => (
            <CChip key={item.color} color={item.color}>
              <span className="chip-icon">
                <CIcon icon={item.icon} />
              </span>
              {item.text}
            </CChip>
          ))}
        </div>
      </TestDocCard>

      <h2 id="chips-with-avatars">Chips with avatars</h2>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <div className={c[4]}>
          {avatarChips.map((item) => (
            <CChip key={item.color} color={item.color}>
              {item.src ? (
                <CAvatar src={item.src} />
              ) : (
                <CAvatar color={item.color} textColor="white">
                  {item.initial}
                </CAvatar>
              )}
              {item.text}
            </CChip>
          ))}
        </div>
      </TestDocCard>

      <h2 id="variants">Variants</h2>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <div className="d-flex flex-wrap gap-1">
          {colors.map((color) => (
            <React.Fragment key={color}>
              <CChip color={color} clickable>
                {label(color)} chip
              </CChip>
              <CChip color={color} active>
                {label(color)} chip
              </CChip>
            </React.Fragment>
          ))}
        </div>
      </TestDocCard>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        <div className="d-flex flex-wrap gap-1">
          {colors.map((color) => (
            <React.Fragment key={color}>
              <CChip variant="outline" color={color} clickable>
                {label(color)} chip
              </CChip>
              <CChip variant="outline" color={color} active>
                {label(color)} chip
              </CChip>
            </React.Fragment>
          ))}
        </div>
      </TestDocCard>

      <h2 id="sizes">Sizes</h2>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        <div className="d-flex gap-2 align-items-center flex-wrap">
          {sizeChips.map((item) => (
            <CChip key={item.text} size={item.size} color="primary">
              {item.text}
            </CChip>
          ))}
        </div>
      </TestDocCard>

      <h2 id="active-state">Active state</h2>
      <TestDocCard code={ex[7][0]} jsxCode={ex[7][0]} pugCode={ex[7][1]}>
        <div className={c[4]}>
          {activeChips.map((item) => (
            <CChip
              key={item.text}
              variant={item.variant}
              color="primary"
              active={item.active}
            >
              {item.text}
            </CChip>
          ))}
        </div>
      </TestDocCard>

      <h2 id="interactive-chips">Interactive chips</h2>
      <h3 id="clickable">Clickable</h3>
      <TestDocCard code={ex[8][0]} jsxCode={ex[8][0]} pugCode={ex[8][1]}>
        <div className={c[4]}>
          {clickableChips.map((item) => (
            <CChip key={item.color} clickable color={item.color}>
              {item.text}
            </CChip>
          ))}
        </div>
      </TestDocCard>

      <h3 id="selectable">Selectable</h3>
      <TestDocCard code={ex[9][0]} jsxCode={ex[9][0]} pugCode={ex[9][1]}>
        <div>
          <div className="d-flex gap-2 flex-wrap mb-3">
            {chips.map((chip, index) => (
              <CChip
                key={chip.label}
                selectable
                selected={chip.selected}
                color="primary"
                onSelectedChange={() => toggleChip(index)}
              >
                {chip.label}
              </CChip>
            ))}
          </div>
          <p className="text-muted small">
            Selected: {selectedChips.join(', ') || 'None'}
          </p>
        </div>
      </TestDocCard>

      <h2 id="remove-button">Remove button</h2>
      <TestDocCard code={ex[10][0]} jsxCode={ex[10][0]} pugCode={ex[10][1]}>
        <div>
          <div className={c[4]}>
            {tags.map((tag, index) => (
              <CChip
                key={tag}
                removable
                color="primary"
                onRemove={() => removeTag(index)}
              >
                {tag}
              </CChip>
            ))}
          </div>
          {tags.length === 0 && (
            <CButton size="sm" color="secondary" className="mt-3" onClick={resetTags}>
              {c[6]}
            </CButton>
          )}
        </div>
      </TestDocCard>

      <h3 id="custom-remove-icon">Custom remove icon</h3>
      <TestDocCard code={ex[11][0]} jsxCode={ex[11][0]} pugCode={ex[11][1]}>
        <div className={c[4]}>
          <CChip removable color="primary" removeIcon={<CIcon icon={cilTrash} />}>
            {c[7]}
          </CChip>
        </div>
      </TestDocCard>

      <h2 id="disabled-state">Disabled state</h2>
      <TestDocCard code={ex[12][0]} jsxCode={ex[12][0]} pugCode={ex[12][1]}>
        <div className={c[4]}>
          {disabledChips.map((item) => (
            <CChip
              key={item.text}
              disabled
              selectable={item.selectable}
              removable={item.removable}
              color={item.color}
            >
              {item.text}
            </CChip>
          ))}
        </div>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default ChipPage
