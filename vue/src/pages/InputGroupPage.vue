<template>
  <h2 id="basic-example">Basic example</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CInputGroup class="mb-3">
      <CInputGroupText :id="c[14]">{{ c[17] }}</CInputGroupText>
      <CFormInput :placeholder="c[18]" :aria-label="c[18]" :aria-describedby="c[14]" />
    </CInputGroup>
    <CInputGroup class="mb-3">
      <CFormInput :placeholder="c[19]" :aria-label="c[19]" :aria-describedby="c[15]" />
      <CInputGroupText :id="c[15]">{{ c[20] }}</CInputGroupText>
    </CInputGroup>
    <CFormLabel :for="c[21]">{{ c[22] }}</CFormLabel>
    <CInputGroup class="mb-3">
      <CInputGroupText :id="c[16]">{{ c[23] }}</CInputGroupText>
      <CFormInput :id="c[21]" :aria-describedby="c[16]" />
    </CInputGroup>
    <CInputGroup class="mb-3">
      <CInputGroupText>{{ c[24] }}</CInputGroupText>
      <CFormInput :aria-label="c[25]" />
      <CInputGroupText>{{ c[26] }}</CInputGroupText>
    </CInputGroup>
    <CInputGroup class="mb-3">
      <CFormInput :placeholder="c[18]" :aria-label="c[18]" />
      <CInputGroupText>{{ c[17] }}</CInputGroupText>
      <CFormInput :placeholder="c[27]" :aria-label="c[27]" />
    </CInputGroup>
    <CInputGroup>
      <CInputGroupText>{{ c[28] }}</CInputGroupText>
      <CFormTextarea :aria-label="c[28]"></CFormTextarea>
    </CInputGroup>
  </TestDocCard>
  <h2 id="wrapping">Wrapping</h2>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CInputGroup class="flex-nowrap">
      <CInputGroupText :id="c[29]">{{ c[17] }}</CInputGroupText>
      <CFormInput :placeholder="c[18]" :aria-label="c[18]" :aria-describedby="c[29]" />
    </CInputGroup>
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CInputGroup
      v-for="(item, idx) in sizingItems"
      :key="item.id"
      :size="item.size"
      :class="idx < 2 ? 'mb-3' : undefined"
    >
      <CInputGroupText :id="item.id">{{ item.label }}</CInputGroupText>
      <CFormInput :aria-label="c[30]" :aria-describedby="item.id" />
    </CInputGroup>
  </TestDocCard>
  <h2 id="checkboxes-and-radios">Checkboxes and radios</h2>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CInputGroup
      v-for="(item, idx) in checkItems"
      :key="item.type"
      :class="idx === 0 ? 'mb-3' : undefined"
    >
      <CInputGroupText>
        <CFormCheck :type="item.type" value="" :aria-label="item.checkAria" />
      </CInputGroupText>
      <CFormInput :aria-label="item.inputAria" />
    </CInputGroup>
  </TestDocCard>
  <h2 id="multiple-inputs">Multiple inputs</h2>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CInputGroup>
      <CInputGroupText>{{ c[31] }}</CInputGroupText>
      <CFormInput v-for="label in [c[32], c[33]]" :key="label" :aria-label="label" />
    </CInputGroup>
  </TestDocCard>
  <h2 id="multiple-addons">Multiple addons</h2>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <CInputGroup v-for="idx in [0, 1]" :key="idx" :class="idx === 0 ? 'mb-3' : undefined">
      <CFormInput v-if="idx === 1" :aria-label="c[34]" />
      <CInputGroupText>{{ c[24] }}</CInputGroupText>
      <CInputGroupText>{{ c[35] }}</CInputGroupText>
      <CFormInput v-if="idx === 0" :aria-label="c[34]" />
    </CInputGroup>
  </TestDocCard>
  <h2 id="button-addons">Button addons</h2>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <CInputGroup class="mb-3">
      <CButton :id="c[36]" type="button" color="secondary" variant="outline">{{ c[38] }}</CButton>
      <CFormInput placeholder="" :aria-label="c[39]" :aria-describedby="c[36]" />
    </CInputGroup>
    <CInputGroup class="mb-3">
      <CFormInput :placeholder="c[19]" :aria-label="c[19]" :aria-describedby="c[37]" />
      <CButton :id="c[37]" type="button" color="secondary" variant="outline">{{ c[38] }}</CButton>
    </CInputGroup>
    <CInputGroup class="mb-3">
      <CButton v-for="n in 2" :key="n" type="button" color="secondary" variant="outline">{{
        c[38]
      }}</CButton>
      <CFormInput placeholder="" :aria-label="c[40]" />
    </CInputGroup>
    <CInputGroup>
      <CFormInput :placeholder="c[19]" :aria-label="c[41]" />
      <CButton v-for="n in 2" :key="n" type="button" color="secondary" variant="outline">{{
        c[38]
      }}</CButton>
    </CInputGroup>
  </TestDocCard>
  <h2 id="buttons-with-dropdowns">Buttons with dropdowns</h2>
  <TestDocCard :code="ex[7][0]" :pug-code="ex[7][1]">
    <CInputGroup v-for="idx in [0, 1, 2]" :key="idx" :class="idx < 2 ? 'mb-3' : undefined">
      <CDropdown v-if="idx !== 1" variant="input-group">
        <CDropdownToggle color="secondary" variant="outline">{{ c[42] }}</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem v-for="t in dropdownItems" :key="t" href="#">{{ t }}</CDropdownItem>
          <CDropdownDivider />
          <CDropdownItem href="#">{{ c[46] }}</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
      <CFormInput :aria-label="idx === 2 ? c[48] : c[47]" />
      <CDropdown v-if="idx !== 0" alignment="end" variant="input-group">
        <CDropdownToggle color="secondary" variant="outline">{{ c[42] }}</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem v-for="t in dropdownItems" :key="t" href="#">{{ t }}</CDropdownItem>
          <CDropdownDivider />
          <CDropdownItem href="#">{{ c[46] }}</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
    </CInputGroup>
  </TestDocCard>
  <h2 id="segmented-buttons">Segmented buttons</h2>
  <TestDocCard :code="ex[8][0]" :pug-code="ex[8][1]">
    <CInputGroup v-for="idx in [0, 1]" :key="idx" :class="idx === 0 ? 'mb-3' : undefined">
      <CFormInput v-if="idx === 1" :aria-label="c[49]" />
      <CDropdown :alignment="idx === 1 ? 'end' : undefined" variant="input-group">
        <CButton type="button" color="secondary" variant="outline">{{ c[43] }}</CButton>
        <CDropdownToggle color="secondary" variant="outline" split />
        <CDropdownMenu>
          <CDropdownItem v-for="t in dropdownItems" :key="t" href="#">{{ t }}</CDropdownItem>
          <CDropdownDivider />
          <CDropdownItem href="#">{{ c[46] }}</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
      <CFormInput v-if="idx === 0" :aria-label="c[49]" />
    </CInputGroup>
  </TestDocCard>
  <h2 id="custom-forms">Custom forms</h2>
  <h3 id="custom-select">Custom select</h3>
  <TestDocCard :code="ex[9][0]" :pug-code="ex[9][1]">
    <CInputGroup v-for="idx in [0, 1, 2, 3]" :key="idx" :class="idx < 3 ? 'mb-3' : undefined">
      <CInputGroupText v-if="idx === 0" as="label" :for="selectIds[idx]">{{
        c[50]
      }}</CInputGroupText>
      <CButton v-if="idx === 2" type="button" color="secondary" variant="outline">{{
        c[38]
      }}</CButton>
      <CFormSelect :id="selectIds[idx]" :aria-label="idx >= 2 ? c[55] : undefined">
        <option>{{ c[51] }}</option>
        <option v-for="(opt, oIdx) in selectOpts" :key="oIdx" :value="String(oIdx + 1)">
          {{ opt }}
        </option>
      </CFormSelect>
      <CInputGroupText v-if="idx === 1" as="label" :for="selectIds[idx]">{{
        c[50]
      }}</CInputGroupText>
      <CButton v-if="idx === 3" type="button" color="secondary" variant="outline">{{
        c[38]
      }}</CButton>
    </CInputGroup>
  </TestDocCard>
  <h3 id="custom-file-input">Custom file input</h3>
  <TestDocCard :code="ex[10][0]" :pug-code="ex[10][1]">
    <CInputGroup v-for="idx in [0, 1, 2, 3]" :key="idx" :class="idx < 3 ? 'mb-3' : undefined">
      <CInputGroupText v-if="idx === 0" as="label" :for="fileIds[idx]">{{ c[56] }}</CInputGroupText>
      <CButton
        v-if="idx === 2"
        :id="fileAddonIds[2]"
        type="button"
        color="secondary"
        variant="outline"
        >{{ c[38] }}</CButton
      >
      <CFormInput
        :id="fileIds[idx]"
        type="file"
        :aria-describedby="fileAddonIds[idx]"
        :aria-label="idx >= 2 ? c[56] : undefined"
      />
      <CInputGroupText v-if="idx === 1" as="label" :for="fileIds[idx]">{{ c[56] }}</CInputGroupText>
      <CButton
        v-if="idx === 3"
        :id="fileAddonIds[3]"
        type="button"
        color="secondary"
        variant="outline"
        >{{ c[38] }}</CButton
      >
    </CInputGroup>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CInputGroup from '@/coreui/components/CInputGroup.vue'
