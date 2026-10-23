<template>
  <h2 id="basic-example">Basic example</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CButtonGroup role="group" :aria-label="c[13][0]">
      <CButton v-for="d in dirs" :key="d" color="primary">{{ d }}</CButton>
    </CButtonGroup>
  </TestDocCard>
  <h5 id="ensure-the-correct-role-and-provide-a-label">Ensure the correct `role` and provide a label</h5>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CButtonGroup>
      <CButton v-for="(lk, i) in links" :key="i" href="#" color="primary" :active="lk.active">
        {{ lk.label }}
      </CButton>
    </CButtonGroup>
  </TestDocCard>
  <h2 id="mixed-styles">Mixed styles</h2>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CButtonGroup role="group" :aria-label="c[13][1]">
      <CButton v-for="(d, i) in dirs" :key="d" :color="mixedColors[i]">{{ d }}</CButton>
    </CButtonGroup>
  </TestDocCard>
  <h2 id="outlined-styles">Outlined styles</h2>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CButtonGroup role="group" :aria-label="c[13][2]">
      <CButton v-for="d in dirs" :key="d" color="primary" variant="outline">{{ d }}</CButton>
    </CButtonGroup>
  </TestDocCard>
  <h2 id="checkbox-and-radio-button-groups">Checkbox and radio button groups</h2>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CButtonGroup role="group" :aria-label="c[13][3]">
      <CFormCheck
        v-for="n in 3"
        :key="n"
        :id="`btncheck${n}`"
        :button="{ color: 'primary', variant: 'outline' }"
        autocomplete="off"
        :label="`Checkbox ${n}`"
      />
    </CButtonGroup>
  </TestDocCard>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <CButtonGroup role="group" :aria-label="c[13][3]">
      <CFormCheck
        v-for="n in 3"
        :key="n"
        :id="`btnradio${n}`"
        type="radio"
        :button="{ color: 'primary', variant: 'outline' }"
        name="btnradio"
        autocomplete="off"
        :label="`Radio ${n}`"
        :checked="n === 1"
      />
    </CButtonGroup>
  </TestDocCard>
  <h2 id="button-toolbar">Button toolbar</h2>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <CButtonToolbar role="toolbar" :aria-label="c[13][4]">
      <CButtonGroup
        v-for="g in toolbarGroups"
        :key="g.label"
        class="me-2"
        role="group"
        :aria-label="g.label"
      >
        <CButton v-for="n in g.items" :key="n" :color="g.color">{{ n }}</CButton>
      </CButtonGroup>
    </CButtonToolbar>
  </TestDocCard>
  <TestDocCard :code="ex[7][0]" :pug-code="ex[7][1]">
    <CButtonToolbar
      v-for="tb in toolbarConfigs"
      :key="tb.cls"
      :class="tb.cls"
      :role="tb.role"
      :aria-label="c[13][4]"
    >
      <CButtonGroup class="me-2" role="group" :aria-label="toolbarGroups[0].label">
        <CButton v-for="n in 4" :key="n" color="secondary" variant="outline">{{ n }}</CButton>
      </CButtonGroup>
      <CInputGroup>
        <CInputGroupText>@</CInputGroupText>
        <CFormInput
          :placeholder="c[14]"
          :aria-label="c[14]"
          aria-describedby="btnGroupAddon"
        />
      </CInputGroup>
    </CButtonToolbar>
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="ex[8][0]" :pug-code="ex[8][1]">
    <template v-for="(sg, idx) in sizeGroups" :key="sg.label">
      <br v-if="idx > 0" />
      <CButtonGroup :size="sg.size" role="group" :aria-label="sg.label">
        <CButton v-for="d in dirs" :key="d" color="primary" variant="outline">{{ d }}</CButton>
      </CButtonGroup>
    </template>
  </TestDocCard>
  <h2 id="nesting">Nesting</h2>
  <TestDocCard :code="ex[9][0]" :pug-code="ex[9][1]">
    <CButtonGroup role="group" :aria-label="c[13][5]">
      <CButton v-for="n in 2" :key="n" color="primary">{{ n }}</CButton>
      <CDropdown variant="btn-group">
        <CDropdownToggle color="primary">{{ c[15] }}</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem v-for="item in ddItems" :key="item" href="#">{{ item }}</CDropdownItem>
          <CDropdownDivider />
          <CDropdownItem href="#">{{ c[16] }}</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
    </CButtonGroup>
  </TestDocCard>
  <h2 id="vertical-variation">Vertical variation</h2>
  <TestDocCard :code="ex[10][0]" :pug-code="ex[10][1]">
    <CButtonGroup vertical role="group" :aria-label="c[13][6]">
      <CButton v-for="n in 7" :key="n" color="primary">{{ c[17] }}</CButton>
    </CButtonGroup>
  </TestDocCard>
  <TestDocCard :code="ex[11][0]" :pug-code="ex[11][1]">
    <CButtonGroup vertical role="group" :aria-label="c[13][6]">
      <template v-for="(isDd, idx) in verticalMix" :key="idx">
        <CDropdown v-if="isDd" variant="btn-group">
          <CDropdownToggle color="primary">{{ c[15] }}</CDropdownToggle>
          <CDropdownMenu>
            <CDropdownItem v-for="item in ddItems" :key="item" href="#">{{ item }}</CDropdownItem>
            <CDropdownDivider />
            <CDropdownItem href="#">{{ c[16] }}</CDropdownItem>
          </CDropdownMenu>
        </CDropdown>
        <CButton v-else color="primary">{{ c[17] }}</CButton>
      </template>
    </CButtonGroup>
  </TestDocCard>
  <TestDocCard :code="ex[12][0]" :pug-code="ex[12][1]">
    <CButtonGroup vertical role="group" :aria-label="c[13][6]">
      <CFormCheck
        v-for="n in 3"
        :key="n"
        :id="`vbtnradio${n}`"
        type="radio"
        :button="{ color: 'danger', variant: 'outline' }"
        name="vbtnradio"
        autocomplete="off"
        :label="`Radio ${n}`"
        :checked="n === 1"
      />
    </CButtonGroup>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CButtonGroup from '@/coreui/components/CButtonGroup.vue'
