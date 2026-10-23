<template>
  <h2 id="example">Example</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <div class="d-flex justify-content-around">
      <CCard :style="c[9]">
        <CCardImage orientation="top" :src="vueImg" />
        <CCardBody>
          <CCardTitle>{{ c[10] }}</CCardTitle>
          <CCardText>{{ c[11] }}</CCardText>
          <CButton color="primary" href="#">{{ c[12] }}</CButton>
        </CCardBody>
      </CCard>
      <CCard :style="c[9]">
        <CCardImage
          as="svg"
          orientation="top"
          width="100%"
          height="162"
          role="img"
          :aria-label="c[13]"
          preserveAspectRatio="xMidYMid slice"
          focusable="false"
        >
          <title>{{ c[13] }}</title><rect width="100%" height="100%" fill="#868e96"></rect>
        </CCardImage>
        <CCardBody>
          <CCardTitle v-c-placeholder="{ animation: 'glow', xs: 7 }">
            <CPlaceholder :xs="6" />
          </CCardTitle>
          <CCardText v-c-placeholder="{ animation: 'glow' }">
            <CPlaceholder v-for="(x, i) in cardXs" :key="i" :xs="x" />
          </CCardText>
          <CButton
            v-c-placeholder="{ xs: 6 }"
            color="primary"
            aria-hidden="true"
            disabled
            href="#"
            tabindex="-1"
          ></CButton>
        </CCardBody>
      </CCard>
    </div>
  </TestDocCard>
  <h2 id="how-it-works">How it works</h2>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <p aria-hidden="true">
      <CPlaceholder :xs="6" />
    </p>
    <CButton
      v-c-placeholder="{ xs: 4 }"
      color="primary"
      aria-hidden="true"
      disabled
      href="#"
      tabindex="-1"
    ></CButton>
  </TestDocCard>
  <h3 id="width">Width</h3>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CPlaceholder :xs="6" />
    <CPlaceholder class="w-75" />
    <CPlaceholder style="width: 30%" />
  </TestDocCard>
  <h3 id="color">Color</h3>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CPlaceholder :xs="12" />

    <CPlaceholder v-for="color in colors" :key="color" :color="color" :xs="12" />
  </TestDocCard>
  <h3 id="sizing">Sizing</h3>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CPlaceholder v-for="(sz, i) in sizes" :key="i" :xs="12" :size="sz" />
  </TestDocCard>
  <h3 id="animation">Animation</h3>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <CPlaceholder v-for="anim in anims" :key="anim" as="p" :animation="anim">
      <CPlaceholder :xs="12" />
    </CPlaceholder>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import vueImg from '@/assets/vue.jpg'
import CCard from '@/coreui/components/CCard.vue'
import CCardImage from '@/coreui/components/CCardImage.vue'
import CCardBody from '@/coreui/components/CCardBody.vue'
import CCardTitle from '@/coreui/components/CCardTitle.vue'
import CCardText from '@/coreui/components/CCardText.vue'
import CButton from '@/coreui/components/CButton.vue'
import CPlaceholder from '@/coreui/components/CPlaceholder.vue'
import { vCPlaceholder } from '@/coreui/directives/vcPlaceholder.js'

const cardXs = [7, 4, 4, 6, 8]
const colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']
const sizes = ['lg', undefined, 'sm', 'xs']
const anims = ['glow', 'wave']

