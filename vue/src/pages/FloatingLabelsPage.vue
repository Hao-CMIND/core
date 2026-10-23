<template>
  <h2 id="example">Example</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CFormInput
      v-for="item in ex1Inputs"
      :id="item.id"
      :key="item.id"
      :class="item.cls"
      :type="item.type"
      :floating-label="item.label"
      :placeholder="item.placeholder"
    />
  </TestDocCard>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CFormFloating>
      <CFormInput
        id="floatingInputValue"
        type="email"
        :floating-label="c[13]"
        :placeholder="c[9]"
        :value="c[10]"
      />
    </CFormFloating>
  </TestDocCard>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CFormInput
      v-for="(item, idx) in ex3Inputs"
      id="floatingInputInvalid"
      :key="idx"
      :class="item.cls"
      type="email"
      :valid="item.valid"
      :invalid="item.invalid"
      :floating-label="c[8]"
      :placeholder="c[9]"
      :value="c[10]"
    />
  </TestDocCard>
  <h2 id="textareas">Textareas</h2>
  <TestDocCard v-for="(item, idx) in textareas" :key="item.id" :code="ex[3 + idx][0]" :pug-code="ex[3 + idx][1]">
    <CFormFloating>
      <CFormTextarea
        :id="item.id"
        :floating-label="c[14]"
        :placeholder="c[15]"
        :style="item.style"
      ></CFormTextarea>
    </CFormFloating>
  </TestDocCard>
  <h2 id="selects">Selects</h2>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <CFormFloating>
      <CFormSelect
        id="floatingSelect"
        :floating-label="c[16]"
        :aria-label="c[17]"
      >
        <option v-for="opt in selectOptions" :key="opt.text" :value="opt.value">{{ opt.text }}</option>
      </CFormSelect>
    </CFormFloating>
  </TestDocCard>
  <h2 id="layout">Layout</h2>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <CRow :xs="{ gutter: 2 }">
      <CCol md>
        <CFormFloating>
          <CFormInput
            id="floatingInputGrid"
            type="email"
            :floating-label="c[7]"
            :placeholder="c[9]"
            :value="c[11]"
          />
        </CFormFloating>
      </CCol>
      <CCol md>
        <CFormFloating>
          <CFormSelect
            id="floatingSelectGrid"
            :floating-label="c[16]"
            :aria-label="c[17]"
          >
            <option v-for="opt in selectOptions" :key="opt.text" :value="opt.value">{{ opt.text }}</option>
          </CFormSelect>
        </CFormFloating>
      </CCol>
    </CRow>
  </TestDocCard>
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import CFormInput from '@/coreui/components/CFormInput.vue'
import CFormFloating from '@/coreui/components/CFormFloating.vue'
import CFormTextarea from '@/coreui/components/CFormTextarea.vue'
import CFormSelect from '@/coreui/components/CFormSelect.vue'
import CRow from '@/coreui/components/CRow.vue'
import CCol from '@/coreui/components/CCol.vue'