import CButton from '@/coreui/components/CButton.vue'
import CFormCheck from '@/coreui/components/CFormCheck.vue'
import CButtonToolbar from '@/coreui/components/CButtonToolbar.vue'
import CInputGroup from '@/coreui/components/CInputGroup.vue'
import CInputGroupText from '@/coreui/components/CInputGroupText.vue'
import CFormInput from '@/coreui/components/CFormInput.vue'
import CDropdown from '@/coreui/components/CDropdown.vue'
import CDropdownToggle from '@/coreui/components/CDropdownToggle.vue'
import CDropdownMenu from '@/coreui/components/CDropdownMenu.vue'
import CDropdownItem from '@/coreui/components/CDropdownItem.vue'
import CDropdownDivider from '@/coreui/components/CDropdownDivider.vue'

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
  'template',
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
  (list) =>
    `<script setup>\nimport {${list.length > 3 ? `\n  ${list.join(',\n  ')},\n` : ` ${list.join(', ')} `}} from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [
  c[18]([c[1], c[2]]),
  c[18]([c[1], c[3]]),
  c[18]([c[4], c[1], c[2]]),
  c[18]([c[4], c[1], c[2], c[5], c[6], c[7]]),
  c[18]([c[1], c[2], c[8], c[9], c[10], c[11], c[12]])
]

const s = Array(26).fill('')

for (let i = 0; i < dirs.length; i++) {
  const d = dirs[i]
  s[0] += `\n    <${c[2]} color="primary">${d}</${c[2]}>`
  s[1] += `\n    ${c[2]}(color="primary") ${d}`

  s[2] += `\n    <${c[2]} color="${mixedColors[i]}">${d}</${c[2]}>`
  s[3] += `\n    ${c[2]}(color="${mixedColors[i]}") ${d}`

  s[4] += `\n    <${c[2]} color="primary" variant="outline">${d}</${c[2]}>`
  s[5] += `\n    ${c[2]}(color="primary" variant="outline") ${d}`
}

for (const { label, active } of links) {
  const act = active ? ' active' : ''
  s[6] += `\n    <${c[2]} href="#" color="primary"${act}>${label}</${c[2]}>`
  s[7] += `\n    ${c[2]}(href="#" color="primary"${act}) ${label}`
}

for (let n = 1; n <= 3; n++) {
  s[8] += `\n    <${c[3]}\n      id="btncheck${n}"\n      :button="{ color: 'primary', variant: 'outline' }"\n      autocomplete="off"\n      label="Checkbox ${n}"\n    />`
  s[9] += `\n    ${c[3]}#btncheck${n}(\n      :button="{ color: 'primary', variant: 'outline' }"\n      autocomplete="off"\n      label="Checkbox ${n}"\n    )`

  const chk = n === 1 ? '\n      checked' : ''
  s[10] += `\n    <${c[3]}\n      id="btnradio${n}"\n      type="radio"\n      :button="{ color: 'primary', variant: 'outline' }"\n      name="btnradio"\n      autocomplete="off"\n      label="Radio ${n}"${chk}\n    />`
  s[11] += `\n    ${c[3]}#btnradio${n}(\n      type="radio"\n      :button="{ color: 'primary', variant: 'outline' }"\n      name="btnradio"\n      autocomplete="off"\n      label="Radio ${n}"${chk}\n    )`

  s[12] += `\n    <${c[3]}\n      id="vbtnradio${n}"\n      type="radio"\n      :button="{ color: 'danger', variant: 'outline' }"\n      name="vbtnradio"\n      autocomplete="off"\n      label="Radio ${n}"${chk}\n    />`
  s[13] += `\n    ${c[3]}#vbtnradio${n}(\n      type="radio"\n      :button="{ color: 'danger', variant: 'outline' }"\n      name="vbtnradio"\n      autocomplete="off"\n      label="Radio ${n}"${chk}\n    )`
}