const c = [
  'template',
  'CCard',
  'CCardImage',
  'CCardBody',
  'CCardTitle',
  'CCardText',
  'CButton',
  'CPlaceholder',
  'v-c-placeholder',
  'width: 18rem',
  'Card title',
  "Some quick example text to build on the card title and make up the bulk of the card's content.",
  'Go somewhere',
  'Placeholder',
  (xs, pad) => {
    const p = ' '.repeat(pad)
    return `${p}<${c[6]}\n${p}  ${c[8]}="{ xs: ${xs} }"\n${p}  color="primary"\n${p}  aria-hidden="true"\n${p}  disabled\n${p}  href="#"\n${p}  tabindex="-1"\n${p}></${c[6]}>`
  },
  (xs, pad) =>
    `${' '.repeat(pad)}${c[6]}(${c[8]}="{ xs: ${xs} }" color="primary" aria-hidden="true" disabled href="#" tabindex="-1")`,
  (list, multiline = false) =>
    `<script setup>\nimport {${multiline ? `\n  ${list.join(',\n  ')},\n` : ` ${list.join(', ')} `}} from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [c[16](c.slice(1, 8), true), c[16]([c[7], c[6]]), c[16]([c[7]])]
const s = Array(8).fill('')

for (const x of cardXs) {
  s[0] += `\n          <${c[7]} :xs="${x}" />`
  s[1] += `\n          ${c[7]}(:xs="${x}")`
}

for (const color of colors) {
  s[2] += `\n  <${c[7]} color="${color}" :xs="12" />`
  s[3] += `\n  ${c[7]}(color="${color}" :xs="12")`
}

for (const sz of sizes) {
  const attr = sz ? ` size="${sz}"` : ''
  s[4] += `\n  <${c[7]} :xs="12"${attr} />`
  s[5] += `\n  ${c[7]}(:xs="12"${attr})`
}

for (const anim of anims) {
  s[6] += `\n  <${c[7]} as="p" animation="${anim}">\n    <${c[7]} :xs="12" />\n  </${c[7]}>`
  s[7] += `\n  ${c[7]}(as="p" animation="${anim}")\n    ${c[7]}(:xs="12")`
}

const ex = [
  [
    `  <div class="d-flex justify-content-around">
    <${c[1]} style="${c[9]}">
      <${c[2]} orientation="top" src="/assets/img/vue.jpg" />
      <${c[3]}>
        <${c[4]}>${c[10]}</${c[4]}>
        <${c[5]}>
          Some quick example text to build on the card title and make up the bulk of the card's
          content.
        </${c[5]}>
        <${c[6]} color="primary" href="#">${c[12]}</${c[6]}>
      </${c[3]}>
    </${c[1]}>
    <${c[1]} style="${c[9]}">
      <${c[2]}
        as="svg"
        orientation="top"
        width="100%"
        height="162"
        role="img"
        aria-label="${c[13]}"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
      >
        <title>${c[13]}</title><rect width="100%" height="100%" fill="#868e96"></rect>
      </${c[2]}>
      <${c[3]}>
        <${c[4]} ${c[8]}="{ animation: 'glow', xs: 7 }">
          <${c[7]} :xs="6" />
        </${c[4]}>
        <${c[5]} ${c[8]}="{ animation: 'glow' }">${s[0]}
        </${c[5]}>
${c[14](6, 8)}
      </${c[3]}>
    </${c[1]}>
  </div>`,
    `  div.d-flex.justify-content-around
    ${c[1]}(style="${c[9]}")
      ${c[2]}(orientation="top" src="/assets/img/vue.jpg")
      ${c[3]}
        ${c[4]} ${c[10]}
        ${c[5]} ${c[11]}
        ${c[6]}(color="primary" href="#") ${c[12]}
    ${c[1]}(style="${c[9]}")
      ${c[2]}(as="svg" orientation="top" width="100%" height="162" role="img" aria-label="${c[13]}" preserveAspectRatio="xMidYMid slice" focusable="false")
        title ${c[13]}
        rect(width="100%" height="100%" fill="#868e96")
      ${c[3]}
        ${c[4]}(${c[8]}="{ animation: 'glow', xs: 7 }")
          ${c[7]}(:xs="6")
        ${c[5]}(${c[8]}="{ animation: 'glow' }")${s[1]}
${c[15](6, 8)}`,
    0
  ],
  [
    `  <p aria-hidden="true">
    <${c[7]} :xs="6" />
  </p>
${c[14](4, 2)}`,
    `  p(aria-hidden="true")
    ${c[7]}(:xs="6")
${c[15](4, 2)}`,
    1
  ],
  [
    `  <${c[7]} :xs="6" />
  <${c[7]} class="w-75" />
  <${c[7]} style="width: 30%" />`,
    `  ${c[7]}(:xs="6")
  ${c[7]}.w-75
  ${c[7]}(style="width: 30%")`,
    2
  ],
  [`  <${c[7]} :xs="12" />\n${s[2]}`, `  ${c[7]}(:xs="12")${s[3]}`, 2],
  [s[4].slice(1), s[5].slice(1), 2],
  [s[6].slice(1), s[7].slice(1), 2]
].map(([h, p, i]) => [c[17](h, sc[i]), c[18](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[7],
    note: '斷點屬性（xs ~ xxl）只在元件建立時讀取一次，之後變更不會更新 class。',
    props: [
      { name: 'animation', type: "'glow' | 'wave'", desc: '載入動畫：glow 為淡入淡出、wave 為波浪掃過；設定後以 .placeholder-{animation} 取代 .placeholder。' },
      { name: 'as', type: 'string', default: "'span'", desc: '渲染的 HTML 標籤。' },
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        desc: '背景顏色，加上 .bg-{color}。'
      },
      { name: 'size', type: "'xs' | 'sm' | 'lg'", desc: '高度大小，加上 .placeholder-{size}。' },
      { name: 'xs', type: 'number', desc: '所有螢幕寬度的欄寬（1 ~ 12），加上 .col-{n}。' },
      { name: 'sm', type: 'number', desc: 'sm 斷點以上的欄寬，加上 .col-sm-{n}。' },
      { name: 'md', type: 'number', desc: 'md 斷點以上的欄寬，加上 .col-md-{n}。' },
      { name: 'lg', type: 'number', desc: 'lg 斷點以上的欄寬，加上 .col-lg-{n}。' },
      { name: 'xl', type: 'number', desc: 'xl 斷點以上的欄寬，加上 .col-xl-{n}。' },
      { name: 'xxl', type: 'number', desc: 'xxl 斷點以上的欄寬，加上 .col-xxl-{n}。' }
    ]
  },
  {
    name: c[8],
    note: '加在任何元素上，把元素變成載入佔位樣式（只會加減 class，不改內容）；未使用 arg 與修飾符。指令值變更時會更新 class，元素卸載時會移除它加上的 class。',
    props: [
      {
        name: 'value',
        type: "{ animation?: 'glow' | 'wave', xs?: number }",
        desc: '指令設定物件，可省略。animation 為 glow 或 wave 時加上 .placeholder-{animation}，否則加上 .placeholder；xs 為 1 ~ 12 的整數時再加上 .col-{xs}，其他值會被忽略。'
      }
    ]
  }
]
</script>
