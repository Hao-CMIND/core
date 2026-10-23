<template>
  <h2 id="examples">Examples</h2>
  <h3 id="single-button">Single button</h3>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CDropdown>
      <CDropdownToggle color="primary">{{ c[17] }}</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem v-for="t in items" :key="t" href="#">{{ t }}</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </TestDocCard>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CDropdown color="secondary" toggler-text="Dropdown button">
      <CDropdownToggle as="a" color="primary">{{ c[17] }}</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem v-for="t in items" :key="t" href="#">{{ t }}</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </TestDocCard>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CDropdown
      v-for="item in colors"
      :key="item"
      :color="item"
      :toggler-text="item"
      variant="btn-group"
    >
      <CDropdownToggle :color="item">{{ item }}</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem v-for="t in items" :key="t" href="#">{{ t }}</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </TestDocCard>
  <h3 id="split-button">Split button</h3>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CDropdown
      v-for="item in colors"
      :key="item"
      :color="item"
      :toggler-text="item"
      variant="btn-group"
    >
      <CButton :color="item">{{ item }}</CButton>
      <CDropdownToggle :color="item" split>{{ item }}</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem v-for="t in items" :key="t" href="#">{{ t }}</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard
    v-for="(sz, i) in sizes"
    :key="sz.size"
    :code="ex[4 + i][0]"
    :pug-code="ex[4 + i][1]"
  >
    <CDropdown v-for="split in [false, true]" :key="String(split)" variant="btn-group">
      <CButton v-if="split" color="secondary" :size="sz.size">{{ sz.label }} split button</CButton>
      <CDropdownToggle color="secondary" :size="sz.size" :split="split"
        >{{ sz.label }} button</CDropdownToggle
      >
      <CDropdownMenu>
        <CDropdownItem v-for="t in items" :key="t" href="#">{{ t }}</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">{{ c[18] }}</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </TestDocCard>
  <h2 id="dark-dropdowns">Dark dropdowns</h2>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <CDropdown color="secondary" dark>
      <CDropdownToggle color="primary">{{ c[17] }}</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem v-for="t in items" :key="t" href="#">{{ t }}</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">{{ c[18] }}</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </TestDocCard>
  <TestDocCard :code="ex[7][0]" :pug-code="ex[7][1]">
    <CNavbar expand="lg" color-scheme="dark" class="bg-dark">
      <CContainer fluid>
        <CNavbarBrand href="#">Navbar</CNavbarBrand>
        <CNavbarNav>
          <CDropdown dark variant="nav-item">
            <CDropdownToggle color="dark" :nav-link="false">{{ c[17] }}</CDropdownToggle>
            <CDropdownMenu>
              <CDropdownItem v-for="t in items" :key="t" href="#">{{ t }}</CDropdownItem>
              <CDropdownDivider />
              <CDropdownItem href="#">{{ c[18] }}</CDropdownItem>
            </CDropdownMenu>
          </CDropdown>
        </CNavbarNav>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <h2 id="directions">Directions</h2>
  <template v-for="(d, i) in directions" :key="d.id">
    <h3 :id="d.id">{{ d.title }}</h3>
    <TestDocCard :code="ex[8 + i][0]" :pug-code="ex[8 + i][1]">
      <CDropdown color="secondary" :direction="d.dir">
        <CDropdownToggle color="secondary">{{ d.label }}</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem v-for="t in items" :key="t" href="#">{{ t }}</CDropdownItem>
          <CDropdownDivider />
          <CDropdownItem href="#">{{ c[18] }}</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
      <CDropdown v-if="d.splitBtn" color="secondary" :direction="d.dir">
        <CButton color="secondary">{{ d.splitBtn }}</CButton>
        <CDropdownToggle color="secondary" split :split-label="d.splitLabel" />
        <CDropdownMenu>
          <CDropdownItem v-for="t in items" :key="t" href="#">{{ t }}</CDropdownItem>
          <CDropdownDivider />
          <CDropdownItem href="#">{{ c[18] }}</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
      <CButtonGroup v-if="d.splitStart">
        <CDropdown color="secondary" :direction="d.dir">
          <CDropdownToggle color="secondary" split :split-label="d.splitLabel" />
          <CDropdownMenu>
            <CDropdownItem v-for="t in items" :key="t" href="#">{{ t }}</CDropdownItem>
            <CDropdownDivider />
            <CDropdownItem href="#">{{ c[18] }}</CDropdownItem>
          </CDropdownMenu>
        </CDropdown>
        <CButton color="secondary">{{ d.splitStart }}</CButton>
      </CButtonGroup>
    </TestDocCard>
  </template>
  <h3 id="responsive-alignment">Responsive alignment</h3>
  <TestDocCard
    v-for="(al, i) in alignments"
    :key="al.attr"
    :code="ex[13 + i][0]"
    :pug-code="ex[13 + i][1]"
  >
    <CDropdown color="secondary" :alignment="al.align">
      <CDropdownToggle color="secondary">{{ al.label }}</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem v-for="t in items" :key="t" href="#">{{ t }}</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">{{ c[18] }}</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </TestDocCard>
  <h2 id="menu-content">Menu content</h2>
  <h3 id="headers">Headers</h3>
  <TestDocCard :code="ex[15][0]" :pug-code="ex[15][1]">
    <div class="dropdown-menu d-block position-static">
      <CDropdownHeader>{{ c[19] }}</CDropdownHeader>
      <CDropdownItem v-for="t in items.slice(0, 2)" :key="t" href="#">{{ t }}</CDropdownItem>
    </div>
  </TestDocCard>
  <h3 id="dividers">Dividers</h3>
  <TestDocCard :code="ex[16][0]" :pug-code="ex[16][1]">
    <div class="dropdown-menu d-block position-static">
      <CDropdownItem v-for="t in items" :key="t" href="#">{{ t }}</CDropdownItem>
      <CDropdownDivider />
      <CDropdownItem href="#">{{ c[18] }}</CDropdownItem>
    </div>
  </TestDocCard>
  <h3 id="text">Text</h3>
  <TestDocCard :code="ex[17][0]" :pug-code="ex[17][1]">
    <div class="border rounded p-4 text-body-secondary" style="max-width: 200px">
      <p>{{ c[20] }}</p>
      <p class="mb-0">{{ c[21] }}</p>
    </div>
  </TestDocCard>
  <h3 id="forms">Forms</h3>
  <TestDocCard :code="ex[18][0]" :pug-code="ex[18][1]">
    <div class="dropdown-menu d-block position-static" style="max-width: 320px">
      <CForm class="px-4 py-4">
        <div v-for="f in formFields" :key="f.id" class="mb-3">
          <CFormLabel :for="f.id">{{ f.label }}</CFormLabel>
          <CFormInput :id="f.id" :type="f.type" :placeholder="f.placeholder" />
        </div>
        <div class="mb-3">
          <CFormCheck id="dropdownCheck" label="Remember me" />
        </div>
        <CButton color="primary" type="submit">Sign in</CButton>
      </CForm>
      <CDropdownDivider />
      <CDropdownItem v-for="l in formLinks" :key="l" href="#">{{ l }}</CDropdownItem>
    </div>
  </TestDocCard>
  <h2 id="dropdown-options">Dropdown options</h2>
  <TestDocCard :code="ex[19][0]" :pug-code="ex[19][1]">
    <div class="d-flex gap-1">
      <CDropdown :offset="[10, 20]">
        <CDropdownToggle color="secondary">Offset</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem v-for="t in items" :key="t" href="#">{{ t }}</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
      <CDropdown teleport>
        <CDropdownToggle color="secondary" aria-controls="dropdownMenuInTeleport">
          Teleport
        </CDropdownToggle>
        <CDropdownMenu id="dropdownMenuInTeleport">
          <CDropdownItem v-for="t in items" :key="t" href="#">{{ t }}</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
      <CDropdown reference="parent">
        <CButton color="secondary">Reference</CButton>
        <CDropdownToggle color="secondary" split />
        <CDropdownMenu>
          <CDropdownItem v-for="t in items" :key="t" href="#">{{ t }}</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
    </div>
  </TestDocCard>
  <h3 id="auto-close-behavior">Auto close behavior</h3>
  <TestDocCard :code="ex[20][0]" :pug-code="ex[20][1]">
    <div class="d-flex gap-1">
      <CDropdown
        v-for="ac in autoCloseItems"
        :key="ac.label"
        v-bind="ac.val !== undefined ? { autoClose: ac.val } : {}"
      >
        <CDropdownToggle color="secondary">{{ ac.label }}</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem v-for="t in items" :key="t" href="#">{{ t }}</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
    </div>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CDropdown from '@/coreui/components/CDropdown.vue'