for (const { label, color, items } of toolbarGroups) {
  let bh = ''
  let bp = ''
  for (const n of items) {
    bh += `\n      <${c[2]} color="${color}">${n}</${c[2]}>`
    bp += `\n      ${c[2]}(color="${color}") ${n}`
  }
  s[14] += `\n    <${c[1]} class="me-2" role="group" aria-label="${label}">${bh}\n    </${c[1]}>`
  s[15] += `\n    ${c[1]}.me-2(role="group" aria-label="${label}")${bp}`
}

for (let n = 1; n <= 4; n++) {
  s[16] += `\n      <${c[2]} color="secondary" variant="outline">${n}</${c[2]}>`
  s[17] += `\n      ${c[2]}(color="secondary" variant="outline") ${n}`
}

for (let i = 0; i < sizeGroups.length; i++) {
  const { size, label } = sizeGroups[i]
  const szH = size ? ` size="${size}"` : ''
  const szP = size ? `size="${size}" ` : ''
  if (i > 0) {
    s[18] += '\n  <br />\n'
    s[19] += '\n  br\n'
  }
  s[18] += `  <${c[1]}${szH} role="group" aria-label="${label}">${s[4]}\n  </${c[1]}>`
  s[19] += `  ${c[1]}(${szP}role="group" aria-label="${label}")${s[5]}`
}

for (const item of ddItems) {
  s[20] += `\n        <${c[11]} href="#">${item}</${c[11]}>`
  s[21] += `\n        ${c[11]}(href="#") ${item}`
}

const ddHtml = `\n    <${c[8]} variant="btn-group">\n      <${c[9]} color="primary">${c[15]}</${c[9]}>\n      <${c[10]}>${s[20]}\n        <${c[12]} />\n        <${c[11]} href="#">${c[16]}</${c[11]}>\n      </${c[10]}>\n    </${c[8]}>`
const ddPug = `\n    ${c[8]}(variant="btn-group")\n      ${c[9]}(color="primary") ${c[15]}\n      ${c[10]}${s[21]}\n        ${c[12]}\n        ${c[11]}(href="#") ${c[16]}`

for (let n = 1; n <= 7; n++) {
  s[22] += `\n    <${c[2]} color="primary">${c[17]}</${c[2]}>`
  s[23] += `\n    ${c[2]}(color="primary") ${c[17]}`
}

for (const isDd of verticalMix) {
  s[24] += isDd ? ddHtml : `\n    <${c[2]} color="primary">${c[17]}</${c[2]}>`
  s[25] += isDd ? ddPug : `\n    ${c[2]}(color="primary") ${c[17]}`
}