import CInputGroupText from '@/coreui/components/CInputGroupText.vue'
import CFormInput from '@/coreui/components/CFormInput.vue'
import CFormLabel from '@/coreui/components/CFormLabel.vue'
import CFormTextarea from '@/coreui/components/CFormTextarea.vue'
import CFormCheck from '@/coreui/components/CFormCheck.vue'
import CButton from '@/coreui/components/CButton.vue'
import CDropdown from '@/coreui/components/CDropdown.vue'
import CDropdownToggle from '@/coreui/components/CDropdownToggle.vue'
import CDropdownMenu from '@/coreui/components/CDropdownMenu.vue'
import CDropdownItem from '@/coreui/components/CDropdownItem.vue'
import CDropdownDivider from '@/coreui/components/CDropdownDivider.vue'
import CFormSelect from '@/coreui/components/CFormSelect.vue'

const c = [
  'template',
  'CInputGroup',
  'CInputGroupText',
  'CFormInput',
  'CFormLabel',
  'CFormTextarea',
  'CFormCheck',
  'CButton',
  'CDropdown',
  'CDropdownToggle',
  'CDropdownMenu',
  'CDropdownItem',
  'CDropdownDivider',
  'CFormSelect',
  'basic-addon1',
  'basic-addon2',
  'basic-addon3',
  '@',
  'Username',
  "Recipient's username",
  '@example.com',
  'basic-url',
  'Your vanity URL',
  'https://example.com/users/',
  '$',
  'Amount (to the nearest dollar)',
  '.00',
  'Server',
  'With textarea',
  'addon-wrapping',
  'Sizing example input',
  'First and last name',
  'First name',
  'Last name',
  'Dollar amount (with dot and two decimal places)',
  '0.00',
  'button-addon1',
  'button-addon2',
  'Button',
  'Example text with button addon',
  'Example text with two button addons',
  "Recipient's username with two button addons",
  'Dropdown',
  'Action',
  'Another action',
  'Something else here',
  'Separated link',
  'Text input with dropdown button',
  'Text input with 2 dropdown buttons',
  'Text input with segmented dropdown button',
  'Options',
  'Choose...',
  'One',
  'Two',
  'Three',
  'Example select with button addon',
  'Upload',
  (list, multiline = false) =>
    `<script setup>\nimport {${multiline ? `\n  ${list.join(',\n  ')},\n` : ` ${list.join(', ')} `}} from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sizingItems = [
  { size: 'sm', id: 'inputGroup-sizing-sm', label: 'Small' },
  { id: 'inputGroup-sizing-default', label: 'Default' },
  { size: 'lg', id: 'inputGroup-sizing-lg', label: 'Large' }
]

const checkItems = [
  {
    type: 'checkbox',
    checkAria: 'Checkbox for following text input',
    inputAria: 'Text input with checkbox'
  },
  {
    type: 'radio',
    checkAria: 'Radio button for following text input',
    inputAria: 'Text input with radio button'
  }
]

const dropdownItems = [c[43], c[44], c[45]]
const selectOpts = [c[52], c[53], c[54]]
const selectIds = [1, 2, 3, 4].map((n) => `inputGroupSelect0${n}`)
const fileIds = [1, 2, 3, 4].map((n) => `inputGroupFile0${n}`)
const fileAddonIds = [undefined, undefined, 'inputGroupFileAddon03', 'inputGroupFileAddon04']

const sc = [
  c[57]([c[1], c[2], c[3], c[4], c[5]]),
  c[57]([c[1], c[2], c[3]]),
  c[57]([c[1], c[2], c[6], c[3]]),
  c[57]([c[1], c[7], c[3]]),
  c[57]([c[1], c[8], c[9], c[10], c[11], c[12], c[3]], true),
  c[57]([c[1], c[8], c[7], c[9], c[10], c[11], c[12], c[3]], true),
  c[57]([c[1], c[2], c[13], c[7]]),
  c[57]([c[1], c[2], c[3], c[7]])
]

const s = Array(14).fill('')

for (let i = 0; i < sizingItems.length; i++) {
  const { size, id, label } = sizingItems[i]
  const sH = size ? ` size="${size}"` : ''
  const clsH = i < 2 ? ' class="mb-3"' : ''
  const clsP = i < 2 ? '.mb-3' : ''
  const sP = size ? `(size="${size}")` : ''
  s[0] += `\n  <${c[1]}${sH}${clsH}>\n    <${c[2]} id="${id}">${label}</${c[2]}>\n    <${c[3]} aria-label="${c[30]}" aria-describedby="${id}" />\n  </${c[1]}>`
  s[1] += `\n  ${c[1]}${clsP}${sP}\n    ${c[2]}#${id} ${label}\n    ${c[3]}(aria-label="${c[30]}" aria-describedby="${id}")`
}