import CDropdownToggle from '@/coreui/components/CDropdownToggle.vue'
import CDropdownMenu from '@/coreui/components/CDropdownMenu.vue'
import CDropdownItem from '@/coreui/components/CDropdownItem.vue'
import CButton from '@/coreui/components/CButton.vue'
import CDropdownDivider from '@/coreui/components/CDropdownDivider.vue'
import CNavbar from '@/coreui/components/CNavbar.vue'
import CContainer from '@/coreui/components/CContainer.vue'
import CNavbarBrand from '@/coreui/components/CNavbarBrand.vue'
import CNavbarNav from '@/coreui/components/CNavbarNav.vue'
import CButtonGroup from '@/coreui/components/CButtonGroup.vue'
import CDropdownHeader from '@/coreui/components/CDropdownHeader.vue'
import CForm from '@/coreui/components/CForm.vue'
import CFormLabel from '@/coreui/components/CFormLabel.vue'
import CFormInput from '@/coreui/components/CFormInput.vue'
import CFormCheck from '@/coreui/components/CFormCheck.vue'

const items = ['Action', 'Another action', 'Something else here']
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'danger']

const sizes = [
  { size: 'lg', label: 'Large' },
  { size: 'sm', label: 'Small' }
]

const directions = [
  { id: 'centered', title: 'Centered', dir: 'center', label: 'Centered dropdown', scIdx: 3 },
  {
    id: 'dropup',
    title: 'Dropup',
    dir: 'dropup',
    label: 'Dropup',
    splitBtn: 'Split dropup',
    scIdx: 2
  },
  {
    id: 'dropup-centered',
    title: 'Dropup centered',
    dir: 'dropup-center',
    label: 'Centered dropup',
    scIdx: 3
  },
  {
    id: 'dropend',
    title: 'Dropend',
    dir: 'dropend',
    label: 'Dropend',
    splitBtn: 'Split dropend',
    splitLabel: 'Toggle Dropend',
    scIdx: 2
  },
  {
    id: 'dropstart',
    title: 'Dropstart',
    dir: 'dropstart',
    label: 'Dropstart',
    splitStart: 'Split dropstart',
    splitLabel: 'Toggle Dropstart',
    scIdx: 5
  }
]

