<template>
  <h2 id="form-grid">Form grid</h2>
  <TestDocCard :htm="ex[0][0]" :pug="ex[0][1]">
    <Row>
      <Col v-for="n in nameFields" :key="n" xs>
        <FormInput :placeholder="n" :aria-label="n" />
      </Col>
    </Row>
  </TestDocCard>
  <h2 id="gutters">Gutters</h2>
  <TestDocCard :htm="ex[1][0]" :pug="ex[1][1]">
    <Row class="g-3">
      <Col v-for="n in nameFields" :key="n" xs>
        <FormInput :placeholder="n" :aria-label="n" />
      </Col>
    </Row>
  </TestDocCard>
  <TestDocCard :htm="ex[2][0]" :pug="ex[2][1]">
    <Form class="row g-3">
      <Col v-for="g in gridInputs" :key="g.id" :md="g.md" :xs="g.xs">
        <FormLabel :for="g.id">{{ g.label }}</FormLabel>
        <FormInput :id="g.id" :type="g.type" :placeholder="g.placeholder" />
      </Col>
      <Col md="4">
        <FormLabel for="inputState">{{ c[17] }}</FormLabel>
        <FormSelect id="inputState">
          <option>{{ c[19] }}</option>
          <option>...</option>
        </FormSelect>
      </Col>
      <Col md="2">
        <FormLabel for="inputZip">{{ c[18] }}</FormLabel>
        <FormInput id="inputZip" />
      </Col>
      <Col xs="12">
        <FormCheck id="gridCheck" type="checkbox" label="Check me out" />
      </Col>
      <Col xs="12">
        <Button color="primary" type="submit">{{ c[20] }}</Button>
      </Col>
    </Form>
  </TestDocCard>
  <h2 id="horizontal-form">Horizontal form</h2>
  <TestDocCard :htm="ex[3][0]" :pug="ex[3][1]">
    <Form>
      <Row v-for="h in horizInputs" :key="h.id" class="mb-3">
        <FormLabel :for="h.id" :class="c[28]">{{ h.label }}</FormLabel>
        <Col sm="10">
          <FormInput :id="h.id" :type="h.type" />
        </Col>
      </Row>
      <fieldset class="row mb-3">
        <legend class="col-form-label col-sm-2 pt-0">Radios</legend>
        <Col sm="10">
          <FormCheck
            v-for="r in radios"
            :key="r.id"
            :id="r.id"
            type="radio"
            name="gridRadios"
            :value="r.value"
            :label="r.label"
            :checked="r.checked"
            :disabled="r.disabled"
          />
        </Col>
      </fieldset>
      <Row class="mb-3">
        <div class="col-sm-10 offset-sm-2">
          <FormCheck id="gridCheck1" type="checkbox" label="Example checkbox" />
        </div>
      </Row>
      <Button color="primary" type="submit">{{ c[20] }}</Button>
    </Form>
  </TestDocCard>
  <h3 id="horizontal-form-label-sizing">Horizontal form label sizing</h3>
  <TestDocCard :htm="ex[4][0]" :pug="ex[4][1]">
    <Row v-for="l in labelSizes" :key="l.id" :class="l.mb ? 'mb-3' : undefined">
      <FormLabel :for="l.id" :class="`${c[28]}${l.sz ? ` col-form-label${l.sz}` : ''}`">{{
        c[12]
      }}</FormLabel>
      <Col sm="10">
        <FormInput
          :id="l.id"
          type="email"
          :class="l.sz ? `form-control form-control${l.sz}` : undefined"
          :placeholder="`col-form-label${l.sz}`"
        />
      </Col>
    </Row>
  </TestDocCard>
  <h2 id="column-sizing">Column sizing</h2>
  <TestDocCard :htm="ex[5][0]" :pug="ex[5][1]">
    <Row class="g-3">
      <Col v-for="col in colSizes" :key="col.label" :sm="col.sm">
        <FormInput :placeholder="col.label" :aria-label="col.label" />
      </Col>
    </Row>
  </TestDocCard>
  <h2 id="auto-sizing">Auto-sizing</h2>
  <TestDocCard v-for="(f, idx) in autoForms.slice(0, 2)" :key="idx" :htm="ex[6 + idx][0]" :pug="ex[6 + idx][1]">
    <Form :class="f.hClass">
      <Col :xs="f.xs1" :sm="f.sm1">
        <FormLabel :class="c[27]" :for="f.nameId">{{ c[22] }}</FormLabel>
        <FormInput :id="f.nameId" :placeholder="c[23]" />
      </Col>
      <Col :xs="f.xs1" :sm="f.sm1">
        <FormLabel :class="c[27]" :for="f.userId">{{ c[24] }}</FormLabel>
        <InputGroup>
          <InputGroupText>@</InputGroupText>
          <FormInput :id="f.userId" :placeholder="c[24]" />
        </InputGroup>
      </Col>
      <Col :xs="f.xs1" :sm="f.sm1">
        <FormLabel :class="c[27]" :for="f.selId">{{ c[25] }}</FormLabel>
        <FormSelect :id="f.selId">
          <option>{{ c[19] }}</option>
          <option v-for="o in selectOpts" :key="o.val" :value="o.val">{{ o.text }}</option>
        </FormSelect>
      </Col>
      <Col xs="auto">
        <FormCheck :id="f.chkId" type="checkbox" :label="c[26]" />
      </Col>
      <Col xs="auto">
        <Button color="primary" type="submit">{{ c[21] }}</Button>
      </Col>
    </Form>
  </TestDocCard>
  <h2 id="inline-forms">Inline forms</h2>
  <TestDocCard :htm="ex[8][0]" :pug="ex[8][1]">
    <Form :class="autoForms[2].hClass">
      <Col xs="12">
        <FormLabel :class="c[27]" :for="autoForms[2].userId">{{ c[24] }}</FormLabel>
        <InputGroup>
          <InputGroupText>@</InputGroupText>
          <FormInput :id="autoForms[2].userId" :placeholder="c[24]" />
        </InputGroup>
      </Col>
      <Col xs="12">
        <FormLabel :class="c[27]" :for="autoForms[2].selId">{{ c[25] }}</FormLabel>
        <FormSelect :id="autoForms[2].selId">
          <option>{{ c[19] }}</option>
          <option v-for="o in selectOpts" :key="o.val" :value="o.val">{{ o.text }}</option>
        </FormSelect>
      </Col>
      <Col xs="12">
        <FormCheck :id="autoForms[2].chkId" type="checkbox" :label="c[26]" />
      </Col>
      <Col xs="12">
        <Button color="primary" type="submit">{{ c[21] }}</Button>
      </Col>
    </Form>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import Row from '@/coreui/components/Row.vue'