for (let i = 0; i < checkItems.length; i++) {
  const { type, checkAria, inputAria } = checkItems[i]
  const clsH = i === 0 ? ' class="mb-3"' : ''
  const clsP = i === 0 ? '.mb-3' : ''
  s[2] += `\n  <${c[1]}${clsH}>\n    <${c[2]}>\n      <${c[6]} type="${type}" value="" aria-label="${checkAria}" />\n    </${c[2]}>\n    <${c[3]} aria-label="${inputAria}" />\n  </${c[1]}>`
  s[3] += `\n  ${c[1]}${clsP}\n    ${c[2]}\n      ${c[6]}(type="${type}" value="" aria-label="${checkAria}")\n    ${c[3]}(aria-label="${inputAria}")`
}

for (const i of [0, 1]) {
  const clsH = i === 0 ? ' class="mb-3"' : ''
  const clsP = i === 0 ? '.mb-3' : ''
  const inpH = `\n    <${c[3]} aria-label="${c[34]}" />`
  const inpP = `\n    ${c[3]}(aria-label="${c[34]}")`
  const addH = `\n    <${c[2]}>${c[24]}</${c[2]}>\n    <${c[2]}>${c[35]}</${c[2]}>`
  const addP = `\n    ${c[2]} ${c[24]}\n    ${c[2]} ${c[35]}`
  s[4] += `\n  <${c[1]}${clsH}>${i === 0 ? addH + inpH : inpH + addH}\n  </${c[1]}>`
  s[5] += `\n  ${c[1]}${clsP}${i === 0 ? addP + inpP : inpP + addP}`
}

