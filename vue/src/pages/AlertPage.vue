<template>
  <h2 id="examples">Examples</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CAlert v-for="color in colors" :key="color" :color="color">
      {{ c[15](color) }}
    </CAlert>
  </TestDocCard>
  <h3 id="live-example">Live example</h3>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CAlert
      color="primary"
      :visible="liveExampleVisible"
      dismissible
      @close="
        () => {
          liveExampleVisible = false
        }
      "
      >{{ c[15](colors[0]) }}</CAlert
    >
    <CButton
      color="primary"
      @click="
        () => {
          liveExampleVisible = true
        }
      "
      >{{ c[6] }}</CButton
    >
  </TestDocCard>
  <h3 id="link-color">Link color</h3>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CAlert v-for="color in colors" :key="color" :color="color">
      {{ c[17](color) }}<CAlertLink href="#">{{ c[7] }}</CAlertLink
      >{{ c[8] }}
    </CAlert>
  </TestDocCard>
  <h3 id="additional-content">Additional content</h3>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CAlert color="success">
      <CAlertHeading>{{ c[9] }}</CAlertHeading>

      <p>{{ c[10] }}</p>
      <hr />
      <p class="mb-0">{{ c[11] }}</p>
    </CAlert>
  </TestDocCard>
  <h3 id="icons">Icons</h3>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CAlert color="primary" class="d-flex align-items-center">
      <svg class="flex-shrink-0 me-2" width="24" height="24" viewBox="0 0 512 512">
        <rect
          v-for="(r, idx) in svgRects"
          :key="idx"
          width="32"
          :height="r.height"
          x="240"
          :y="r.y"
          :fill="c[12]"
          class="ci-primary"
        ></rect>
        <path :fill="c[12]" :d="c[13]" class="ci-primary"></path>
      </svg>

      <div>{{ c[18]('') }}</div>
    </CAlert>
  </TestDocCard>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <CAlert
      v-for="item in iconAlerts"
      :key="item.color"
      :color="item.color"
      class="d-flex align-items-center"
    >
      <CIcon :icon="item.icon" class="flex-shrink-0 me-2" width="24" height="24" />
      <div>{{ c[18](item.label) }}</div>
    </CAlert>
  </TestDocCard>
  <h3 id="solid">Solid</h3>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <CAlert
      v-for="color in colors"
      :key="color"
      :color="color"
      variant="solid"
      :class="color === 'light' ? 'text-high-emphasis' : undefined"
    >
      {{ c[16](color) }}
    </CAlert>
  </TestDocCard>
  <h3 id="dismissing">Dismissing</h3>
  <TestDocCard :code="ex[7][0]" :pug-code="ex[7][1]">
    <CAlert color="warning" dismissible @close="message">
      <strong>{{ c[14][0] }}</strong> {{ c[14][1] }}
    </CAlert>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import { cilBurn, cilCheckCircle, cilInfo, cilWarning } from '@coreui/icons'
import CAlert from '@/coreui/components/CAlert.vue'
import CButton from '@/coreui/components/CButton.vue'
import CAlertLink from '@/coreui/components/CAlertLink.vue'
import CAlertHeading from '@/coreui/components/CAlertHeading.vue'
import CIcon from '@/coreui/components/CIcon.vue'

const colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']

const svgRects = [
  { height: 176, y: 176 },
  { height: 32, y: 384 }
]

const iconAlerts = [
  { color: 'primary', icon: cilInfo, iconName: 'cilInfo', label: '' },
  { color: 'success', icon: cilCheckCircle, iconName: 'cilCheckCircle', label: ' success' },
  { color: 'warning', icon: cilWarning, iconName: 'cilWarning', label: ' warning' },
  { color: 'danger', icon: cilBurn, iconName: 'cilBurn', label: ' danger' }
]

