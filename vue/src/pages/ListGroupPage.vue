<template>
  <h2 id="basic-example">Basic example</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CListGroup>
      <CListGroupItem v-for="t in items" :key="t">{{ t }}</CListGroupItem>
    </CListGroup>
  </TestDocCard>
  <h2 id="active-items">Active items</h2>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CListGroup>
      <CListGroupItem v-for="(t, i) in items" :key="t" :active="i === 0">{{ t }}</CListGroupItem>
    </CListGroup>
  </TestDocCard>
  <h2 id="disabled-items">Disabled items</h2>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CListGroup>
      <CListGroupItem v-for="(t, i) in items" :key="t" :disabled="i === 0">{{ t }}</CListGroupItem>
    </CListGroup>
  </TestDocCard>
  <h2 id="links-and-buttons">Links and buttons</h2>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CListGroup>
      <CListGroupItem
        v-for="(t, i) in items"
        :key="t"
        as="a"
        href="#"
        :active="i === 0"
        :disabled="i === 4"
        >{{ t }}</CListGroupItem
      >
    </CListGroup>
  </TestDocCard>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CListGroup>
      <CListGroupItem
        v-for="(t, i) in items"
        :key="t"
        as="button"
        :active="i === 0"
        :disabled="i === 4"
        >{{ t }}</CListGroupItem
      >
    </CListGroup>
  </TestDocCard>
  <h2 id="flush">Flush</h2>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <CListGroup flush>
      <CListGroupItem v-for="t in items" :key="t">{{ t }}</CListGroupItem>
    </CListGroup>
  </TestDocCard>
  <h2 id="horizontal">Horizontal</h2>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <template v-for="item in layouts" :key="item">
      <CListGroup class="mb-2" :layout="'horizontal' + item">
        <CListGroupItem v-for="t in items.slice(0, 3)" :key="t">{{ t }}</CListGroupItem>
      </CListGroup>
    </template>
  </TestDocCard>
  <h2 id="contextual-classes">Contextual classes</h2>
  <TestDocCard :code="ex[7][0]" :pug-code="ex[7][1]">
    <CListGroup>
      <CListGroupItem>{{ items[1] }}</CListGroupItem>
      <CListGroupItem v-for="item in colors" :key="item" :color="item">{{
        c[12](item)
      }}</CListGroupItem>
    </CListGroup>
  </TestDocCard>
  <TestDocCard :code="ex[8][0]" :pug-code="ex[8][1]">
    <CListGroup>
      <CListGroupItem as="a" href="#">{{ items[1] }}</CListGroupItem>
      <CListGroupItem v-for="item in colors" :key="item" as="a" href="#" :color="item">{{
        c[12](item)
      }}</CListGroupItem>
    </CListGroup>
  </TestDocCard>
  <h2 id="with-badges">With badges</h2>
  <TestDocCard :code="ex[9][0]" :pug-code="ex[9][1]">
    <CListGroup>
      <CListGroupItem v-for="b in badgeItems" :key="b.text" :class="c[5]"
        >{{ b.text }}<CBadge color="primary" shape="rounded-pill">{{ b.count }}</CBadge></CListGroupItem
      >
    </CListGroup>
  </TestDocCard>
  <h2 id="custom-content">Custom content</h2>
  <TestDocCard :code="ex[10][0]" :pug-code="ex[10][1]">
    <CListGroup>
      <CListGroupItem v-for="(act, i) in [true, false, false]" :key="i" as="a" href="#" :active="act">
        <div :class="c[6]">
          <h5 class="mb-1">{{ c[7] }}</h5>
          <small :class="act ? undefined : c[11]">{{ c[8] }}</small>
        </div>
        <p class="mb-1">{{ c[9][0] }} {{ c[9][1] }}</p>
        <small :class="act ? undefined : c[11]">{{ c[10] }}</small>
      </CListGroupItem>
    </CListGroup>
  </TestDocCard>
  <h2 id="checkboxes-and-radios">Checkboxes and radios</h2>
  <TestDocCard :code="ex[11][0]" :pug-code="ex[11][1]">
    <CListGroup>
      <CListGroupItem v-for="chk in checkItems" :key="chk.label">
        <CFormCheck :label="chk.label" :checked="chk.checked" />
      </CListGroupItem>
    </CListGroup>
  </TestDocCard>
  <TestDocCard :code="ex[12][0]" :pug-code="ex[12][1]">
    <CListGroup>
      <CListGroupItem v-for="chk in checkItems" :key="chk.label">
        <CFormCheck hit-area="full" :label="chk.label" :checked="chk.checked" />
      </CListGroupItem>
    </CListGroup>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CListGroup from '@/coreui/components/CListGroup.vue'