const alignments = [
  {
    align: { lg: 'end' },
    attr: "{ lg: 'end' }",
    label: 'Left-aligned but right aligned when large screen'
  },
  {
    align: { xs: 'end', lg: 'start' },
    attr: "{ xs: 'end', lg: 'start' }",
    label: 'Right-aligned but left aligned when large screen'
  }
]

const formFields = [
  {
    id: 'exampleDropdownFormEmail1',
    label: 'Email address',
    type: 'email',
    placeholder: 'email@example.com'
  },
  {
    id: 'exampleDropdownFormPassword1',
    label: 'Password',
    type: 'password',
    placeholder: 'Password'
  }
]

const formLinks = ['New around here? Sign up', 'Forgot password?']

const autoCloseItems = [
  { label: 'Default dropdown', hAttr: '', pAttr: '' },
  {
    label: 'Clickable inside',
    val: 'inside',
    hAttr: ' auto-close="inside"',
    pAttr: '(auto-close="inside")'
  },
  {
    label: 'Clickable outside',
    val: 'outside',
    hAttr: ' auto-close="outside"',
    pAttr: '(auto-close="outside")'
  },
  {
    label: 'Manual close',
    val: false,
    hAttr: ' :auto-close="false"',
    pAttr: '(:auto-close="false")'
  }
]

