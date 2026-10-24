/**
 * 表單排版與佈局文檔與實體驗證頁面 (LayoutPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CRow } from '@/coreui/components/CRow.jsx'
import { CCol } from '@/coreui/components/CCol.jsx'
import { CForm } from '@/coreui/components/CForm.jsx'
import { CFormInput } from '@/coreui/components/CFormInput.jsx'
import { CFormLabel } from '@/coreui/components/CFormLabel.jsx'
import { CFormSelect } from '@/coreui/components/CFormSelect.jsx'
import { CFormCheck } from '@/coreui/components/CFormCheck.jsx'
import { CButton } from '@/coreui/components/CButton.jsx'
import { CInputGroup } from '@/coreui/components/CInputGroup.jsx'
import { CInputGroupText } from '@/coreui/components/CInputGroupText.jsx'

const c = [
  'template',
  'CContainer',
  'CRow',
  'CCol',
  'CForm',
  'CFormLabel',
  'CFormInput',
  'CFormSelect',
  'CFormCheck',
  'CButton',
  'CInputGroup',
  'CInputGroupText',
  'Email',
  'Password',
  'Address',
  'Address 2',
  'City',
  'State',
  'Zip',
  'Choose...',
  'Sign in',
  'Submit',
  'Name',
  'Jane Doe',
  'Username',
  'Preference',
  'Remember me',
  'visually-hidden',
  'col-sm-2 col-form-label',
  (list) =>
    `import React from 'react'\nimport {\n  ${list.join(',\n  ')},\n} from '@coreui/react'`,
  (body, script) => `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``
]

const nameFields = ['First name', 'Last name']

const gridInputs = [
  { col: 'md', span: 6, md: 6, id: 'inputEmail4', label: c[12], attr: 'type="email"', type: 'email' },
  { col: 'md', span: 6, md: 6, id: 'inputPassword4', label: c[13], attr: 'type="password"', type: 'password' },
  { col: 'xs', span: 12, xs: 12, id: 'inputAddress', label: c[14], attr: 'placeholder="1234 Main St"', placeholder: '1234 Main St' },
  { col: 'xs', span: 12, xs: 12, id: 'inputAddress2', label: c[15], attr: 'placeholder="Apartment, studio, or floor"', placeholder: 'Apartment, studio, or floor' },
  { col: 'md', span: 6, md: 6, id: 'inputCity', label: c[16], attr: '' }
]

const horizInputs = [
  { id: 'inputEmail3', label: c[12], type: 'email' },
  { id: 'inputPassword3', label: c[13], type: 'password' }
]

const radios = [
  { id: 'gridRadios1', value: 'option1', label: 'First radio', extra: 'defaultChecked', checked: true },
  { id: 'gridRadios2', value: 'option2', label: 'Second radio', extra: '' },
  { id: 'gridRadios3', value: 'option3', label: 'Third disabled radio', extra: 'disabled', disabled: true }
]

const labelSizes = [
  { id: 'colFormLabelSm', sz: '-sm', mb: true },
  { id: 'colFormLabel', sz: '', mb: true },
  { id: 'colFormLabelLg', sz: '-lg', mb: false }
]

const colSizes = [
  { sm: 7, attr: 'sm={7}', label: c[16] },
  { sm: true, attr: 'sm', label: c[17] },
  { sm: true, attr: 'sm', label: c[18] }
]

const selectOpts = [
  { val: '1', text: 'One' },
  { val: '2', text: 'Two' },
  { val: '3', text: 'Three' }
]

const autoForms = [
  {
    hClass: 'row gy-2 gx-3 align-items-center',
    pClass: '.row.gy-2.gx-3.align-items-center',
    xs1: 'auto',
    col1: 'xs="auto"',
    col2: 'xs="auto"',
    nameId: 'autoSizingInput',
    userId: 'autoSizingInputGroup',
    selId: 'autoSizingSelect',
    chkId: 'autoSizingCheck',
    scIdx: 4
  },
  {
    hClass: 'row gx-3 gy-2 align-items-center',
    pClass: '.row.gx-3.gy-2.align-items-center',
    sm1: 3,
    col1: 'sm={3}',
    col2: 'xs="auto"',
    nameId: 'specificSizeInputName',
    userId: 'specificSizeInputGroupUsername',
    selId: 'specificSizeSelect',
    chkId: 'autoSizingCheck2',
    scIdx: 4
  },
  {
    hClass: 'row row-cols-lg-auto g-3 align-items-center',
    pClass: '.row.row-cols-lg-auto.g-3.align-items-center',
    col1: 'xs={12}',
    col2: 'xs={12}',
    nameId: '',
    userId: 'inlineFormInputGroupUsername',
    selId: 'inlineFormSelectPref',
    chkId: 'inlineFormCheck',
    scIdx: 5
  }
]

const sc = [
  c[29]([c[2], c[3], c[6]]),
  c[29]([c[4], c[3], c[5], c[6], c[7], c[8], c[9]]),
  c[29]([c[4], c[2], c[5], c[3], c[6], c[8], c[9]]),
  c[29]([c[2], c[5], c[3], c[6]]),
  c[29]([c[4], c[3], c[5], c[6], c[10], c[11], c[7], c[8], c[9]]),
  c[29]([c[4], c[3], c[5], c[10], c[11], c[6], c[7], c[8], c[9]])
]

const s = Array(14).fill('')

for (const n of nameFields) {
  s[0] += `\n    <${c[3]} xs>\n      <${c[6]} placeholder="${n}" aria-label="${n}" />\n    </${c[3]}>`
  s[1] += `\n    ${c[3]}(xs)\n      ${c[6]}(placeholder="${n}" aria-label="${n}")`
}

for (const g of gridInputs) {
  s[2] += `\n    <${c[3]} ${g.col}={${g.span}}>\n      <${c[5]} htmlFor="${g.id}">${g.label}</${c[5]}>\n      <${c[6]} id="${g.id}"${g.attr ? ` ${g.attr}` : ''} />\n    </${c[3]}>`
  s[3] += `\n    ${c[3]}(${g.col}=${g.span})\n      ${c[5]}(htmlFor="${g.id}") ${g.label}\n      ${c[6]}#${g.id}${g.attr ? `(${g.attr})` : ''}`
}

for (const h of horizInputs) {
  s[4] += `\n    <${c[2]} className="mb-3">\n      <${c[5]} htmlFor="${h.id}" className="${c[28]}">${h.label}</${c[5]}>\n      <${c[3]} sm={10}>\n        <${c[6]} id="${h.id}" type="${h.type}" />\n      </${c[3]}>\n    </${c[2]}>`
  s[5] += `\n    ${c[2]}.mb-3\n      ${c[5]}.col-sm-2.col-form-label(htmlFor="${h.id}") ${h.label}\n      ${c[3]}(sm=10)\n        ${c[6]}#${h.id}(type="${h.type}")`
}

for (const r of radios) {
  s[6] += `\n        <${c[8]}\n          id="${r.id}"\n          type="radio"\n          name="gridRadios"\n          value="${r.value}"\n          label="${r.label}"${r.extra ? `\n          ${r.extra}` : ''}\n        />`
  s[7] += `\n        ${c[8]}#${r.id}(type="radio" name="gridRadios" value="${r.value}" label="${r.label}"${r.extra ? ` ${r.extra}` : ''})`
}

for (const l of labelSizes) {
  const ph = `col-form-label${l.sz}`
  s[8] += l.sz
    ? `\n  <${c[2]}${l.mb ? ' className="mb-3"' : ''}>\n    <${c[5]} htmlFor="${l.id}" className="${c[28]} ${ph}">\n      ${c[12]}\n    </${c[5]}>\n    <${c[3]} sm={10}>\n      <${c[6]}\n        id="${l.id}"\n        type="email"\n        className="form-control form-control${l.sz}"\n        placeholder="${ph}"\n      />\n    </${c[3]}>\n  </${c[2]}>`
    : `\n  <${c[2]} className="mb-3">\n    <${c[5]} htmlFor="${l.id}" className="${c[28]}">${c[12]}</${c[5]}>\n    <${c[3]} sm={10}>\n      <${c[6]} id="${l.id}" type="email" placeholder="${ph}" />\n    </${c[3]}>\n  </${c[2]}>`
  s[9] += `\n  ${c[2]}${l.mb ? '.mb-3' : ''}\n    ${c[5]}.col-sm-2.col-form-label${l.sz ? `.${ph}` : ''}(htmlFor="${l.id}") ${c[12]}\n    ${c[3]}(sm=10)\n      ${c[6]}#${l.id}${l.sz ? `.form-control.form-control${l.sz}` : ''}(type="email" placeholder="${ph}")`
}

for (const col of colSizes) {
  s[10] += `\n    <${c[3]} ${col.attr}>\n      <${c[6]} placeholder="${col.label}" aria-label="${col.label}" />\n    </${c[3]}>`
  s[11] += `\n    ${c[3]}(${col.attr})\n      ${c[6]}(placeholder="${col.label}" aria-label="${col.label}")`
}

for (const o of selectOpts) {
  s[12] += `\n        <option value="${o.val}">${o.text}</option>`
  s[13] += `\n        option(value="${o.val}") ${o.text}`
}

const buildAutoForm = (f) => {
  const nameHtml = f.nameId
    ? `\n    <${c[3]} ${f.col1}>\n      <${c[5]} className="${c[27]}" htmlFor="${f.nameId}">${c[22]}</${c[5]}>\n      <${c[6]} id="${f.nameId}" placeholder="${c[23]}" />\n    </${c[3]}>`
    : ''
  const namePug = f.nameId
    ? `\n    ${c[3]}(${f.col1})\n      ${c[5]}.${c[27]}(htmlFor="${f.nameId}") ${c[22]}\n      ${c[6]}#${f.nameId}(placeholder="${c[23]}")`
    : ''
  return [
    `  <${c[4]} className="${f.hClass}">${nameHtml}
    <${c[3]} ${f.col1}>
      <${c[5]} className="${c[27]}" htmlFor="${f.userId}">${c[24]}</${c[5]}>
      <${c[10]}>
        <${c[11]}>@</${c[11]}>
        <${c[6]} id="${f.userId}" placeholder="${c[24]}" />
      </${c[10]}>
    </${c[3]}>
    <${c[3]} ${f.col1}>
      <${c[5]} className="${c[27]}" htmlFor="${f.selId}">${c[25]}</${c[5]}>
      <${c[7]} id="${f.selId}">
        <option>${c[19]}</option>${s[12]}
      </${c[7]}>
    </${c[3]}>
    <${c[3]} ${f.col2}>
      <${c[8]} id="${f.chkId}" type="checkbox" label="${c[26]}" />
    </${c[3]}>
    <${c[3]} ${f.col2}>
      <${c[9]} color="primary" type="submit">${c[21]}</${c[9]}>
    </${c[3]}>
  </${c[4]}>`,
    `  ${c[4]}${f.pClass}${namePug}
    ${c[3]}(${f.col1})
      ${c[5]}.${c[27]}(htmlFor="${f.userId}") ${c[24]}
      ${c[10]}
        ${c[11]} @
        ${c[6]}#${f.userId}(placeholder="${c[24]}")
    ${c[3]}(${f.col1})
      ${c[5]}.${c[27]}(htmlFor="${f.selId}") ${c[25]}
      ${c[7]}#${f.selId}
        option ${c[19]}${s[13]}
    ${c[3]}(${f.col2})
      ${c[8]}#${f.chkId}(type="checkbox" label="${c[26]}")
    ${c[3]}(${f.col2})
      ${c[9]}(color="primary" type="submit") ${c[21]}`,
    f.scIdx
  ]
}

const ex = [
  [`  <${c[2]}>${s[0]}\n  </${c[2]}>`, `  ${c[2]}${s[1]}`, 0],
  [`  <${c[2]} className="g-3">${s[0]}\n  </${c[2]}>`, `  ${c[2]}.g-3${s[1]}`, 0],
  [
    `  <${c[4]} className="row g-3">${s[2]}
    <${c[3]} md={4}>
      <${c[5]} htmlFor="inputState">${c[17]}</${c[5]}>
      <${c[7]} id="inputState">
        <option>${c[19]}</option>
        <option>...</option>
      </${c[7]}>
    </${c[3]}>
    <${c[3]} md={2}>
      <${c[5]} htmlFor="inputZip">${c[18]}</${c[5]}>
      <${c[6]} id="inputZip" />
    </${c[3]}>
    <${c[3]} xs={12}>
      <${c[8]} id="gridCheck" type="checkbox" label="Check me out" />
    </${c[3]}>
    <${c[3]} xs={12}>
      <${c[9]} color="primary" type="submit">${c[20]}</${c[9]}>
    </${c[3]}>
  </${c[4]}>`,
    `  ${c[4]}.row.g-3${s[3]}
    ${c[3]}(md=4)
      ${c[5]}(htmlFor="inputState") ${c[17]}
      ${c[7]}#inputState
        option ${c[19]}
        option ...
    ${c[3]}(md=2)
      ${c[5]}(htmlFor="inputZip") ${c[18]}
      ${c[6]}#inputZip
    ${c[3]}(xs=12)
      ${c[8]}#gridCheck(type="checkbox" label="Check me out")
    ${c[3]}(xs=12)
      ${c[9]}(color="primary" type="submit") ${c[20]}`,
    1
  ],
  [
    `  <${c[4]}>${s[4]}
    <fieldset className="row mb-3">
      <legend className="col-form-label col-sm-2 pt-0">Radios</legend>
      <${c[3]} sm={10}>${s[6]}
      </${c[3]}>
    </fieldset>
    <${c[2]} className="mb-3">
      <div className="col-sm-10 offset-sm-2">
        <${c[8]} id="gridCheck1" type="checkbox" label="Example checkbox" />
      </div>
    </${c[2]}>
    <${c[9]} color="primary" type="submit">${c[20]}</${c[9]}>
  </${c[4]}>`,
    `  ${c[4]}${s[5]}
    fieldset.row.mb-3
      legend.col-form-label.col-sm-2.pt-0 Radios
      ${c[3]}(sm=10)${s[7]}
    ${c[2]}.mb-3
      div.col-sm-10.offset-sm-2
        ${c[8]}#gridCheck1(type="checkbox" label="Example checkbox")
    ${c[9]}(color="primary" type="submit") ${c[20]}`,
    2
  ],
  [s[8].slice(1), s[9].slice(1), 3],
  [`  <${c[2]} className="g-3">${s[10]}\n  </${c[2]}>`, `  ${c[2]}.g-3${s[11]}`, 0],
  ...autoForms.map(buildAutoForm)
].map(([h, p, i]) => [c[30](h, sc[i]), c[31](p, sc[i])])

// ---- API ----
const bps = ['sm', 'md', 'lg', 'xl', 'xxl']
const rowColType = '{ cols?: number | string, gutter?: number, gutterX?: number, gutterY?: number }'
const colSpanType =
  'boolean | number | string | { span?: boolean | number | string, order?: number | string, offset?: number }'

const apiItems = [
  {
    name: c[1],
    note: '以下斷點屬性只在元件建立時讀取一次，之後變更不會更新 class。同時設定多個時會同時加上多個 container-* class；都沒設定時使用 .container。',
    props: [
      ...bps.map((bp) => ({
        name: bp,
        type: 'boolean',
        default: 'false',
        desc: `套用 .container-${bp}，寬度在 ${bp} 斷點以上才固定、之下為 100%。`
      })),
      { name: 'fluid', type: 'boolean', default: 'false', desc: '套用 .container-fluid，寬度在所有斷點皆為 100%。' }
    ]
  },
  {
    name: c[2],
    note: '斷點屬性只在元件建立時讀取一次，之後變更不會更新 class。',
    props: [
      {
        name: 'xs',
        type: rowColType,
        desc: '所有螢幕寬度的設定：cols 對應 .row-cols-{n}（每列欄數），gutter / gutterX / gutterY 對應 .g-{n} / .gx-{n} / .gy-{n}（欄間距，僅接受數字）。'
      },
      ...bps.map((bp, i) => ({
        name: bp,
        type: rowColType,
        desc: `${bp} 斷點以上的設定，欄位同 xs，class 加上 -${bp} 後綴${i === 0 ? '（例如 .row-cols-sm-2）' : ''}。`
      }))
    ]
  },
  {
    name: c[3],
    note: '斷點屬性只在元件建立時讀取一次，之後變更不會更新 class；完全沒有設定任何斷點時套用 .col。',
    props: [
      {
        name: 'xs',
        type: colSpanType,
        desc: '所有螢幕寬度的欄寬：true 為 .col（等寬自動）、數字或字串為 .col-{n}；傳入物件時 span 決定欄寬、order 對應 .order-{n}、offset 對應 .offset-{n}（僅接受數字）。字串若是以大括號包住的物件字面值也會被解析為物件。'
      },
      ...bps.map((bp, i) => ({
        name: bp,
        type: colSpanType,
        desc: `${bp} 斷點以上的欄寬，格式同 xs，class 加上 -${bp} 後綴${i === 0 ? '（例如 .col-sm-6）' : ''}。`
      }))
    ]
  }
]

export function LayoutPage() {
  return (
    <>
      <h2 id="form-grid">Form grid</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CRow>
          {nameFields.map((n) => (
            <CCol key={n} xs>
              <CFormInput placeholder={n} aria-label={n} />
            </CCol>
          ))}
        </CRow>
      </TestDocCard>

      <h2 id="gutters">Gutters</h2>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CRow className="g-3">
          {nameFields.map((n) => (
            <CCol key={n} xs>
              <CFormInput placeholder={n} aria-label={n} />
            </CCol>
          ))}
        </CRow>
      </TestDocCard>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CForm className="row g-3">
          {gridInputs.map((g) => (
            <CCol key={g.id} md={g.md} xs={g.xs}>
              <CFormLabel htmlFor={g.id}>{g.label}</CFormLabel>
              <CFormInput id={g.id} type={g.type} placeholder={g.placeholder} />
            </CCol>
          ))}
          <CCol md={4}>
            <CFormLabel htmlFor="inputState">{c[17]}</CFormLabel>
            <CFormSelect id="inputState">
              <option>{c[19]}</option>
              <option>...</option>
            </CFormSelect>
          </CCol>
          <CCol md={2}>
            <CFormLabel htmlFor="inputZip">{c[18]}</CFormLabel>
            <CFormInput id="inputZip" />
          </CCol>
          <CCol xs={12}>
            <CFormCheck id="gridCheck" type="checkbox" label="Check me out" />
          </CCol>
          <CCol xs={12}>
            <CButton color="primary" type="submit">{c[20]}</CButton>
          </CCol>
        </CForm>
      </TestDocCard>

      <h2 id="horizontal-form">Horizontal form</h2>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CForm>
          {horizInputs.map((h) => (
            <CRow key={h.id} className="mb-3">
              <CFormLabel htmlFor={h.id} className={c[28]}>{h.label}</CFormLabel>
              <CCol sm={10}>
                <CFormInput id={h.id} type={h.type} />
              </CCol>
            </CRow>
          ))}
          <fieldset className="row mb-3">
            <legend className="col-form-label col-sm-2 pt-0">Radios</legend>
            <CCol sm={10}>
              {radios.map((r) => (
                <CFormCheck
                  key={r.id}
                  id={r.id}
                  type="radio"
                  name="gridRadios"
                  value={r.value}
                  label={r.label}
                  defaultChecked={r.checked}
                  disabled={r.disabled}
                />
              ))}
            </CCol>
          </fieldset>
          <CRow className="mb-3">
            <div className="col-sm-10 offset-sm-2">
              <CFormCheck id="gridCheck1" type="checkbox" label="Example checkbox" />
            </div>
          </CRow>
          <CButton color="primary" type="submit">{c[20]}</CButton>
        </CForm>
      </TestDocCard>

      <h3 id="horizontal-form-label-sizing">Horizontal form label sizing</h3>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        {labelSizes.map((l) => (
          <CRow key={l.id} className={l.mb ? 'mb-3' : undefined}>
            <CFormLabel htmlFor={l.id} className={`${c[28]}${l.sz ? ` col-form-label${l.sz}` : ''}`}>
              {c[12]}
            </CFormLabel>
            <CCol sm={10}>
              <CFormInput
                id={l.id}
                type="email"
                className={l.sz ? `form-control form-control${l.sz}` : undefined}
                placeholder={`col-form-label${l.sz}`}
              />
            </CCol>
          </CRow>
        ))}
      </TestDocCard>

      <h2 id="column-sizing">Column sizing</h2>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        <CRow className="g-3">
          {colSizes.map((col) => (
            <CCol key={col.label} sm={col.sm}>
              <CFormInput placeholder={col.label} aria-label={col.label} />
            </CCol>
          ))}
        </CRow>
      </TestDocCard>

      <h2 id="auto-sizing">Auto-sizing</h2>
      {autoForms.slice(0, 2).map((f, idx) => (
        <TestDocCard key={idx} code={ex[6 + idx][0]} jsxCode={ex[6 + idx][0]} pugCode={ex[6 + idx][1]}>
          <CForm className={f.hClass}>
            {f.nameId ? (
              <CCol xs={f.xs1} sm={f.sm1}>
                <CFormLabel className={c[27]} htmlFor={f.nameId}>{c[22]}</CFormLabel>
                <CFormInput id={f.nameId} placeholder={c[23]} />
              </CCol>
            ) : null}
            <CCol xs={f.xs1} sm={f.sm1}>
              <CFormLabel className={c[27]} htmlFor={f.userId}>{c[24]}</CFormLabel>
              <CInputGroup>
                <CInputGroupText>@</CInputGroupText>
                <CFormInput id={f.userId} placeholder={c[24]} />
              </CInputGroup>
            </CCol>
            <CCol xs={f.xs1} sm={f.sm1}>
              <CFormLabel className={c[27]} htmlFor={f.selId}>{c[25]}</CFormLabel>
              <CFormSelect id={f.selId}>
                <option>{c[19]}</option>
                {selectOpts.map((o) => (
                  <option key={o.val} value={o.val}>{o.text}</option>
                ))}
              </CFormSelect>
            </CCol>
            <CCol xs="auto">
              <CFormCheck id={f.chkId} type="checkbox" label={c[26]} />
            </CCol>
            <CCol xs="auto">
              <CButton color="primary" type="submit">{c[21]}</CButton>
            </CCol>
          </CForm>
        </TestDocCard>
      ))}

      <h2 id="inline-forms">Inline forms</h2>
      <TestDocCard code={ex[8][0]} jsxCode={ex[8][0]} pugCode={ex[8][1]}>
        <CForm className={autoForms[2].hClass}>
          <CCol xs={12}>
            <CFormLabel className={c[27]} htmlFor={autoForms[2].userId}>{c[24]}</CFormLabel>
            <CInputGroup>
              <CInputGroupText>@</CInputGroupText>
              <CFormInput id={autoForms[2].userId} placeholder={c[24]} />
            </CInputGroup>
          </CCol>
          <CCol xs={12}>
            <CFormLabel className={c[27]} htmlFor={autoForms[2].selId}>{c[25]}</CFormLabel>
            <CFormSelect id={autoForms[2].selId}>
              <option>{c[19]}</option>
              {selectOpts.map((o) => (
                <option key={o.val} value={o.val}>{o.text}</option>
              ))}
            </CFormSelect>
          </CCol>
          <CCol xs={12}>
            <CFormCheck id={autoForms[2].chkId} type="checkbox" label={c[26]} />
          </CCol>
          <CCol xs={12}>
            <CButton color="primary" type="submit">{c[21]}</CButton>
          </CCol>
        </CForm>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default LayoutPage