import CListGroupItem from '@/coreui/components/CListGroupItem.vue'
import CBadge from '@/coreui/components/CBadge.vue'
import CFormCheck from '@/coreui/components/CFormCheck.vue'

const items = [
  'Cras justo odio',
  'Dapibus ac facilisis in',
  'Morbi leo risus',
  'Porta ac consectetur ac',
  'Vestibulum at eros'
]

const layouts = ['', '-sm', '-md', '-lg', '-xl', '-xxl']
const colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']

const badgeItems = [
  { text: items[0], count: 14, wrap: false },
  { text: items[1], count: 2, wrap: true },
  { text: items[2], count: 1, wrap: false }
]

const checkItems = [
  { label: items[0], checked: false },
  { label: items[1], checked: true },
  { label: items[2], checked: true },
  { label: 'orta ac consectetur ac', checked: false },
  { label: items[4], checked: false }
]

const c = [
  'template',
  'CListGroup',
  'CListGroupItem',
  'CBadge',
  'CFormCheck',
  'd-flex justify-content-between align-items-center',
  'd-flex w-100 justify-content-between',
  'List group item heading',
  '3 days ago',
  [
    'Donec id elit non mi porta gravida at eget metus. Maecenas sed diam eget risus varius',
    'blandit.'
  ],
  'Donec id elit non mi porta.',
  'text-body-secondary',
  (item) => `A simple ${item} list group item`,
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [
  c[13]([c[1], c[2]]),
  c[13]([c[1], c[2], c[3]]),
  c[13]([c[1], c[2], c[4]])
]

const s = Array(22).fill('')

for (let i = 0; i < items.length; i++) {
  const t = items[i]
  const actH = i === 0 ? ' active' : ''
  const actP = i === 0 ? '(active)' : ''
  const disH = i === 0 ? ' disabled' : ''
  const disP = i === 0 ? '(disabled)' : ''
  const state = i === 0 ? ' active' : i === 4 ? ' disabled' : ''

  s[0] += `\n    <${c[2]}>${t}</${c[2]}>`
  s[1] += `\n    ${c[2]} ${t}`
  s[2] += `\n    <${c[2]}${actH}>${t}</${c[2]}>`
  s[3] += `\n    ${c[2]}${actP} ${t}`
  s[4] += `\n    <${c[2]}${disH}>${t}</${c[2]}>`
  s[5] += `\n    ${c[2]}${disP} ${t}`
  s[6] += `\n    <${c[2]} as="a" href="#"${state}>${t}</${c[2]}>`
  s[7] += `\n    ${c[2]}(as="a" href="#"${state}) ${t}`
  s[8] += `\n    <${c[2]} as="button"${state}>${t}</${c[2]}>`
  s[9] += `\n    ${c[2]}(as="button"${state}) ${t}`

  if (i < 3) {
    s[10] += `\n      <${c[2]}>${t}</${c[2]}>`
    s[11] += `\n      ${c[2]} ${t}`
  }
}

for (const col of colors) {
  s[12] += `\n        '${col}',`
  s[13] += `\n            '${col}',`
}

for (const b of badgeItems) {
  const badgeHtml = b.wrap
    ? `<${c[3]} color="primary" shape="rounded-pill"\n        >${b.count}</${c[3]}\n      >`
    : `<${c[3]} color="primary" shape="rounded-pill">${b.count}</${c[3]}>`
  s[14] += `\n    <${c[2]} class="${c[5]}"\n      >${b.text}${badgeHtml}</${c[2]}\n    >`
  s[15] += `\n    ${c[2]}.d-flex.justify-content-between.align-items-center ${b.text}\n      ${c[3]}(color="primary" shape="rounded-pill") ${b.count}`
}

for (const active of [true, false, false]) {
  const actAttr = active ? ' active' : ''
  const secAttr = active ? '' : ` class="${c[11]}"`
  const secPug = active ? '' : `.${c[11]}`
  s[16] += `\n    <${c[2]} as="a" href="#"${actAttr}>\n      <div class="${c[6]}">\n        <h5 class="mb-1">${c[7]}</h5>\n        <small${secAttr}>${c[8]}</small>\n      </div>\n      <p class="mb-1">\n        ${c[9][0]}\n        ${c[9][1]}\n      </p>\n      <small${secAttr}>${c[10]}</small>\n    </${c[2]}>`
  s[17] += `\n    ${c[2]}(as="a" href="#"${actAttr})\n      div.d-flex.w-100.justify-content-between\n        h5.mb-1 ${c[7]}\n        small${secPug} ${c[8]}\n      p.mb-1 ${c[9][0]} ${c[9][1]}\n      small${secPug} ${c[10]}`
}

for (const item of checkItems) {
  const chk = item.checked ? ' checked' : ''
  s[18] += `\n    <${c[2]}><${c[4]} label="${item.label}"${chk} /></${c[2]}>`
  s[19] += `\n    ${c[2]}\n      ${c[4]}(label="${item.label}"${chk})`
  s[20] +=
    item.label === items[1]
      ? `\n    <${c[2]}\n      ><${c[4]} hit-area="full" label="${item.label}"${chk}\n    /></${c[2]}>`
      : `\n    <${c[2]}><${c[4]} hit-area="full" label="${item.label}"${chk} /></${c[2]}>`
  s[21] += `\n    ${c[2]}\n      ${c[4]}(hit-area="full" label="${item.label}"${chk})`
}

const buildCtx = (isLink) => [
  `  <${c[1]}>
    <${c[2]}${isLink ? ' as="a" href="#"' : ''}>${items[1]}</${c[2]}>
    <${c[2]}
      v-for="item in [${s[12]}
      ]"
      :key="item"${isLink ? '\n      as="a"\n      href="#"' : ''}
      :color="item"
      >${c[12]('{{ item }}')}</${c[2]}
    >
  </${c[1]}>`,
  `  ${c[1]}
    ${c[2]}${isLink ? '(as="a" href="#")' : ''} ${items[1]}
    ${c[2]}(
      v-for=\`item in [${s[13]}
          ]\`
      :key="item"${isLink ? '\n      as="a"\n      href="#"' : ''}
      :color="item"
    ) ${c[12]('{{ item }}')}`,
  0
]

const wrapGroup = (hBody, pBody, hAttr = '', pAttr = '', scIdx = 0) => [
  `  <${c[1]}${hAttr}>${hBody}\n  </${c[1]}>`,
  `  ${c[1]}${pAttr}${pBody}`,
  scIdx
]

const ex = [
  wrapGroup(s[0], s[1]),
  wrapGroup(s[2], s[3]),
  wrapGroup(s[4], s[5]),
  wrapGroup(s[6], s[7]),
  wrapGroup(s[8], s[9]),
  wrapGroup(s[0], s[1], ' flush', '(flush)'),
  [
    `  <${c[0]} v-for="item in ['', '-sm', '-md', '-lg', '-xl', '-xxl']" :key="item">
    <${c[1]} class="mb-2" :layout="'horizontal' + item">${s[10]}
    </${c[1]}>
  </${c[0]}>`,
    `  ${c[0]}(v-for="item in ['', '-sm', '-md', '-lg', '-xl', '-xxl']" :key="item")
    ${c[1]}.mb-2(:layout="'horizontal' + item")${s[11]}`,
    0
  ],
  buildCtx(false),
  buildCtx(true),
  wrapGroup(s[14], s[15], '', '', 1),
  wrapGroup(s[16], s[17]),
  wrapGroup(s[18], s[19], '', '', 2),
  wrapGroup(s[20], s[21], '', '', 2)
].map(([h, p, i]) => [c[14](h, sc[i]), c[15](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    props: [
      {
        name: 'as',
        type: 'string',
        default: "'ul'",
        desc: '渲染的標籤。'
      },
      {
        name: 'flush',
        type: 'boolean',
        default: 'false',
        desc: '移除外框與圓角，使清單貼齊父容器（list-group-flush）。'
      },
      {
        name: 'layout',
        type: "'horizontal' | 'horizontal-sm' | 'horizontal-md' | 'horizontal-lg' | 'horizontal-xl' | 'horizontal-xxl'",
        desc: '水平排列；帶斷點的值表示從該斷點起才水平排列。'
      }
    ]
  },
  {
    name: c[2],
    props: [
      {
        name: 'active',
        type: 'boolean',
        default: 'false',
        desc: '是否為啟用狀態，並加上 aria-current。'
      },
      {
        name: 'as',
        type: 'string',
        default: "'li'",
        desc: '渲染的標籤；為 a 或 button 時會加上 list-group-item-action（可點擊樣式）。'
      },
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        desc: '項目的情境顏色（list-group-item-{color}）。'
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        desc: '是否停用，並加上 aria-disabled。'
      }
    ]
  }
]
</script>