const ddMenuH = `\n      <${c[10]}>${dropdownItems.map((t) => `\n        <${c[11]} href="#">${t}</${c[11]}>`).join('')}\n        <${c[12]} />\n        <${c[11]} href="#">${c[46]}</${c[11]}>\n      </${c[10]}>`
const ddMenuP = `\n      ${c[10]}${dropdownItems.map((t) => `\n        ${c[11]}(href="#") ${t}`).join('')}\n        ${c[12]}\n        ${c[11]}(href="#") ${c[46]}`

const ddBlock = (end, seg) => {
  const alignH = end ? ' alignment="end"' : ''
  const alignP = end ? 'alignment="end" ' : ''
  const toggleH = seg
    ? `\n      <${c[7]} type="button" color="secondary" variant="outline">${c[43]}</${c[7]}>\n      <${c[9]} color="secondary" variant="outline" split />`
    : `\n      <${c[9]} color="secondary" variant="outline">${c[42]}</${c[9]}>`
  const toggleP = seg
    ? `\n      ${c[7]}(type="button" color="secondary" variant="outline") ${c[43]}\n      ${c[9]}(color="secondary" variant="outline" split)`
    : `\n      ${c[9]}(color="secondary" variant="outline") ${c[42]}`
  return [
    `\n    <${c[8]}${alignH} variant="input-group">${toggleH}${ddMenuH}\n    </${c[8]}>`,
    `\n    ${c[8]}(${alignP}variant="input-group")${toggleP}${ddMenuP}`
  ]
}

