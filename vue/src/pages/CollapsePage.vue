<template>
  <h2 id="example">Example</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CButton color="primary" href="#" @click.prevent="visible = !visible">{{ c[7] }}</CButton>
    <CButton color="primary" @click="visible = !visible">{{ c[8] }}</CButton>
    <CCollapse :visible="visible">
      <CCard class="mt-3">
        <CCardBody>{{ c[10].join(' ') }}</CCardBody>
      </CCard>
    </CCollapse>
  </TestDocCard>
  <h2 id="horizontal">Horizontal</h2>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CButton
      class="mb-3"
      color="primary"
      aria-expanded="{visible}"
      aria-controls="collapseWidthExample"
      @click="visibleHorizontal = !visibleHorizontal"
      >{{ c[8] }}</CButton
    >
    <div style="min-height: 120px">
      <CCollapse horizontal :visible="visibleHorizontal">
        <CCard style="width: 300px">
          <CCardBody>{{ c[11].join(' ') }}</CCardBody>
        </CCard>
      </CCollapse>
    </div>
  </TestDocCard>
  <h2 id="multiple-targets">Multiple targets</h2>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CButton
      v-for="t in multiTargets"
      :key="t.key"
      color="primary"
      @click="t.state.value = !t.state.value"
      >{{ t.label }}</CButton
    >
    <CButton
      color="primary"
      @click="
        () => {
          visibleA = !visibleA
          visibleB = !visibleB
        }
      "
    >
      {{ c[9] }}
    </CButton>
    <CRow>
      <CCol v-for="t in multiTargets" :key="t.key" xs="6">
        <CCollapse :visible="t.state.value">
          <CCard class="mt-3">
            <CCardBody>{{ c[10].join(' ') }}</CCardBody>
          </CCard>
        </CCollapse>
      </CCol>
    </CRow>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import CButton from '@/coreui/components/CButton.vue'
import CCollapse from '@/coreui/components/CCollapse.vue'
import CCard from '@/coreui/components/CCard.vue'
import CCardBody from '@/coreui/components/CCardBody.vue'
import CRow from '@/coreui/components/CRow.vue'
import CCol from '@/coreui/components/CCol.vue'

// example 1
const visible = ref(false)

// example 2
const visibleHorizontal = ref(false)

// example 3
const visibleA = ref(false)
const visibleB = ref(false)

const multiTargets = [
  { key: 'visibleA', label: 'Toggle first element', state: visibleA },
  { key: 'visibleB', label: 'Toggle second element', state: visibleB }
]

const c = [
  'template',
  'CCollapse',
  'CButton',
  'CCard',
  'CCardBody',
  'CRow',
  'CCol',
  'Link',
  'Button',
  'Toggle both elements',
  [
    'Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad',
    'squid. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt',
    'sapiente',
    'ea proident.'
  ],
  [
    "This is some placeholder content for a horizontal collapse. It's hidden by default and",
    'shown when triggered.'
  ],
  (list, extra) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'\n${extra}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [
  c[12]([c[2], c[1], c[3], c[4]], "import { ref } from 'vue'\nconst visible = ref(false)"),
  c[12]([c[2], c[1], c[3], c[4]], "import { ref } from 'vue'\nconst visibleHorizontal = ref(false)"),
  c[12](
    [c[2], c[5], c[6], c[1], c[3], c[4]],
    "import { ref } from 'vue'\nconst visibleA = ref(false)\nconst visibleB = ref(false)"
  )
]

const s = ['', '', '', '']

for (const { key, label } of multiTargets) {
  s[0] += `\n  <${c[2]} color="primary" @click="${key} = !${key}">${label}</${c[2]}>`
  s[1] += `\n  ${c[2]}(color="primary" @click="${key} = !${key}") ${label}`
  s[2] += `\n    <${c[6]} xs="6">\n      <${c[1]} :visible="${key}">\n        <${c[3]} class="mt-3">\n          <${c[4]}>\n            ${c[10][0]}\n            ${c[10][1]}\n            ${c[10][2]} ${c[10][3]}\n          </${c[4]}>\n        </${c[3]}>\n      </${c[1]}>\n    </${c[6]}>`
  s[3] += `\n    ${c[6]}(xs="6")\n      ${c[1]}(:visible="${key}")\n        ${c[3]}.mt-3\n          ${c[4]} ${c[10].join(' ')}`
}

const ex = [
  [
    `  <${c[2]} color="primary" href="#" @click.prevent="visible = !visible">${c[7]}</${c[2]}>
  <${c[2]} color="primary" @click="visible = !visible">${c[8]}</${c[2]}>
  <${c[1]} :visible="visible">
    <${c[3]} class="mt-3">
      <${c[4]}>
        ${c[10][0]}
        ${c[10][1]} ${c[10][2]}
        ${c[10][3]}
      </${c[4]}>
    </${c[3]}>
  </${c[1]}>`,
    `  ${c[2]}(color="primary" href="#" @click.prevent="visible = !visible") ${c[7]}
  ${c[2]}(color="primary" @click="visible = !visible") ${c[8]}
  ${c[1]}(:visible="visible")
    ${c[3]}.mt-3
      ${c[4]} ${c[10].join(' ')}`,
    0
  ],
  [
    `  <${c[2]}
    class="mb-3"
    color="primary"
    aria-expanded="{visible}"
    aria-controls="collapseWidthExample"
    @click="visibleHorizontal = !visibleHorizontal"
    >${c[8]}</${c[2]}
  >
  <div style="min-height: 120px">
    <${c[1]} horizontal :visible="visibleHorizontal">
      <${c[3]} style="width: 300px">
        <${c[4]}>
          ${c[11][0]}
          ${c[11][1]}
        </${c[4]}>
      </${c[3]}>
    </${c[1]}>
  </div>`,
    `  ${c[2]}.mb-3(color="primary" aria-expanded="{visible}" aria-controls="collapseWidthExample" @click="visibleHorizontal = !visibleHorizontal") ${c[8]}
  div(style="min-height: 120px")
    ${c[1]}(horizontal :visible="visibleHorizontal")
      ${c[3]}(style="width: 300px")
        ${c[4]} ${c[11].join(' ')}`,
    1
  ],
  [
    `${s[0].slice(1)}
  <${c[2]}
    color="primary"
    @click="
      () => {
        visibleA = !visibleA
        visibleB = !visibleB
      }
    "
  >
    ${c[9]}
  </${c[2]}>
  <${c[5]}>${s[2]}
  </${c[5]}>`,
    `${s[1].slice(1)}
  ${c[2]}(
    color="primary"
    @click=\`
      () => {
        visibleA = !visibleA
        visibleB = !visibleB
      }
    \`
  ) ${c[9]}
  ${c[5]}${s[3]}`,
    2
  ]
].map(([h, p, i]) => [c[13](h, sc[i]), c[14](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    props: [
      {
        name: 'horizontal',
        type: 'boolean',
        default: 'false',
        desc: '是否改為水平方向展開／收合（以 width 過渡，而非 height）。'
      },
      {
        name: 'visible',
        type: 'boolean',
        default: 'false',
        desc: '是否展開；變更時會觸發展開或收合的過渡動畫。'
      }
    ],
    events: [
      {
        name: 'show',
        desc: '開始展開時觸發。'
      },
      {
        name: 'hide',
        desc: '開始收合時觸發。'
      }
    ]
  }
]
</script>
