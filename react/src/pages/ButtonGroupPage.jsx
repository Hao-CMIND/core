/**
 * 按鈕群組組件文檔與實體驗證頁面 (ButtonGroupPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CButtonGroup } from '@/coreui/components/CButtonGroup.jsx'
import { CButton } from '@/coreui/components/CButton.jsx'
import { CFormCheck } from '@/coreui/components/CFormCheck.jsx'
import { CButtonToolbar } from '@/coreui/components/CButtonToolbar.jsx'
import { CInputGroup } from '@/coreui/components/CInputGroup.jsx'
import { CInputGroupText } from '@/coreui/components/CInputGroupText.jsx'
import { CFormInput } from '@/coreui/components/CFormInput.jsx'
import { CDropdown } from '@/coreui/components/CDropdown.jsx'
import { CDropdownToggle } from '@/coreui/components/CDropdownToggle.jsx'
import { CDropdownMenu } from '@/coreui/components/CDropdownMenu.jsx'
import { CDropdownItem } from '@/coreui/components/CDropdownItem.jsx'
import { CDropdownDivider } from '@/coreui/components/CDropdownDivider.jsx'

const dirs = ['Left', 'Middle', 'Right']
const mixedColors = ['danger', 'warning', 'success']
const links = [
  { label: 'Active link', active: true },
  { label: 'Link', active: false },
  { label: 'Link', active: false }
]
const toolbarGroups = [
  { label: 'First group', color: 'primary', items: [1, 2, 3, 4] },
  { label: 'Second group', color: 'secondary', items: [5, 6, 7] },
  { label: 'Third group', color: 'info', items: [8] }
]
const toolbarConfigs = [
  { cls: 'mb-3', role: 'toolbar' },
  { cls: 'justify-content-between', role: 'group' }
]
const sizeGroups = [
  { size: 'lg', label: 'Large button group' },
  { size: undefined, label: 'Default button group' },
  { size: 'sm', label: 'Small button group' }
]
const ddItems = ['Action', 'Another action', 'Something else here']
const verticalMix = [0, 0, 1, 0, 0, 1, 1, 1]

const c = [
  'CButtonGroup',
  'CButton',
  'CFormCheck',
  'CButtonToolbar',
  'CInputGroup',
  'CInputGroupText',
  'CFormInput',
  'CDropdown',
  'CDropdownToggle',
  'CDropdownMenu',
  'CDropdownItem',
  'CDropdownDivider',
  [
    'Basic example',
    'Basic mixed styles example',
    'Basic outlined example',
    'Basic checkbox toggle button group',
    'Toolbar with button groups',
    'Button group with nested dropdown',
    'Vertical button group'
  ],
  'Input group example',
  'Dropdown',
  'Separated link',
  'Button',
  (list) => `import React from 'react'\nimport {\n  ${list.join(',\n  ')},\n} from '@coreui/react'`,
  (body, script, isFragment = false) =>
    isFragment
      ? `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``
]

const sc = [
  c[17]([c[0], c[1]]),
  c[17]([c[0], c[2]]),
  c[17]([c[3], c[0], c[1]]),
  c[17]([c[3], c[0], c[1], c[4], c[5], c[6]]),
  c[17]([c[0], c[1], c[7], c[8], c[9], c[10], c[11]])
]

const s = Array(26).fill('')

for (let i = 0; i < dirs.length; i++) {
  const d = dirs[i]
  s[0] += `\n    <${c[1]} color="primary">${d}</${c[1]}>`
  s[1] += `\n    ${c[1]}(color="primary") ${d}`

  s[2] += `\n    <${c[1]} color="${mixedColors[i]}">${d}</${c[1]}>`
  s[3] += `\n    ${c[1]}(color="${mixedColors[i]}") ${d}`

  s[4] += `\n    <${c[1]} color="primary" variant="outline">${d}</${c[1]}>`
  s[5] += `\n    ${c[1]}(color="primary", variant="outline") ${d}`
}

for (const { label, active } of links) {
  const act = active ? ' active' : ''
  const actPug = active ? ', active' : ''
  s[6] += `\n    <${c[1]} href="#" color="primary"${act}>${label}</${c[1]}>`
  s[7] += `\n    ${c[1]}(href="#", color="primary"${actPug}) ${label}`
}

for (let n = 1; n <= 3; n++) {
  s[8] += `\n    <${c[2]}\n      button={{ color: 'primary', variant: 'outline' }}\n      id="btncheck${n}"\n      autoComplete="off"\n      label="Checkbox ${n}"\n    />`
  s[9] += `\n    ${c[2]}(\n      button={ color: 'primary', variant: 'outline' }\n      id="btncheck${n}"\n      autoComplete="off"\n      label="Checkbox ${n}"\n    )`

  const chk = n === 1 ? '\n      defaultChecked' : ''
  const chkPug = n === 1 ? '\n      defaultChecked' : ''
  s[10] += `\n    <${c[2]}\n      type="radio"\n      button={{ color: 'primary', variant: 'outline' }}\n      name="btnradio"\n      id="btnradio${n}"\n      autoComplete="off"\n      label="Radio ${n}"${chk}\n    />`
  s[11] += `\n    ${c[2]}(\n      type="radio"\n      button={ color: 'primary', variant: 'outline' }\n      name="btnradio"\n      id="btnradio${n}"\n      autoComplete="off"\n      label="Radio ${n}"${chkPug}\n    )`

  s[12] += `\n    <${c[2]}\n      type="radio"\n      button={{ color: 'danger', variant: 'outline' }}\n      name="vbtnradio"\n      id="vbtnradio${n}"\n      autoComplete="off"\n      label="Radio ${n}"${chk}\n    />`
  s[13] += `\n    ${c[2]}(\n      type="radio"\n      button={ color: 'danger', variant: 'outline' }\n      name="vbtnradio"\n      id="vbtnradio${n}"\n      autoComplete="off"\n      label="Radio ${n}"${chkPug}\n    )`
}

for (const { label, color, items } of toolbarGroups) {
  let bh = ''
  let bp = ''
  for (const n of items) {
    bh += `\n      <${c[1]} color="${color}">${n}</${c[1]}>`
    bp += `\n      ${c[1]}(color="${color}") ${n}`
  }
  s[14] += `\n    <${c[0]} className="me-2" role="group" aria-label="${label}">${bh}\n    </${c[0]}>`
  s[15] += `\n    ${c[0]}.me-2(role="group", aria-label="${label}")${bp}`
}

for (let n = 1; n <= 4; n++) {
  s[16] += `\n      <${c[1]} color="secondary" variant="outline">${n}</${c[1]}>`
  s[17] += `\n      ${c[1]}(color="secondary", variant="outline") ${n}`
}

for (let i = 0; i < sizeGroups.length; i++) {
  const { size, label } = sizeGroups[i]
  const szH = size ? ` size="${size}"` : ''
  const szP = size ? `size="${size}", ` : ''
  if (i > 0) {
    s[18] += '\n    <br />\n'
    s[19] += '\n  br\n'
  }
  s[18] += `    <${c[0]}${szH} role="group" aria-label="${label}">${s[4]}\n    </${c[0]}>`
  s[19] += `  ${c[0]}(${szP}role="group", aria-label="${label}")${s[5]}`
}

for (const item of ddItems) {
  s[20] += `\n        <${c[10]} href="#">${item}</${c[10]}>`
  s[21] += `\n        ${c[10]}(href="#") ${item}`
}

const ddHtml = `\n    <${c[7]} variant="btn-group">\n      <${c[8]} color="primary">${c[14]}</${c[8]}>\n      <${c[9]}>${s[20]}\n        <${c[11]} />\n        <${c[10]} href="#">${c[15]}</${c[10]}>\n      </${c[9]}>\n    </${c[7]}>`
const ddPug = `\n    ${c[7]}(variant="btn-group")\n      ${c[8]}(color="primary") ${c[14]}\n      ${c[9]}${s[21]}\n        ${c[11]}\n        ${c[10]}(href="#") ${c[15]}`

for (let n = 1; n <= 7; n++) {
  s[22] += `\n    <${c[1]} color="primary">${c[16]}</${c[1]}>`
  s[23] += `\n    ${c[1]}(color="primary") ${c[16]}`
}

for (const isDd of verticalMix) {
  s[24] += isDd ? ddHtml : `\n    <${c[1]} color="primary">${c[16]}</${c[1]}>`
  s[25] += isDd ? ddPug : `\n    ${c[1]}(color="primary") ${c[16]}`
}

const tbInnerHtml = `\n    <${c[0]} className="me-2" role="group" aria-label="${toolbarGroups[0].label}">${s[16]}\n    </${c[0]}>\n    <${c[4]}>\n      <${c[5]}>@</${c[5]}>\n      <${c[6]}\n        placeholder="${c[13]}"\n        aria-label="${c[13]}"\n        aria-describedby="btnGroupAddon"\n      />\n    </${c[4]}>`
const tbInnerPug = `\n    ${c[0]}.me-2(role="group", aria-label="${toolbarGroups[0].label}")${s[17]}\n    ${c[4]}\n      ${c[5]} @\n      ${c[6]}(placeholder="${c[13]}", aria-label="${c[13]}", aria-describedby="btnGroupAddon")`

const ex = [
  [`  <${c[0]} role="group" aria-label="${c[12][0]}">${s[0]}\n  </${c[0]}>`, `  ${c[0]}(role="group", aria-label="${c[12][0]}")${s[1]}`, 0, false],
  [`  <${c[0]}>${s[6]}\n  </${c[0]}>`, `  ${c[0]}${s[7]}`, 0, false],
  [`  <${c[0]} role="group" aria-label="${c[12][1]}">${s[2]}\n  </${c[0]}>`, `  ${c[0]}(role="group", aria-label="${c[12][1]}")${s[3]}`, 0, false],
  [`  <${c[0]} role="group" aria-label="${c[12][2]}">${s[4]}\n  </${c[0]}>`, `  ${c[0]}(role="group", aria-label="${c[12][2]}")${s[5]}`, 0, false],
  [`  <${c[0]} role="group" aria-label="${c[12][3]}">${s[8]}\n  </${c[0]}>`, `  ${c[0]}(role="group", aria-label="${c[12][3]}")${s[9]}`, 1, false],
  [`  <${c[0]} role="group" aria-label="${c[12][3]}">${s[10]}\n  </${c[0]}>`, `  ${c[0]}(role="group", aria-label="${c[12][3]}")${s[11]}`, 1, false],
  [`  <${c[3]} role="toolbar" aria-label="${c[12][4]}">${s[14]}\n  </${c[3]}>`, `  ${c[3]}(role="toolbar", aria-label="${c[12][4]}")${s[15]}`, 2, false],
  [
    `  <${c[3]} className="mb-3" role="toolbar" aria-label="${c[12][4]}">${tbInnerHtml}\n  </${c[3]}>\n  <${c[3]}\n    className="justify-content-between"\n    role="group"\n    aria-label="${c[12][4]}"\n  >${tbInnerHtml}\n  </${c[3]}>`,
    `  ${c[3]}.mb-3(role="toolbar", aria-label="${c[12][4]}")${tbInnerPug}\n  ${c[3]}.justify-content-between(role="group", aria-label="${c[12][4]}")${tbInnerPug}`,
    3,
    true
  ],
  [s[18].slice(1), s[19].slice(1), 0, true],
  [
    `  <${c[0]} role="group" aria-label="${c[12][5]}">\n    <${c[1]} color="primary">1</${c[1]}>\n    <${c[1]} color="primary">2</${c[1]}>${ddHtml}\n  </${c[0]}>`,
    `  ${c[0]}(role="group", aria-label="${c[12][5]}")\n    ${c[1]}(color="primary") 1\n    ${c[1]}(color="primary") 2${ddPug}`,
    4,
    false
  ],
  [`  <${c[0]} vertical role="group" aria-label="${c[12][6]}">${s[22]}\n  </${c[0]}>`, `  ${c[0]}(vertical, role="group", aria-label="${c[12][6]}")${s[23]}`, 0, false],
  [`  <${c[0]} vertical role="group" aria-label="${c[12][6]}">${s[24]}\n  </${c[0]}>`, `  ${c[0]}(vertical, role="group", aria-label="${c[12][6]}")${s[25]}`, 4, false],
  [`  <${c[0]} vertical role="group" aria-label="${c[12][6]}">${s[12]}\n  </${c[0]}>`, `  ${c[0]}(vertical, role="group", aria-label="${c[12][6]}")${s[13]}`, 1, false]
].map(([h, p, i, isFrag]) => [c[18](h, sc[i], isFrag), c[19](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'size',
        type: "'sm' | 'lg'",
        desc: '按鈕群組尺寸，套用 btn-group-sm／btn-group-lg。'
      },
      {
        name: 'vertical',
        type: 'boolean',
        default: 'false',
        desc: '是否垂直排列（使用 btn-group-vertical）。'
      }
    ]
  },
  {
    name: c[3],
    props: [
      {
        name: 'role',
        type: 'string',
        default: "'toolbar'",
        desc: '工具列的 ARIA role 屬性。'
      }
    ]
  }
]

export function ButtonGroupPage() {
  return (
    <>
      <h2 id="basic-example">Basic example</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CButtonGroup role="group" aria-label={c[12][0]}>
          {dirs.map((d) => (
            <CButton key={d} color="primary">
              {d}
            </CButton>
          ))}
        </CButtonGroup>
      </TestDocCard>

      <h5 id="ensure-the-correct-role-and-provide-a-label">Ensure the correct `role` and provide a label</h5>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CButtonGroup>
          {links.map((lk, i) => (
            <CButton key={i} href="#" color="primary" active={lk.active}>
              {lk.label}
            </CButton>
          ))}
        </CButtonGroup>
      </TestDocCard>

      <h2 id="mixed-styles">Mixed styles</h2>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CButtonGroup role="group" aria-label={c[12][1]}>
          {dirs.map((d, i) => (
            <CButton key={d} color={mixedColors[i]}>
              {d}
            </CButton>
          ))}
        </CButtonGroup>
      </TestDocCard>

      <h2 id="outlined-styles">Outlined styles</h2>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CButtonGroup role="group" aria-label={c[12][2]}>
          {dirs.map((d) => (
            <CButton key={d} color="primary" variant="outline">
              {d}
            </CButton>
          ))}
        </CButtonGroup>
      </TestDocCard>

      <h2 id="checkbox-and-radio-button-groups">Checkbox and radio button groups</h2>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <CButtonGroup role="group" aria-label={c[12][3]}>
          {[1, 2, 3].map((n) => (
            <CFormCheck
              key={n}
              id={`btncheck${n}`}
              button={{ color: 'primary', variant: 'outline' }}
              autoComplete="off"
              label={`Checkbox ${n}`}
            />
          ))}
        </CButtonGroup>
      </TestDocCard>

      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        <CButtonGroup role="group" aria-label={c[12][3]}>
          {[1, 2, 3].map((n) => (
            <CFormCheck
              key={n}
              id={`btnradio${n}`}
              type="radio"
              button={{ color: 'primary', variant: 'outline' }}
              name="btnradio"
              autoComplete="off"
              label={`Radio ${n}`}
              defaultChecked={n === 1}
            />
          ))}
        </CButtonGroup>
      </TestDocCard>

      <h2 id="button-toolbar">Button toolbar</h2>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        <CButtonToolbar role="toolbar" aria-label={c[12][4]}>
          {toolbarGroups.map((g) => (
            <CButtonGroup
              key={g.label}
              className="me-2"
              role="group"
              aria-label={g.label}
            >
              {g.items.map((n) => (
                <CButton key={n} color={g.color}>
                  {n}
                </CButton>
              ))}
            </CButtonGroup>
          ))}
        </CButtonToolbar>
      </TestDocCard>

      <TestDocCard code={ex[7][0]} jsxCode={ex[7][0]} pugCode={ex[7][1]}>
        {toolbarConfigs.map((tb) => (
          <CButtonToolbar
            key={tb.cls}
            className={tb.cls}
            role={tb.role}
            aria-label={c[12][4]}
          >
            <CButtonGroup className="me-2" role="group" aria-label={toolbarGroups[0].label}>
              {[1, 2, 3, 4].map((n) => (
                <CButton key={n} color="secondary" variant="outline">
                  {n}
                </CButton>
              ))}
            </CButtonGroup>
            <CInputGroup>
              <CInputGroupText>@</CInputGroupText>
              <CFormInput
                placeholder={c[13]}
                aria-label={c[13]}
                aria-describedby="btnGroupAddon"
              />
            </CInputGroup>
          </CButtonToolbar>
        ))}
      </TestDocCard>

      <h2 id="sizing">Sizing</h2>
      <TestDocCard code={ex[8][0]} jsxCode={ex[8][0]} pugCode={ex[8][1]}>
        {sizeGroups.map((sg, idx) => (
          <React.Fragment key={sg.label}>
            {idx > 0 && <br />}
            <CButtonGroup size={sg.size} role="group" aria-label={sg.label}>
              {dirs.map((d) => (
                <CButton key={d} color="primary" variant="outline">
                  {d}
                </CButton>
              ))}
            </CButtonGroup>
          </React.Fragment>
        ))}
      </TestDocCard>

      <h2 id="nesting">Nesting</h2>
      <TestDocCard code={ex[9][0]} jsxCode={ex[9][0]} pugCode={ex[9][1]}>
        <CButtonGroup role="group" aria-label={c[12][5]}>
          {[1, 2].map((n) => (
            <CButton key={n} color="primary">
              {n}
            </CButton>
          ))}
          <CDropdown variant="btn-group">
            <CDropdownToggle color="primary">{c[14]}</CDropdownToggle>
            <CDropdownMenu>
              {ddItems.map((item) => (
                <CDropdownItem key={item} href="#">
                  {item}
                </CDropdownItem>
              ))}
              <CDropdownDivider />
              <CDropdownItem href="#">{c[15]}</CDropdownItem>
            </CDropdownMenu>
          </CDropdown>
        </CButtonGroup>
      </TestDocCard>

      <h2 id="vertical-variation">Vertical variation</h2>
      <TestDocCard code={ex[10][0]} jsxCode={ex[10][0]} pugCode={ex[10][1]}>
        <CButtonGroup vertical role="group" aria-label={c[12][6]}>
          {[1, 2, 3, 4, 5, 6, 7].map((n) => (
            <CButton key={n} color="primary">
              {c[16]}
            </CButton>
          ))}
        </CButtonGroup>
      </TestDocCard>

      <TestDocCard code={ex[11][0]} jsxCode={ex[11][0]} pugCode={ex[11][1]}>
        <CButtonGroup vertical role="group" aria-label={c[12][6]}>
          {verticalMix.map((isDd, idx) =>
            isDd ? (
              <CDropdown key={idx} variant="btn-group">
                <CDropdownToggle color="primary">{c[14]}</CDropdownToggle>
                <CDropdownMenu>
                  {ddItems.map((item) => (
                    <CDropdownItem key={item} href="#">
                      {item}
                    </CDropdownItem>
                  ))}
                  <CDropdownDivider />
                  <CDropdownItem href="#">{c[15]}</CDropdownItem>
                </CDropdownMenu>
              </CDropdown>
            ) : (
              <CButton key={idx} color="primary">
                {c[16]}
              </CButton>
            )
          )}
        </CButtonGroup>
      </TestDocCard>

      <TestDocCard code={ex[12][0]} jsxCode={ex[12][0]} pugCode={ex[12][1]}>
        <CButtonGroup vertical role="group" aria-label={c[12][6]}>
          {[1, 2, 3].map((n) => (
            <CFormCheck
              key={n}
              id={`vbtnradio${n}`}
              type="radio"
              button={{ color: 'danger', variant: 'outline' }}
              name="vbtnradio"
              autoComplete="off"
              label={`Radio ${n}`}
              defaultChecked={n === 1}
            />
          ))}
        </CButtonGroup>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default ButtonGroupPage