for (const i of [0, 1, 2]) {
  const clsH = i < 2 ? ' class="mb-3"' : ''
  const clsP = i < 2 ? '.mb-3' : ''
  const aria = i === 2 ? c[48] : c[47]
  const inpH = `\n    <${c[3]} aria-label="${aria}" />`
  const inpP = `\n    ${c[3]}(aria-label="${aria}")`
  const [dStartH, dStartP] = ddBlock(false, false)
  const [dEndH, dEndP] = ddBlock(true, false)
  const innerH = i === 0 ? dStartH + inpH : i === 1 ? inpH + dEndH : dStartH + inpH + dEndH
  const innerP = i === 0 ? dStartP + inpP : i === 1 ? inpP + dEndP : dStartP + inpP + dEndP
  s[6] += `\n  <${c[1]}${clsH}>${innerH}\n  </${c[1]}>`
  s[7] += `\n  ${c[1]}${clsP}${innerP}`
}

for (const i of [0, 1]) {
  const clsH = i === 0 ? ' class="mb-3"' : ''
  const clsP = i === 0 ? '.mb-3' : ''
  const inpH = `\n    <${c[3]} aria-label="${c[49]}" />`
  const inpP = `\n    ${c[3]}(aria-label="${c[49]}")`
  const [dH, dP] = ddBlock(i === 1, true)
  s[8] += `\n  <${c[1]}${clsH}>${i === 0 ? dH + inpH : inpH + dH}\n  </${c[1]}>`
  s[9] += `\n  ${c[1]}${clsP}${i === 0 ? dP + inpP : inpP + dP}`
}

const optH = `\n      <option>${c[51]}</option>${selectOpts.map((o, idx) => `\n      <option value="${idx + 1}">${o}</option>`).join('')}`
const optP = `\n      option ${c[51]}${selectOpts.map((o, idx) => `\n      option(value="${idx + 1}") ${o}`).join('')}`
const btnH = `\n    <${c[7]} type="button" color="secondary" variant="outline">${c[38]}</${c[7]}>`
const btnP = `\n    ${c[7]}(type="button" color="secondary" variant="outline") ${c[38]}`

for (const i of [0, 1, 2, 3]) {
  const clsH = i < 3 ? ' class="mb-3"' : ''
  const clsP = i < 3 ? '.mb-3' : ''
  const id = selectIds[i]
  const selH = `\n    <${c[13]} id="${id}"${i >= 2 ? ` aria-label="${c[55]}"` : ''}>${optH}\n    </${c[13]}>`
  const selP = `\n    ${c[13]}#${id}${i >= 2 ? `(aria-label="${c[55]}")` : ''}${optP}`
  const lblH = `\n    <${c[2]} as="label" for="${id}">${c[50]}</${c[2]}>`
  const lblP = `\n    ${c[2]}(as="label" for="${id}") ${c[50]}`
  const addonH = i < 2 ? lblH : btnH
  const addonP = i < 2 ? lblP : btnP
  s[10] += `\n  <${c[1]}${clsH}>${i % 2 === 0 ? addonH + selH : selH + addonH}\n  </${c[1]}>`
  s[11] += `\n  ${c[1]}${clsP}${i % 2 === 0 ? addonP + selP : selP + addonP}`
}