const tbInnerHtml = `\n    <${c[1]} class="me-2" role="group" aria-label="${toolbarGroups[0].label}">${s[16]}\n    </${c[1]}>\n    <${c[5]}>\n      <${c[6]}>@</${c[6]}>\n      <${c[7]}\n        placeholder="${c[14]}"\n        aria-label="${c[14]}"\n        aria-describedby="btnGroupAddon"\n      />\n    </${c[5]}>`
const tbInnerPug = `\n    ${c[1]}.me-2(role="group" aria-label="${toolbarGroups[0].label}")${s[17]}\n    ${c[5]}\n      ${c[6]} @\n      ${c[7]}(placeholder="${c[14]}" aria-label="${c[14]}" aria-describedby="btnGroupAddon")`

const ex = [
  [`  <${c[1]} role="group" aria-label="${c[13][0]}">${s[0]}\n  </${c[1]}>`, `  ${c[1]}(role="group" aria-label="${c[13][0]}")${s[1]}`, 0],
  [`  <${c[1]}>${s[6]}\n  </${c[1]}>`, `  ${c[1]}${s[7]}`, 0],
  [`  <${c[1]} role="group" aria-label="${c[13][1]}">${s[2]}\n  </${c[1]}>`, `  ${c[1]}(role="group" aria-label="${c[13][1]}")${s[3]}`, 0],
  [`  <${c[1]} role="group" aria-label="${c[13][2]}">${s[4]}\n  </${c[1]}>`, `  ${c[1]}(role="group" aria-label="${c[13][2]}")${s[5]}`, 0],
  [`  <${c[1]} role="group" aria-label="${c[13][3]}">${s[8]}\n  </${c[1]}>`, `  ${c[1]}(role="group" aria-label="${c[13][3]}")${s[9]}`, 1],
  [`  <${c[1]} role="group" aria-label="${c[13][3]}">${s[10]}\n  </${c[1]}>`, `  ${c[1]}(role="group" aria-label="${c[13][3]}")${s[11]}`, 1],
  [`  <${c[4]} role="toolbar" aria-label="${c[13][4]}">${s[14]}\n  </${c[4]}>`, `  ${c[4]}(role="toolbar" aria-label="${c[13][4]}")${s[15]}`, 2],
  [
    `  <${c[4]} class="mb-3" role="toolbar" aria-label="${c[13][4]}">${tbInnerHtml}\n  </${c[4]}>\n  <${c[4]}\n    class="justify-content-between"\n    role="group"\n    aria-label="${c[13][4]}"\n  >${tbInnerHtml}\n  </${c[4]}>`,
    `  ${c[4]}.mb-3(role="toolbar" aria-label="${c[13][4]}")${tbInnerPug}\n  ${c[4]}.justify-content-between(role="group" aria-label="${c[13][4]}")${tbInnerPug}`,
    3
  ],
  [s[18], s[19], 0],
  [
    `  <${c[1]} role="group" aria-label="${c[13][5]}">\n    <${c[2]} color="primary">1</${c[2]}>\n    <${c[2]} color="primary">2</${c[2]}>${ddHtml}\n  </${c[1]}>`,
    `  ${c[1]}(role="group" aria-label="${c[13][5]}")\n    ${c[2]}(color="primary") 1\n    ${c[2]}(color="primary") 2${ddPug}`,
    4
  ],
  [`  <${c[1]} vertical role="group" aria-label="${c[13][6]}">${s[22]}\n  </${c[1]}>`, `  ${c[1]}(vertical role="group" aria-label="${c[13][6]}")${s[23]}`, 0],
  [`  <${c[1]} vertical role="group" aria-label="${c[13][6]}">${s[24]}\n  </${c[1]}>`, `  ${c[1]}(vertical role="group" aria-label="${c[13][6]}")${s[25]}`, 4],
  [`  <${c[1]} vertical role="group" aria-label="${c[13][6]}">${s[12]}\n  </${c[1]}>`, `  ${c[1]}(vertical role="group" aria-label="${c[13][6]}")${s[13]}`, 1]
].map(([h, p, i]) => [c[19](h, sc[i]), c[20](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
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
  }
]
</script>