import Col from '@/coreui/components/Col.vue'
import FormInput from '@/coreui/components/FormInput.vue'
import Form from '@/coreui/components/Form.vue'
import FormLabel from '@/coreui/components/FormLabel.vue'
import FormSelect from '@/coreui/components/FormSelect.vue'
import FormCheck from '@/coreui/components/FormCheck.vue'
import Button from '@/coreui/components/Button.vue'
import InputGroup from '@/coreui/components/InputGroup.vue'
import InputGroupText from '@/coreui/components/InputGroupText.vue'

const c = [
  'template',
  'Container',
  'Row',
  'Col',
  'Form',
  'FormLabel',
  'FormInput',
  'FormSelect',
  'FormCheck',
  'Button',
  'InputGroup',
  'InputGroupText',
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
    `<script setup>\nimport ${
      list.length > 7 ? `{\n  ${list.join(',\n  ')},\n}` : `{ ${list.join(', ')} }`
    } from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]
const nameFields = ['First name', 'Last name']

const gridInputs = [
  { col: 'md', span: '6', md: '6', id: 'inputEmail4', label: c[12], attr: 'type="email"', type: 'email' },
  { col: 'md', span: '6', md: '6', id: 'inputPassword4', label: c[13], attr: 'type="password"', type: 'password' },
  { col: 'xs', span: '12', xs: '12', id: 'inputAddress', label: c[14], attr: 'placeholder="1234 Main St"', placeholder: '1234 Main St' },
  { col: 'xs', span: '12', xs: '12', id: 'inputAddress2', label: c[15], attr: 'placeholder="Apartment, studio, or floor"', placeholder: 'Apartment, studio, or floor' },
  { col: 'md', span: '6', md: '6', id: 'inputCity', label: c[16], attr: '' }
]

const horizInputs = [
  { id: 'inputEmail3', label: c[12], type: 'email' },
  { id: 'inputPassword3', label: c[13], type: 'password' }
]

const radios = [
  { id: 'gridRadios1', value: 'option1', label: 'First radio', extra: 'checked', checked: true },
  { id: 'gridRadios2', value: 'option2', label: 'Second radio', extra: '' },
  { id: 'gridRadios3', value: 'option3', label: 'Third disabled radio', extra: 'disabled', disabled: true }
]

const labelSizes = [
  { id: 'colFormLabelSm', sz: '-sm', mb: true },
  { id: 'colFormLabel', sz: '', mb: true },
  { id: 'colFormLabelLg', sz: '-lg', mb: false }
]

const colSizes = [
  { sm: '7', attr: 'sm="7"', label: c[16] },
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
    sm1: '3',
    col1: 'sm="3"',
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
    col1: 'xs="12"',
    col2: 'xs="12"',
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
  s[2] += `\n    <${c[3]} ${g.col}="${g.span}">\n      <${c[5]} for="${g.id}">${g.label}</${c[5]}>\n      <${c[6]} id="${g.id}"${g.attr ? ` ${g.attr}` : ''} />\n    </${c[3]}>`
  s[3] += `\n    ${c[3]}(${g.col}="${g.span}")\n      ${c[5]}(for="${g.id}") ${g.label}\n      ${c[6]}#${g.id}${g.attr ? `(${g.attr})` : ''}`
}

