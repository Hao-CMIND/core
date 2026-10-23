<template>
  <h2 id="example">Example</h2>
  <h3 id="slides-only">Slides only</h3>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CCarousel>
      <CCarouselItem v-for="item in slides" :key="item.id">
        <img :class="c[4]" :src="item.img" :alt="c[6](item.id)" />
      </CCarouselItem>
    </CCarousel>
  </TestDocCard>
  <h3 id="with-controls">With controls</h3>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CCarousel controls>
      <CCarouselItem v-for="item in slides" :key="item.id">
        <img :class="c[4]" :src="item.img" :alt="c[6](item.id)" />
      </CCarouselItem>
    </CCarousel>
  </TestDocCard>
  <h3 id="with-indicators">With indicators</h3>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CCarousel controls indicators>
      <CCarouselItem v-for="item in slides" :key="item.id">
        <img :class="c[4]" :src="item.img" :alt="c[6](item.id)" />
      </CCarouselItem>
    </CCarousel>
  </TestDocCard>
  <h3 id="with-captions">With captions</h3>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CCarousel controls indicators>
      <CCarouselItem v-for="item in slides" :key="item.id">
        <img :class="c[4]" :src="item.img" :alt="c[6](item.id)" />
        <CCarouselCaption :class="c[5]">
          <h5>{{ c[8](item.order) }}</h5>
          <p>{{ c[9](item.order.toLowerCase()) }}</p>
        </CCarouselCaption>
      </CCarouselItem>
    </CCarousel>
  </TestDocCard>
  <h3 id="crossfade">Crossfade</h3>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CCarousel controls indicators transition="crossfade">
      <CCarouselItem v-for="item in slides" :key="item.id">
        <img :class="c[4]" :src="item.img" :alt="c[6](item.id)" />
      </CCarouselItem>
    </CCarousel>
  </TestDocCard>
  <h2 id="dark-variant">Dark variant</h2>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <CCarousel controls indicators dark>
      <CCarouselItem v-for="item in slides" :key="item.id">
        <img :class="c[4]" :src="item.img" :alt="c[6](item.id)" />
        <CCarouselCaption :class="c[5]">
          <h5>{{ c[8](item.order) }}</h5>
          <p>{{ c[9](item.order.toLowerCase()) }}</p>
        </CCarouselCaption>
      </CCarouselItem>
    </CCarousel>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import vueImg from '@/assets/vue.jpg'
import reactImg from '@/assets/react.jpg'
import angularImg from '@/assets/angular.jpg'
import CCarousel from '@/coreui/components/CCarousel.vue'
import CCarouselItem from '@/coreui/components/CCarouselItem.vue'
import CCarouselCaption from '@/coreui/components/CCarouselCaption.vue'

const slides = [
  { id: 1, name: 'vue', img: vueImg, order: 'First' },
  { id: 2, name: 'react', img: reactImg, order: 'Second' },
  { id: 3, name: 'angular', img: angularImg, order: 'Third' }
]

const c = [
  'template',
  'CCarousel',
  'CCarouselItem',
  'CCarouselCaption',
  'd-block w-100',
  'd-none d-md-block',
  (id) => `slide ${id}`,
  (name) => `/assets/img/${name}.jpg`,
  (order) => `${order} slide label`,
  (order) => `Some representative placeholder content for the ${order} slide.`,
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [
  c[10]([c[1], c[2]]),
  c[10]([c[1], c[2], c[3]]),
  c[10]([c[1], c[3], c[2]])
]

const s = Array(4).fill('')

for (const { id, name, order } of slides) {
  const imgH = `      <img class="${c[4]}" src="${c[7](name)}" alt="${c[6](id)}" />`
  const imgP = `      img.${c[4].replace(' ', '.')}(src="${c[7](name)}" alt="${c[6](id)}")`
  const lower = order.toLowerCase()

  s[0] += `\n    <${c[2]}>\n${imgH}\n    </${c[2]}>`
  s[1] += `\n    ${c[2]}\n${imgP}`

  s[2] += `\n    <${c[2]}>\n${imgH}\n      <${c[3]} class="${c[5]}">\n        <h5>${c[8](order)}</h5>\n        <p>${c[9](lower)}</p>\n      </${c[3]}>\n    </${c[2]}>`
  s[3] += `\n    ${c[2]}\n${imgP}\n      ${c[3]}.${c[5].replace(' ', '.')}\n        h5 ${c[8](order)}\n        p ${c[9](lower)}`
}

const ex = [
  ['', '', 0, 0],
  [' controls', '(controls)', 0, 0],
  [' controls indicators', '(controls indicators)', 0, 0],
  [' controls indicators', '(controls indicators)', 2, 1],
  [' controls indicators transition="crossfade"', '(controls indicators transition="crossfade")', 0, 0],
  [' controls indicators dark', '(controls indicators dark)', 2, 2]
].map(([hAttr, pAttr, sIdx, scIdx]) => [
  c[11](`  <${c[1]}${hAttr}>${s[sIdx]}\n  </${c[1]}>`, sc[scIdx]),
  c[12](`  ${c[1]}${pAttr}${s[sIdx + 1]}`, sc[scIdx])
])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    props: [
      { name: 'controls', type: 'boolean', default: 'false', desc: '是否顯示上一張／下一張控制按鈕。' },
      { name: 'dark', type: 'boolean', default: 'false', desc: '是否套用深色主題（data-theme="dark"），用於控制按鈕、指示器與說明文字。' },
      { name: 'index', type: 'number', default: '0', desc: '初始顯示的投影片索引（從 0 開始）；僅在元件建立時讀取，之後變更不會切換投影片。' },
      { name: 'indicators', type: 'boolean', default: 'false', desc: '是否顯示底部的投影片指示器。' },
      {
        name: 'interval',
        type: 'number | boolean',
        default: '5000',
        desc: '自動切換的間隔毫秒數；傳入 false 則不自動切換。個別 CCarouselItem 的 interval 可覆寫此值。'
      },
      {
        name: 'pause',
        type: "'hover' | boolean",
        default: "'hover'",
        desc: '為真值時，滑鼠移入輪播會暫停自動切換，移出後恢復；設為 false 則不暫停。'
      },
      {
        name: 'transition',
        type: "'slide' | 'crossfade'",
        default: "'slide'",
        desc: '切換動畫：slide 為滑動，crossfade 為淡入淡出。'
      },
      { name: 'touch', type: 'boolean', default: 'true', desc: '是否支援在觸控裝置上以左右滑動切換投影片。' },
      {
        name: 'wrap',
        type: 'boolean',
        default: 'true',
        desc: '自動切換到最後一張後是否繼續循環；設為 false 時自動切換會停在最後一張（手動按鈕與指示器仍可循環）。'
      }
    ],
    events: [
      {
        name: 'slide',
        args: '(index: number, direction: string)',
        desc: '切換動畫開始時觸發；direction 為 next 或 prev。'
      },
      {
        name: 'slid',
        args: '(index: number, direction: string)',
        desc: '切換動畫結束時觸發；direction 為 next 或 prev。'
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
        desc: '是否為目前顯示的投影片；由 CCarousel 依目前索引自動設定，手動設定會被覆寫。'
      },
      {
        name: 'direction',
        type: "'next' | 'prev'",
        default: "'next'",
        desc: '切換方向；由 CCarousel 自動設定，手動設定會被覆寫。'
      },
      {
        name: 'interval',
        type: 'number | boolean',
        default: 'false',
        desc: '此投影片顯示的自動切換間隔毫秒數；未設定（false）時沿用 CCarousel 的 interval。'
      }
    ]
  }
]
</script>