const c = [
  'template',
  'CDropdown',
  'CDropdownToggle',
  'CDropdownMenu',
  'CDropdownItem',
  'CDropdownDivider',
  'CButton',
  'CNavbar',
  'CContainer',
  'CNavbarBrand',
  'CNavbarNav',
  'CButtonGroup',
  'CDropdownHeader',
  'CForm',
  'CFormLabel',
  'CFormInput',
  'CFormCheck',
  'Dropdown Button',
  'Separated link',
  'Dropdown header',
  "Some example text that's free-flowing within the dropdown menu.",
  'And this is more example text.',
  "v-for=\"item in ['primary', 'secondary', 'success', 'info', 'warning', 'danger']\"",
  (list, multi = false) =>
    list.length
      ? `<script setup>\nimport {${multi ? `\n  ${list.join(',\n  ')},\n` : ` ${list.join(', ')} `}} from '@coreui/vue'\n<\/script>`
      : '<script setup><\/script>',
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`,
  (itemsStr, div = false, pad = '    ', attr = '') =>
    `${pad}<${c[3]}${attr}>${itemsStr}${div ? `\n${pad}  <${c[5]} />\n${pad}  <${c[4]} href="#">${c[18]}</${c[4]}>` : ''}\n${pad}</${c[3]}>`,
  (itemsStr, div = false, pad = '    ', attr = '') =>
    `${pad}${c[3]}${attr}${itemsStr}${div ? `\n${pad}  ${c[5]}\n${pad}  ${c[4]}(href="#") ${c[18]}` : ''}`
]

const sc = [
  c[23]([c[1], c[2], c[3], c[4]]),
  c[23]([c[1], c[6], c[2], c[3], c[4]]),
  c[23]([c[1], c[2], c[3], c[4], c[5], c[6]], true),
  c[23]([c[1], c[2], c[3], c[4], c[5]], true),
  c[23]([c[7], c[8], c[9], c[10], c[1], c[2], c[3], c[4], c[5]], true),
  c[23]([c[1], c[2], c[3], c[4], c[5], c[11], c[6]], true),
  c[23]([c[12], c[4]]),
  c[23]([c[4], c[5]]),
  c[23]([]),
  c[23]([c[13], c[14], c[15], c[16], c[6], c[5], c[4]], true),
  c[23]([c[1], c[2], c[3], c[4], c[6]])
]

const s = Array(14).fill('')

for (const [idx, t] of items.entries()) {
  s[0] += `\n    <${c[4]} href="#">${t}</${c[4]}>`
  s[1] += `\n    ${c[4]}(href="#") ${t}`
  s[2] += `\n      <${c[4]} href="#">${t}</${c[4]}>`
  s[3] += `\n      ${c[4]}(href="#") ${t}`
  s[4] += `\n        <${c[4]} href="#">${t}</${c[4]}>`
  s[5] += `\n        ${c[4]}(href="#") ${t}`
  s[6] += `\n            <${c[4]} href="#">${t}</${c[4]}>`
  s[7] += `\n            ${c[4]}(href="#") ${t}`
  if (idx < 2) {
    s[8] += `\n    <${c[4]} href="#">${t}</${c[4]}>`
    s[9] += `\n    ${c[4]}(href="#") ${t}`
  }
}

for (const f of formFields) {
  s[10] += `\n      <div class="mb-3">\n        <${c[14]} for="${f.id}">${f.label}</${c[14]}>\n        <${c[15]} id="${f.id}" type="${f.type}" placeholder="${f.placeholder}" />\n      </div>`
  s[11] += `\n      div.mb-3\n        ${c[14]}(for="${f.id}") ${f.label}\n        ${c[15]}#${f.id}(type="${f.type}" placeholder="${f.placeholder}")`
}

for (const ac of autoCloseItems) {
  s[12] += `\n    <${c[1]}${ac.hAttr}>\n      <${c[2]} color="secondary">${ac.label}</${c[2]}>\n${c[26](s[4], false, '      ')}\n    </${c[1]}>`
  s[13] += `\n    ${c[1]}${ac.pAttr}\n      ${c[2]}(color="secondary") ${ac.label}\n${c[27](s[5], false, '      ')}`
}