for (const h of horizInputs) {
  s[4] += `\n    <${c[2]} class="mb-3">\n      <${c[5]} for="${h.id}" class="${c[28]}">${h.label}</${c[5]}>\n      <${c[3]} sm="10">\n        <${c[6]} id="${h.id}" type="${h.type}" />\n      </${c[3]}>\n    </${c[2]}>`
  s[5] += `\n    ${c[2]}.mb-3\n      ${c[5]}.col-sm-2.col-form-label(for="${h.id}") ${h.label}\n      ${c[3]}(sm="10")\n        ${c[6]}#${h.id}(type="${h.type}")`
}

for (const r of radios) {
  s[6] += `\n        <${c[8]}\n          id="${r.id}"\n          type="radio"\n          name="gridRadios"\n          value="${r.value}"\n          label="${r.label}"${r.extra ? `\n          ${r.extra}` : ''}\n        />`
  s[7] += `\n        ${c[8]}#${r.id}(type="radio" name="gridRadios" value="${r.value}" label="${r.label}"${r.extra ? ` ${r.extra}` : ''})`
}

for (const l of labelSizes) {
  const ph = `col-form-label${l.sz}`
  s[8] += l.sz
    ? `\n  <${c[2]}${l.mb ? ' class="mb-3"' : ''}>\n    <${c[5]} for="${l.id}" class="${c[28]} ${ph}"\n      >${c[12]}</${c[5]}\n    >\n    <${c[3]} sm="10">\n      <${c[6]}\n        id="${l.id}"\n        type="email"\n        class="form-control form-control${l.sz}"\n        placeholder="${ph}"\n      />\n    </${c[3]}>\n  </${c[2]}>`
    : `\n  <${c[2]} class="mb-3">\n    <${c[5]} for="${l.id}" class="${c[28]}">${c[12]}</${c[5]}>\n    <${c[3]} sm="10">\n      <${c[6]} id="${l.id}" type="email" placeholder="${ph}" />\n    </${c[3]}>\n  </${c[2]}>`
  s[9] += `\n  ${c[2]}${l.mb ? '.mb-3' : ''}\n    ${c[5]}.col-sm-2.col-form-label${l.sz ? `.${ph}` : ''}(for="${l.id}") ${c[12]}\n    ${c[3]}(sm="10")\n      ${c[6]}#${l.id}${l.sz ? `.form-control.form-control${l.sz}` : ''}(type="email" placeholder="${ph}")`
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
    ? `\n    <${c[3]} ${f.col1}>\n      <${c[5]} class="${c[27]}" for="${f.nameId}">${c[22]}</${c[5]}>\n      <${c[6]} id="${f.nameId}" placeholder="${c[23]}" />\n    </${c[3]}>`
    : ''
  const namePug = f.nameId
    ? `\n    ${c[3]}(${f.col1})\n      ${c[5]}.${c[27]}(for="${f.nameId}") ${c[22]}\n      ${c[6]}#${f.nameId}(placeholder="${c[23]}")`
    : ''
  return [
    `  <${c[4]} class="${f.hClass}">${nameHtml}
    <${c[3]} ${f.col1}>
      <${c[5]} class="${c[27]}" for="${f.userId}">${c[24]}</${c[5]}>
      <${c[10]}>
        <${c[11]}>@</${c[11]}>
        <${c[6]} id="${f.userId}" placeholder="${c[24]}" />
      </${c[10]}>
    </${c[3]}>
    <${c[3]} ${f.col1}>
      <${c[5]} class="${c[27]}" for="${f.selId}">${c[25]}</${c[5]}>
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
      ${c[5]}.${c[27]}(for="${f.userId}") ${c[24]}
      ${c[10]}
        ${c[11]} @
        ${c[6]}#${f.userId}(placeholder="${c[24]}")
    ${c[3]}(${f.col1})
      ${c[5]}.${c[27]}(for="${f.selId}") ${c[25]}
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
  [`  <${c[2]} class="g-3">${s[0]}\n  </${c[2]}>`, `  ${c[2]}.g-3${s[1]}`, 0],
  [
    `  <${c[4]} class="row g-3">${s[2]}
    <${c[3]} md="4">
      <${c[5]} for="inputState">${c[17]}</${c[5]}>
      <${c[7]} id="inputState">
        <option>${c[19]}</option>
        <option>...</option>
      </${c[7]}>
    </${c[3]}>
    <${c[3]} md="2">
      <${c[5]} for="inputZip">${c[18]}</${c[5]}>
      <${c[6]} id="inputZip" />
    </${c[3]}>
    <${c[3]} xs="12">
      <${c[8]} id="gridCheck" type="checkbox" label="Check me out" />
    </${c[3]}>
    <${c[3]} xs="12">
      <${c[9]} color="primary" type="submit">${c[20]}</${c[9]}>
    </${c[3]}>
  </${c[4]}>`,
    `  ${c[4]}.row.g-3${s[3]}
    ${c[3]}(md="4")
      ${c[5]}(for="inputState") ${c[17]}
      ${c[7]}#inputState
        option ${c[19]}
        option ...
    ${c[3]}(md="2")
      ${c[5]}(for="inputZip") ${c[18]}
      ${c[6]}#inputZip
    ${c[3]}(xs="12")
      ${c[8]}#gridCheck(type="checkbox" label="Check me out")
    ${c[3]}(xs="12")
      ${c[9]}(color="primary" type="submit") ${c[20]}`,
    1
  ],
  [
    `  <${c[4]}>${s[4]}
    <fieldset class="row mb-3">
      <legend class="col-form-label col-sm-2 pt-0">Radios</legend>
      <${c[3]} sm="10">${s[6]}
      </${c[3]}>
    </fieldset>
    <${c[2]} class="mb-3">
      <div class="col-sm-10 offset-sm-2">
        <${c[8]} id="gridCheck1" type="checkbox" label="Example checkbox" />
      </div>
    </${c[2]}>
    <${c[9]} color="primary" type="submit">${c[20]}</${c[9]}>
  </${c[4]}>`,
    `  ${c[4]}${s[5]}
    fieldset.row.mb-3
      legend.col-form-label.col-sm-2.pt-0 Radios
      ${c[3]}(sm="10")${s[7]}
    ${c[2]}.mb-3
      div.col-sm-10.offset-sm-2
        ${c[8]}#gridCheck1(type="checkbox" label="Example checkbox")
    ${c[9]}(color="primary" type="submit") ${c[20]}`,
    2
  ],
  [s[8].slice(1), s[9].slice(1), 3],
  [`  <${c[2]} class="g-3">${s[10]}\n  </${c[2]}>`, `  ${c[2]}.g-3${s[11]}`, 0],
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
</script>