for (const i of [0, 1, 2, 3]) {
  const clsH = i < 3 ? ' class="mb-3"' : ''
  const clsP = i < 3 ? '.mb-3' : ''
  const id = fileIds[i]
  const addonId = fileAddonIds[i]
  if (i < 2) {
    const lblH = `\n    <${c[2]} as="label" for="${id}">${c[56]}</${c[2]}>`
    const lblP = `\n    ${c[2]}(as="label" for="${id}") ${c[56]}`
    const fH = `\n    <${c[3]} id="${id}" type="file" />`
    const fP = `\n    ${c[3]}#${id}(type="file")`
    s[12] += `\n  <${c[1]}${clsH}>${i === 0 ? lblH + fH : fH + lblH}\n  </${c[1]}>`
    s[13] += `\n  ${c[1]}${clsP}${i === 0 ? lblP + fP : fP + lblP}`
  } else {
    const bH = `\n    <${c[7]} id="${addonId}" type="button" color="secondary" variant="outline"\n      >${c[38]}</${c[7]}\n    >`
    const bP = `\n    ${c[7]}#${addonId}(type="button" color="secondary" variant="outline") ${c[38]}`
    const fH = `\n    <${c[3]}\n      id="${id}"\n      type="file"\n      aria-describedby="${addonId}"\n      aria-label="${c[56]}"\n    />`
    const fP = `\n    ${c[3]}#${id}(\n      type="file"\n      aria-describedby="${addonId}"\n      aria-label="${c[56]}"\n    )`
    s[12] += `\n  <${c[1]}${clsH}>${i === 2 ? bH + fH : fH + bH}\n  </${c[1]}>`
    s[13] += `\n  ${c[1]}${clsP}${i === 2 ? bP + fP : fP + bP}`
  }
}