const c = [
  'template',
  'CAlert',
  'CButton',
  'CAlertLink',
  'CAlertHeading',
  'CIcon',
  'Show live alert',
  'an example link',
  '. Give it a click if you like.',
  'Well done!',
  'Aww yeah, you successfully read this important alert message. This example text is going to run a bit longer so that you can see how spacing within an alert works with this kind of content.',
  'Whenever you need to, be sure to use margin utilities to keep things nice and tidy.',
  'var(--ci-primary-color, currentColor)',
  'M274.014,16H237.986L16,445.174V496H496V445.174ZM464,464H48V452.959L256,50.826,464,452.959Z',
  [
    'Go right ahead',
    'and click that dismiss over there on the right.',
    '👋 Well, hi there! Thanks for dismissing me.'
  ],
  (color) => `A simple ${color} alert—check it out!`,
  (color) => `A simple solid ${color} alert—check it out!`,
  (color) => `A simple ${color} alert with `,
  (label) => `An example${label} alert with an icon`,
  (list, extra = '') =>
    `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'${extra ? `\n${extra}` : ''}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

// example 2
const liveExampleVisible = ref(false)

// example 8
const message = () => {
  alert(c[14][2])
}

const sc = [
  c[19]([c[1]]),
  c[19]([c[1], c[2]], "import { ref } from 'vue'\nconst liveExampleVisible = ref(false)"),
  c[19]([c[1], c[3]]),
  c[19]([c[1], c[4]]),
  c[19](
    [c[1]],
    `import { ${c[5]} } from '@coreui/icons-vue'\nimport { cilBurn, cilCheckCircle, cilInfo, cilWarning } from '@coreui/icons'`
  ),
  c[19]([c[1]], `const message = () => {\n  alert('${c[14][2]}')\n}`)
]

const s = Array(10).fill('')

for (const color of colors) {
  s[0] += `\n  <${c[1]} color="${color}">${c[15](color)}</${c[1]}>`
  s[1] += `\n  ${c[1]}(color="${color}") ${c[15](color)}`

  s[2] += `\n  <${c[1]} color="${color}">\n    ${c[17](color)}<${c[3]} href="#">${c[7]}</${c[3]}>${c[8]}\n  </${c[1]}>`
  s[3] += `\n  ${c[1]}(color="${color}") ${c[17](color)}\n    ${c[3]}(href="#") ${c[7]}\n    | ${c[8]}`

  const solidText = c[16](color)
  if (color === 'light') {
    s[4] += `\n  <${c[1]} color="${color}" variant="solid" class="text-high-emphasis"\n    >${solidText}</${c[1]}\n  >`
    s[5] += `\n  ${c[1]}.text-high-emphasis(color="${color}" variant="solid") ${solidText}`
  } else {
    s[4] += `\n  <${c[1]} color="${color}" variant="solid">${solidText}</${c[1]}>`
    s[5] += `\n  ${c[1]}(color="${color}" variant="solid") ${solidText}`
  }
}

for (const r of svgRects) {
  s[6] += `\n      <rect\n        width="32"\n        height="${r.height}"\n        x="240"\n        y="${r.y}"\n        fill="${c[12]}"\n        class="ci-primary"\n      ></rect>`
  s[7] += `\n      rect.ci-primary(width="32" height="${r.height}" x="240" y="${r.y}" fill="${c[12]}")`
}

for (const item of iconAlerts) {
  s[8] += `\n  <${c[1]} color="${item.color}" class="d-flex align-items-center">\n    <${c[5]} :icon="${item.iconName}" class="flex-shrink-0 me-2" width="24" height="24" />\n    <div>${c[18](item.label)}</div>\n  </${c[1]}>`
  s[9] += `\n  ${c[1]}.d-flex.align-items-center(color="${item.color}")\n    ${c[5]}.flex-shrink-0.me-2(:icon="${item.iconName}" width="24" height="24")\n    div ${c[18](item.label)}`
}

const ex = [
  [s[0].slice(1), s[1].slice(1), 0],
  [
    `  <${c[1]}
    color="primary"
    :visible="liveExampleVisible"
    dismissible
    @close="
      () => {
        liveExampleVisible = false
      }
    "
    >${c[15](colors[0])}</${c[1]}
  >
  <${c[2]}
    color="primary"
    @click="
      () => {
        liveExampleVisible = true
      }
    "
    >${c[6]}</${c[2]}
  >`,
    `  ${c[1]}(
    color="primary"
    :visible="liveExampleVisible"
    dismissible
    @close=\`
      () => {
        liveExampleVisible = false
      }
    \`
  ) ${c[15](colors[0])}
  ${c[2]}(
    color="primary"
    @click=\`
      () => {
        liveExampleVisible = true
      }
    \`
  ) ${c[6]}`,
    1
  ],
  [s[2].slice(1), s[3].slice(1), 2],
  [
    `  <${c[1]} color="success">
    <${c[4]}>${c[9]}</${c[4]}>

    <p>
      ${c[10]}
    </p>
    <hr />
    <p class="mb-0">
      ${c[11]}
    </p>
  </${c[1]}>`,
    `  ${c[1]}(color="success")
    ${c[4]} ${c[9]}
    p ${c[10]}
    hr
    p.mb-0 ${c[11]}`,
    3
  ],
  [
    `  <${c[1]} color="primary" class="d-flex align-items-center">
    <svg class="flex-shrink-0 me-2" width="24" height="24" viewBox="0 0 512 512">${s[6]}
      <path
        fill="${c[12]}"
        d="${c[13]}"
        class="ci-primary"
      ></path>
    </svg>

    <div>${c[18]('')}</div>
  </${c[1]}>`,
    `  ${c[1]}.d-flex.align-items-center(color="primary")
    svg.flex-shrink-0.me-2(width="24" height="24" viewBox="0 0 512 512")${s[7]}
      path.ci-primary(fill="${c[12]}" d="${c[13]}")
    div ${c[18]('')}`,
    0
  ],
  [s[8].slice(1), s[9].slice(1), 4],
  [s[4].slice(1), s[5].slice(1), 0],
  [
    `  <${c[1]} color="warning" dismissible @close="message">
    <strong>${c[14][0]}</strong> ${c[14][1]}
  </${c[1]}>`,
    `  ${c[1]}(color="warning" dismissible @close="message")
    strong ${c[14][0]}
    |  ${c[14][1]}`,
    5
  ]
].map(([h, p, i]) => [c[20](h, sc[i]), c[21](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    note: '設定 inheritAttrs: false：class、id 等屬性不會落在根節點（Transition），而是合併到實際渲染的 <div role="alert"> 上（class 與內建樣式合併，其餘屬性可覆寫 role）。',
    props: [
      { name: 'ariaCloseLabel', type: 'string', default: "'Close'", desc: '關閉按鈕（dismissible 時顯示）的 aria-label。' },
      { name: 'color', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'", desc: '提示顏色，套用 alert-{color}；variant 為 solid 時改套用 bg-{color} text-white border-0。' },
      { name: 'dismissible', type: 'boolean', default: 'false', desc: '是否顯示關閉按鈕；點擊後會觸發 close 並隱藏提示。' },
      { name: 'transition', type: 'boolean', default: 'true', desc: '是否加上 fade 淡入淡出樣式。' },
      { name: 'variant', type: "'solid'", desc: '設為 solid 時使用實心背景樣式（需搭配 color）。' },
      { name: 'visible', type: 'boolean', default: 'true', desc: '是否顯示提示；父層變更此值時會同步顯示狀態（點擊關閉按鈕只會改變內部狀態，不會回寫父層）。' }
    ],
    events: [
      { name: 'close', desc: '點擊關閉按鈕時觸發，隨後提示開始隱藏。' },
      { name: 'closed', desc: '隱藏的過渡動畫結束後觸發。' }
    ]
  },
  {
    name: c[4],
    props: [
      { name: 'as', type: 'string', default: "'h4'", desc: '渲染的 HTML 標籤，會加上 alert-heading 樣式。' }
    ]
  }
]
</script>