const ex = [
  [
    `  <${c[1]}>\n    <${c[2]} color="primary">${c[17]}</${c[2]}>\n${c[26](s[2])}\n  </${c[1]}>`,
    `  ${c[1]}\n    ${c[2]}(color="primary") ${c[17]}\n${c[27](s[3])}`,
    0
  ],
  [
    `  <${c[1]} color="secondary" toggler-text="Dropdown button">\n    <${c[2]} as="a" color="primary">${c[17]}</${c[2]}>\n${c[26](s[2])}\n  </${c[1]}>`,
    `  ${c[1]}(color="secondary" toggler-text="Dropdown button")\n    ${c[2]}(as="a" color="primary") ${c[17]}\n${c[27](s[3])}`,
    0
  ],
  [
    `  <${c[0]}\n    ${c[22]}\n    :key="item"\n  >\n    <${c[1]} :color="item" :toggler-text="item" variant="btn-group">\n      <${c[2]} :color="item">{{ item }}</${c[2]}>\n${c[26](s[4], false, '      ')}\n    </${c[1]}>\n  </${c[0]}>`,
    `  ${c[0]}(\n    ${c[22]}\n    :key="item"\n  )\n    ${c[1]}(:color="item" :toggler-text="item" variant="btn-group")\n      ${c[2]}(:color="item") {{ item }}\n${c[27](s[5], false, '      ')}`,
    0
  ],
  [
    `  <${c[0]}\n    ${c[22]}\n    :key="item"\n  >\n    <${c[1]} :color="item" :toggler-text="item" variant="btn-group">\n      <${c[6]} :color="item">{{ item }}</${c[6]}>\n      <${c[2]} :color="item" split>{{ item }}</${c[2]}>\n${c[26](s[4], false, '      ')}\n    </${c[1]}>\n  </${c[0]}>`,
    `  ${c[0]}(\n    ${c[22]}\n    :key="item"\n  )\n    ${c[1]}(:color="item" :toggler-text="item" variant="btn-group")\n      ${c[6]}(:color="item") {{ item }}\n      ${c[2]}(:color="item" split) {{ item }}\n${c[27](s[5], false, '      ')}`,
    1
  ],
  ...sizes.map(({ size, label }) => [
    `  <${c[1]} variant="btn-group">\n    <${c[2]} color="secondary" size="${size}">${label} button</${c[2]}>\n${c[26](s[2], true)}\n  </${c[1]}>\n  <${c[1]} variant="btn-group">\n    <${c[6]} color="secondary" size="${size}">${label} split button</${c[6]}>\n    <${c[2]} color="secondary" size="${size}" split>${label} button</${c[2]}>\n${c[26](s[2], true)}\n  </${c[1]}>`,
    `  ${c[1]}(variant="btn-group")\n    ${c[2]}(color="secondary" size="${size}") ${label} button\n${c[27](s[3], true)}\n  ${c[1]}(variant="btn-group")\n    ${c[6]}(color="secondary" size="${size}") ${label} split button\n    ${c[2]}(color="secondary" size="${size}" split) ${label} button\n${c[27](s[3], true)}`,
    2
  ]),
  [
    `  <${c[1]} color="secondary" dark>\n    <${c[2]} color="primary">${c[17]}</${c[2]}>\n${c[26](s[2], true)}\n  </${c[1]}>`,
    `  ${c[1]}(color="secondary" dark)\n    ${c[2]}(color="primary") ${c[17]}\n${c[27](s[3], true)}`,
    3
  ],
  [
    `  <${c[7]} expand="lg" color-scheme="dark" class="bg-dark">\n    <${c[8]} fluid>\n      <${c[9]} href="#">Navbar</${c[9]}>\n      <${c[10]}>\n        <${c[1]} dark variant="nav-item">\n          <${c[2]} color="dark" :nav-link="false">${c[17]}</${c[2]}>\n${c[26](s[6], true, '          ')}\n        </${c[1]}>\n      </${c[10]}>\n    </${c[8]}>\n  </${c[7]}>`,
    `  ${c[7]}.bg-dark(expand="lg" color-scheme="dark")\n    ${c[8]}(fluid)\n      ${c[9]}(href="#") Navbar\n      ${c[10]}\n        ${c[1]}(dark variant="nav-item")\n          ${c[2]}(color="dark" :nav-link="false") ${c[17]}\n${c[27](s[7], true, '          ')}`,
    4
  ],
  ...directions.map((d) => {
    const sl = d.splitLabel ? ` split-label="${d.splitLabel}"` : ''
    let h = `  <${c[1]} color="secondary" direction="${d.dir}">\n    <${c[2]} color="secondary">${d.label}</${c[2]}>\n${c[26](s[2], true)}\n  </${c[1]}>`
    let p = `  ${c[1]}(color="secondary" direction="${d.dir}")\n    ${c[2]}(color="secondary") ${d.label}\n${c[27](s[3], true)}`
    if (d.splitBtn) {
      h += `\n  <${c[1]} color="secondary" direction="${d.dir}">\n    <${c[6]} color="secondary">${d.splitBtn}</${c[6]}>\n    <${c[2]} color="secondary" split${sl} />\n${c[26](s[2], true)}\n  </${c[1]}>`
      p += `\n  ${c[1]}(color="secondary" direction="${d.dir}")\n    ${c[6]}(color="secondary") ${d.splitBtn}\n    ${c[2]}(color="secondary" split${sl})\n${c[27](s[3], true)}`
    }
    if (d.splitStart) {
      h += `\n  <${c[11]}>\n    <${c[1]} color="secondary" direction="${d.dir}">\n      <${c[2]} color="secondary" split${sl} />\n${c[26](s[4], true, '      ')}\n    </${c[1]}>\n    <${c[6]} color="secondary">${d.splitStart}</${c[6]}>\n  </${c[11]}>`
      p += `\n  ${c[11]}\n    ${c[1]}(color="secondary" direction="${d.dir}")\n      ${c[2]}(color="secondary" split${sl})\n${c[27](s[5], true, '      ')}\n    ${c[6]}(color="secondary") ${d.splitStart}`
    }
    return [h, p, d.scIdx]
  }),
  ...alignments.map((al) => [
    `  <${c[1]} color="secondary" :alignment="${al.attr}">\n    <${c[2]} color="secondary"\n      >${al.label}</${c[2]}\n    >\n${c[26](s[2], true)}\n  </${c[1]}>`,
    `  ${c[1]}(color="secondary" :alignment="${al.attr}")\n    ${c[2]}(color="secondary") ${al.label}\n${c[27](s[3], true)}`,
    3
  ]),
  [
    `  <div class="dropdown-menu">\n    <${c[12]}>${c[19]}</${c[12]}>${s[8]}\n  </div>`,
    `  div.dropdown-menu\n    ${c[12]} ${c[19]}${s[9]}`,
    6
  ],
  [
    `  <div class="dropdown-menu">${s[0]}\n    <${c[5]} />\n    <${c[4]} href="#">${c[18]}</${c[4]}>\n  </div>`,
    `  div.dropdown-menu${s[1]}\n    ${c[5]}\n    ${c[4]}(href="#") ${c[18]}`,
    7
  ],
  [
    `  <div class="border rounded p-4 text-body-secondary" style="max-width: 200px">\n    <p>${c[20]}</p>\n    <p class="mb-0">${c[21]}</p>\n  </div>`,
    `  div.border.rounded.p-4.text-body-secondary(style="max-width: 200px")\n    p ${c[20]}\n    p.mb-0 ${c[21]}`,
    8
  ],
  [
    `  <div class="dropdown-menu">\n    <${c[13]} class="px-4 py-4">${s[10]}\n      <div class="mb-3">\n        <${c[16]} id="dropdownCheck" label="Remember me" />\n      </div>\n      <${c[6]} color="primary" type="submit">Sign in</${c[6]}>\n    </${c[13]}>\n    <${c[5]} />\n    <${c[4]} href="#">${formLinks[0]}</${c[4]}>\n    <${c[4]} href="#">${formLinks[1]}</${c[4]}>\n  </div>`,
    `  div.dropdown-menu\n    ${c[13]}.px-4.py-4${s[11]}\n      div.mb-3\n        ${c[16]}#dropdownCheck(label="Remember me")\n      ${c[6]}(color="primary" type="submit") Sign in\n    ${c[5]}\n    ${c[4]}(href="#") ${formLinks[0]}\n    ${c[4]}(href="#") ${formLinks[1]}`,
    9
  ],
  [
    `  <div class="d-flex gap-1">\n    <${c[1]} :offset="[10, 20]">\n      <${c[2]} color="secondary">Offset</${c[2]}>\n${c[26](s[4], false, '      ')}\n    </${c[1]}>\n    <${c[1]} teleport>\n      <${c[2]} color="secondary" aria-controls="dropdownMenuInTeleport">\n        Teleport\n      </${c[2]}>\n${c[26](s[4], false, '      ', ' id="dropdownMenuInTeleport"')}\n    </${c[1]}>\n    <${c[1]} reference="parent">\n      <${c[6]} color="secondary">Reference</${c[6]}>\n      <${c[2]} color="secondary" split />\n${c[26](s[4], false, '      ')}\n    </${c[1]}>\n  </div>`,
    `  div.d-flex.gap-1\n    ${c[1]}(:offset="[10, 20]")\n      ${c[2]}(color="secondary") Offset\n${c[27](s[5], false, '      ')}\n    ${c[1]}(teleport)\n      ${c[2]}(color="secondary" aria-controls="dropdownMenuInTeleport") Teleport\n${c[27](s[5], false, '      ', '#dropdownMenuInTeleport')}\n    ${c[1]}(reference="parent")\n      ${c[6]}(color="secondary") Reference\n      ${c[2]}(color="secondary" split)\n${c[27](s[5], false, '      ')}`,
    10
  ],
  [`  <div class="d-flex gap-1">${s[12]}\n  </div>`, `  div.d-flex.gap-1${s[13]}`, 0]
].map(([h, p, i]) => [c[24](h, sc[i]), c[25](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    note: 'alignment、container、dark、popper、teleport、variant 會在元件建立時一次提供給子元件（CDropdownMenu、CDropdownToggle），之後變更這些 prop 不會同步到子元件。',
    props: [
      { name: 'alignment', type: "'start' | 'end' | { xs?: 'start' | 'end', sm?: 'start' | 'end', md?: 'start' | 'end', lg?: 'start' | 'end', xl?: 'start' | 'end', xxl?: 'start' | 'end' }", desc: "選單的水平對齊方式，套用 dropdown-menu-{alignment} class；傳入物件（響應式）時會停用 Popper 定位，選單改用 data-popper='static'。" },
      { name: 'autoClose', type: "boolean | 'inside' | 'outside'", default: 'true', desc: "選單開啟後的自動關閉行為：true 為點擊選單內外或按 Esc 皆關閉；'inside' 只在點擊選單內關閉；'outside' 只在點擊選單外關閉；false 則不會自動關閉。" },
      { name: 'container', type: 'object | string', default: "'body'", desc: '搭配 teleport 使用，指定選單要傳送到的容器（元素或選擇器）。' },
      { name: 'dark', type: 'boolean', default: 'false', desc: '為選單加上 data-theme="dark"，使用深色主題。' },
      { name: 'direction', type: "'center' | 'dropup' | 'dropup-center' | 'dropend' | 'dropstart'", desc: '選單展開方向（向下置中、向上、向上置中、向右、向左）；未指定為向下展開。會覆蓋 placement 的方向，且 alignment 為 end 時以 alignment 為準。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用下拉選單，停用時無法開啟或關閉。' },
      { name: 'offset', type: '[number, number]', default: '[0, 2]', desc: '選單相對參照元素的位移 [skidding, distance]，傳給 Popper 的 offset modifier。' },
      { name: 'placement', type: 'string', default: "'bottom-start'", desc: 'Popper 的 placement；若設定了 direction 或 alignment，最終位置會被它們覆蓋。' },
      { name: 'popper', type: 'boolean', default: 'true', desc: '是否使用 Popper 計算選單位置；設為 false 時選單加上 data-popper="static"，由 CSS 定位。' },
      { name: 'popperConfig', type: 'object | ((defaultConfig: object) => object)', desc: '自訂 Popper 設定；傳入物件會與預設設定合併，傳入函式則接收預設設定並回傳要合併的設定。' },
      { name: 'reference', type: "'toggle' | 'parent' | HTMLElement | { value: HTMLElement }", default: "'toggle'", desc: "選單定位所參照的元素：'toggle' 為切換按鈕、'parent' 為 dropdown 外層元素，也可傳入 HTMLElement 或 ref。" },
      { name: 'teleport', type: 'boolean', default: 'false', desc: '是否將選單傳送到 container 指定的容器；啟用後開啟時會鎖定焦點在選單與切換按鈕內。' },
      { name: 'trigger', type: 'string', default: "'click'", desc: '已宣告但 CDropdown 內並未使用；觸發方式請設定在 CDropdownToggle 的 trigger。' },
      { name: 'variant', type: "'btn-group' | 'dropdown' | 'input-group' | 'nav-item'", default: "'dropdown'", desc: "外層容器樣式：'btn-group'、'dropdown'、'nav-item'（nav-item dropdown）會渲染對應 class 的 div；'input-group' 則不渲染外層元素，直接輸出內容。" },
      { name: 'visible', type: 'boolean', default: 'false', desc: '控制選單是否開啟。元件內部（點擊切換、點擊外部、Esc）改變狀態時不會回寫此 prop，需搭配 show／hide 事件自行同步。' }
    ],
    events: [
      { name: 'hide', desc: '選單關閉後觸發。' },
      { name: 'show', desc: '選單開啟後觸發。' }
    ]
  },
  {
    name: c[12],
    props: [{ name: 'as', type: 'string', default: "'h6'", desc: '渲染標題所用的 HTML 標籤。' }]
  },
  {
    name: c[4],
    props: [
      { name: 'active', type: 'boolean', default: 'false', desc: '標示為作用中項目，加上 active class 與 aria-current="page"。' },
      { name: 'as', type: 'string', default: "'a'", desc: '渲染項目所用的 HTML 標籤或元件名稱（如 button）。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用項目，加上 disabled class；as 為 a 時另加上 aria-disabled 並移出 tab 順序。' },
      { name: 'href', type: 'string', desc: '連結網址；為空字串或 # 時會阻止預設跳轉。' }
    ]
  },
  {
    name: c[3],
    note: '此元件設定 inheritAttrs: false，class、style 等原生屬性會套用在選單元素（.dropdown-menu）。',
    props: [
      { name: 'as', type: 'string', default: "'div'", desc: "選單所用的 HTML 標籤；設為 'ul' 時，預設 slot 的每個子節點會自動包在 li 內。" }
    ]
  },
  {
    name: c[2],
    props: [
      { name: 'as', type: 'string', default: "'button'", desc: '切換按鈕所用的 HTML 標籤，傳給 CButton 的 as。' },
      { name: 'caret', type: 'boolean', default: 'true', desc: '是否顯示下拉箭頭（dropdown-toggle class）。' },
      { name: 'color', type: 'string', desc: '按鈕顏色，傳給 CButton 的 color。' },
      { name: 'custom', type: 'boolean', default: 'false', desc: '改用預設 slot 內的自訂元素作為切換按鈕，元件會為其綁定觸發事件，不再渲染 CButton。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用切換按鈕，停用時不會觸發開關。' },
      { name: 'navLink', type: 'boolean', default: 'true', desc: '在 CDropdown 的 variant 為 nav-item 時，是否渲染為 nav-link 樣式的 a 連結而非按鈕。' },
      { name: 'shape', type: 'string', desc: '按鈕圓角樣式（如 rounded-pill），傳給 CButton 的 shape。' },
      { name: 'size', type: "'sm' | 'lg'", desc: '按鈕尺寸，傳給 CButton 的 size。' },
      { name: 'split', type: 'boolean', default: 'false', desc: '作為分裂按鈕的箭頭部分（dropdown-toggle-split）；啟用後不顯示預設 slot，改顯示僅供螢幕閱讀器使用的 splitLabel。' },
      { name: 'splitLabel', type: 'string', default: "'Toggle Dropdown'", desc: 'split 模式下提供給螢幕閱讀器的文字。' },
      { name: 'trigger', type: "'click' | 'focus'", default: "'click'", desc: '觸發開關的方式：click 為點擊切換、focus 為取得焦點時開啟與失焦時關閉；方向鍵上下一律可開啟選單。' },
      { name: 'variant', type: "'ghost' | 'outline'", desc: '按鈕樣式變體，傳給 CButton 的 variant。' }
    ]
  }
]
</script>