const ex = [
  [
    `  <${c[1]} class="mb-3">
    <${c[2]} id="${c[14]}">${c[17]}</${c[2]}>
    <${c[3]} placeholder="${c[18]}" aria-label="${c[18]}" aria-describedby="${c[14]}" />
  </${c[1]}>
  <${c[1]} class="mb-3">
    <${c[3]}
      placeholder="${c[19]}"
      aria-label="${c[19]}"
      aria-describedby="${c[15]}"
    />
    <${c[2]} id="${c[15]}">${c[20]}</${c[2]}>
  </${c[1]}>
  <${c[4]} for="${c[21]}">${c[22]}</${c[4]}>
  <${c[1]} class="mb-3">
    <${c[2]} id="${c[16]}">${c[23]}</${c[2]}>
    <${c[3]} id="${c[21]}" aria-describedby="${c[16]}" />
  </${c[1]}>
  <${c[1]} class="mb-3">
    <${c[2]}>${c[24]}</${c[2]}>
    <${c[3]} aria-label="${c[25]}" />
    <${c[2]}>${c[26]}</${c[2]}>
  </${c[1]}>
  <${c[1]} class="mb-3">
    <${c[3]} placeholder="${c[18]}" aria-label="${c[18]}" />
    <${c[2]}>${c[17]}</${c[2]}>
    <${c[3]} placeholder="${c[27]}" aria-label="${c[27]}" />
  </${c[1]}>
  <${c[1]}>
    <${c[2]}>${c[28]}</${c[2]}>
    <${c[5]} aria-label="${c[28]}"></${c[5]}>
  </${c[1]}>`,
    `  ${c[1]}.mb-3
    ${c[2]}#${c[14]} ${c[17]}
    ${c[3]}(placeholder="${c[18]}" aria-label="${c[18]}" aria-describedby="${c[14]}")
  ${c[1]}.mb-3
    ${c[3]}(
      placeholder="${c[19]}"
      aria-label="${c[19]}"
      aria-describedby="${c[15]}"
    )
    ${c[2]}#${c[15]} ${c[20]}
  ${c[4]}(for="${c[21]}") ${c[22]}
  ${c[1]}.mb-3
    ${c[2]}#${c[16]} ${c[23]}
    ${c[3]}#${c[21]}(aria-describedby="${c[16]}")
  ${c[1]}.mb-3
    ${c[2]} ${c[24]}
    ${c[3]}(aria-label="${c[25]}")
    ${c[2]} ${c[26]}
  ${c[1]}.mb-3
    ${c[3]}(placeholder="${c[18]}" aria-label="${c[18]}")
    ${c[2]} ${c[17]}
    ${c[3]}(placeholder="${c[27]}" aria-label="${c[27]}")
  ${c[1]}
    ${c[2]} ${c[28]}
    ${c[5]}(aria-label="${c[28]}")`,
    0
  ],
  [
    `  <${c[1]} class="flex-nowrap">
    <${c[2]} id="${c[29]}">${c[17]}</${c[2]}>
    <${c[3]} placeholder="${c[18]}" aria-label="${c[18]}" aria-describedby="${c[29]}" />
  </${c[1]}>`,
    `  ${c[1]}.flex-nowrap
    ${c[2]}#${c[29]} ${c[17]}
    ${c[3]}(placeholder="${c[18]}" aria-label="${c[18]}" aria-describedby="${c[29]}")`,
    1
  ],
  [s[0].slice(1), s[1].slice(1), 1],
  [s[2].slice(1), s[3].slice(1), 2],
  [
    `  <${c[1]}>
    <${c[2]}>${c[31]}</${c[2]}>
    <${c[3]} aria-label="${c[32]}" />
    <${c[3]} aria-label="${c[33]}" />
  </${c[1]}>`,
    `  ${c[1]}
    ${c[2]} ${c[31]}
    ${c[3]}(aria-label="${c[32]}")
    ${c[3]}(aria-label="${c[33]}")`,
    1
  ],
  [s[4].slice(1), s[5].slice(1), 1],
  [
    `  <${c[1]} class="mb-3">
    <${c[7]} id="${c[36]}" type="button" color="secondary" variant="outline">${c[38]}</${c[7]}>
    <${c[3]}
      placeholder=""
      aria-label="${c[39]}"
      aria-describedby="${c[36]}"
    />
  </${c[1]}>
  <${c[1]} class="mb-3">
    <${c[3]}
      placeholder="${c[19]}"
      aria-label="${c[19]}"
      aria-describedby="${c[37]}"
    />
    <${c[7]} id="${c[37]}" type="button" color="secondary" variant="outline">${c[38]}</${c[7]}>
  </${c[1]}>
  <${c[1]} class="mb-3">${btnH}${btnH}
    <${c[3]} placeholder="" aria-label="${c[40]}" />
  </${c[1]}>
  <${c[1]}>
    <${c[3]}
      placeholder="${c[19]}"
      aria-label="${c[41]}"
    />${btnH}${btnH}
  </${c[1]}>`,
    `  ${c[1]}.mb-3
    ${c[7]}#${c[36]}(type="button" color="secondary" variant="outline") ${c[38]}
    ${c[3]}(
      placeholder=""
      aria-label="${c[39]}"
      aria-describedby="${c[36]}"
    )
  ${c[1]}.mb-3
    ${c[3]}(
      placeholder="${c[19]}"
      aria-label="${c[19]}"
      aria-describedby="${c[37]}"
    )
    ${c[7]}#${c[37]}(type="button" color="secondary" variant="outline") ${c[38]}
  ${c[1]}.mb-3${btnP}${btnP}
    ${c[3]}(placeholder="" aria-label="${c[40]}")
  ${c[1]}
    ${c[3]}(
      placeholder="${c[19]}"
      aria-label="${c[41]}"
    )${btnP}${btnP}`,
    3
  ],
  [s[6].slice(1), s[7].slice(1), 4],
  [s[8].slice(1), s[9].slice(1), 5],
  [s[10].slice(1), s[11].slice(1), 6],
  [s[12].slice(1), s[13].slice(1), 7]
].map(([h, p, i]) => [c[58](h, sc[i]), c[59](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    props: [{ name: 'size', type: "'sm' | 'lg'", desc: '輸入群組尺寸，套用 input-group-{size} class。' }]
  },
  {
    name: c[2],
    props: [{ name: 'as', type: 'string', default: "'span'", desc: '渲染的 HTML 標籤。' }]
  }
]
</script>