const c = [
  'template',
  'CFormInput',
  'CFormFloating',
  'CFormTextarea',
  'CFormSelect',
  'CRow',
  'CCol',
  'Email address',
  'Email addresss',
  'name@example.com',
  'test@example.com',
  'email@example.com',
  'Password',
  'Input with value',
  'Comments',
  'Leave a comment here',
  'Works with selects',
  'Floating label select example',
  (body) => `  <${c[2]}>\n${body}\n  </${c[2]}>`,
  (body) => `  ${c[2]}\n${body}`,
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const ex1Inputs = [
  { id: 'floatingInput', cls: 'mb-3', type: 'email', label: c[7], placeholder: c[9] },
  { id: 'floatingPassword', type: 'password', label: c[12], placeholder: c[12] }
]

const ex3Inputs = [{ cls: 'mb-3', valid: true }, { invalid: true }]

const textareas = [
  { id: 'floatingTextarea' },
  { id: 'floatingTextarea2', style: 'height: 100px' }
]

const selectOptions = [
  { text: 'Open this select menu' },
  { value: '1', text: 'One' },
  { value: '2', text: 'Two' },
  { value: '3', text: 'Three' }
]

const sc = [
  c[20]([c[1]]),
  c[20]([c[2], c[1]]),
  c[20]([c[2], c[3]]),
  c[20]([c[2], c[4]]),
  c[20]([c[5], c[6], c[2], c[1], c[4]])
]

const s = Array(8).fill('')

for (const item of ex1Inputs) {
  const hCls = item.cls ? `\n    class="${item.cls}"` : ''
  const pCls = item.cls ? `.${item.cls}` : ''
  s[0] += `\n  <${c[1]}\n    id="${item.id}"${hCls}\n    type="${item.type}"\n    floating-label="${item.label}"\n    placeholder="${item.placeholder}"\n  />`
  s[1] += `\n  ${c[1]}#${item.id}${pCls}(\n    type="${item.type}"\n    floating-label="${item.label}"\n    placeholder="${item.placeholder}"\n  )`
}

for (const item of ex3Inputs) {
  const hCls = item.cls ? `\n    class="${item.cls}"` : ''
  const pCls = item.cls ? `.${item.cls}` : ''
  const hInv = item.invalid ? `\n    invalid` : ''
  const pInv = item.invalid ? `\n    invalid` : ''
  const hVal = item.valid ? `\n    valid` : ''
  const pVal = item.valid ? `\n    valid` : ''
  s[2] += `\n  <${c[1]}\n    id="floatingInputInvalid"${hCls}\n    type="email"${hInv}\n    floating-label="${c[8]}"\n    placeholder="${c[9]}"${hVal}\n    value="${c[10]}"\n  />`
  s[3] += `\n  ${c[1]}#floatingInputInvalid${pCls}(\n    type="email"${pInv}\n    floating-label="${c[8]}"\n    placeholder="${c[9]}"${pVal}\n    value="${c[10]}"\n  )`
}

for (const opt of selectOptions) {
  const hVal = opt.value ? ` value="${opt.value}"` : ''
  const pVal = opt.value ? `(value="${opt.value}")` : ''
  s[4] += `\n      <option${hVal}>${opt.text}</option>`
  s[5] += `\n      option${pVal} ${opt.text}`
  s[6] += `\n          <option${hVal}>${opt.text}</option>`
  s[7] += `\n          option${pVal} ${opt.text}`
}

const selectBlock = (id, indent, optHtml, optPug) => [
  `${indent}<${c[4]}\n${indent}  id="${id}"\n${indent}  floating-label="${c[16]}"\n${indent}  aria-label="${c[17]}"\n${indent}>${optHtml}\n${indent}</${c[4]}>`,
  `${indent}${c[4]}#${id}(\n${indent}  floating-label="${c[16]}"\n${indent}  aria-label="${c[17]}"\n${indent})${optPug}`
]

const [sel6H, sel6P] = selectBlock('floatingSelect', '    ', s[4], s[5])
const [sel7H, sel7P] = selectBlock('floatingSelectGrid', '        ', s[6], s[7])

const ex = [
  [s[0].slice(1), s[1].slice(1), 0],
  [
    c[18](
      `    <${c[1]}\n      id="floatingInputValue"\n      type="email"\n      floating-label="${c[13]}"\n      placeholder="${c[9]}"\n      value="${c[10]}"\n    />`
    ),
    c[19](
      `    ${c[1]}#floatingInputValue(\n      type="email"\n      floating-label="${c[13]}"\n      placeholder="${c[9]}"\n      value="${c[10]}"\n    )`
    ),
    1
  ],
  [s[2].slice(1), s[3].slice(1), 0],
  [
    c[18](
      `    <${c[3]}\n      id="floatingTextarea"\n      floating-label="${c[14]}"\n      placeholder="${c[15]}"\n    ></${c[3]}>`
    ),
    c[19](
      `    ${c[3]}#floatingTextarea(\n      floating-label="${c[14]}"\n      placeholder="${c[15]}"\n    )`
    ),
    2
  ],
  [
    c[18](
      `    <${c[3]}\n      id="floatingTextarea2"\n      placeholder="${c[15]}"\n      floating-label="${c[14]}"\n      style="height: 100px"\n    ></${c[3]}>`
    ),
    c[19](
      `    ${c[3]}#floatingTextarea2(\n      placeholder="${c[15]}"\n      floating-label="${c[14]}"\n      style="height: 100px"\n    )`
    ),
    2
  ],
  [c[18](sel6H), c[19](sel6P), 3],
  [
    `  <${c[5]} :xs="{ gutter: 2 }">\n    <${c[6]} md>\n      <${c[2]}>\n        <${c[1]}\n          id="floatingInputGrid"\n          type="email"\n          floating-label="${c[7]}"\n          placeholder="${c[9]}"\n          value="${c[11]}"\n        />\n      </${c[2]}>\n    </${c[6]}>\n    <${c[6]} md>\n      <${c[2]}>\n${sel7H}\n      </${c[2]}>\n    </${c[6]}>\n  </${c[5]}>`,
    `  ${c[5]}(:xs="{ gutter: 2 }")\n    ${c[6]}(md)\n      ${c[2]}\n        ${c[1]}#floatingInputGrid(\n          type="email"\n          floating-label="${c[7]}"\n          placeholder="${c[9]}"\n          value="${c[11]}"\n        )\n    ${c[6]}(md)\n      ${c[2]}\n${sel7P}`,
    4
  ]
].map(([h, p, i]) => [c[21](h, sc[i]), c[22](p, sc[i])])
</script>
