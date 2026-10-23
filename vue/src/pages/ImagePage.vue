<template>
  <h2 id="responsive-images">Responsive images</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CImage fluid :src="vueImg" />
  </TestDocCard>
  <h2 id="image-thumbnails">Image thumbnails</h2>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CImage rounded thumbnail :src="vueImg" width="200" height="200" />
  </TestDocCard>
  <h2 id="aligning-images">Aligning images</h2>
  <TestDocCard
    v-for="(grp, idx) in alignGroups"
    :key="idx"
    :code="ex[idx + 2][0]"
    :pug-code="ex[idx + 2][1]"
  >
    <div :class="grp.cls">
      <CImage
        v-for="al in grp.aligns"
        :key="al"
        :align="al || undefined"
        rounded
        :src="vueImg"
        width="200"
        height="200"
      />
    </div>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import vueImg from '@/assets/vue.jpg'
import CImage from '@/coreui/components/CImage.vue'

const alignGroups = [
  { cls: 'clearfix', aligns: ['start', 'end'] },
  { cls: 'clearfix', aligns: ['center'] },
  { cls: 'text-center', aligns: [''] }
]

const c = [
  'template',
  'CImage',
  '/assets/img/vue.jpg',
  'rounded',
  'src="/assets/img/vue400.jpg" width="200" height="200"',
  (attr) => `<${c[1]} ${attr} ${c[4]} />`,
  (attr) => `${c[1]}(${attr} ${c[4]})`,
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [c[7]([c[1]])]
const s = Array(6).fill('')

alignGroups.forEach(({ cls, aligns }, idx) => {
  let h = ''
  let p = ''
  for (const al of aligns) {
    const attr = `${al ? `align="${al}" ` : ''}${c[3]}`
    h += `\n    ${c[5](attr)}`
    p += `\n    ${c[6](attr)}`
  }
  s[idx * 2] = `  <div class="${cls}">${h}\n  </div>`
  s[idx * 2 + 1] = `  div.${cls}${p}`
})

const ex = [
  [`  <${c[1]} fluid src="${c[2]}" />`, `  ${c[1]}(fluid src="${c[2]}")`, 0],
  [`  ${c[5](`${c[3]} thumbnail`)}`, `  ${c[6](`${c[3]} thumbnail`)}`, 0],
  [s[0], s[1], 0],
  [s[2], s[3], 0],
  [s[4], s[5], 0]
].map(([h, p, i]) => [c[8](h, sc[i]), c[9](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    props: [
      { name: 'align', type: "'start' | 'center' | 'end'", desc: '圖片對齊：start、end 套用 float-start／float-end，center 套用 d-block mx-auto。' },
      { name: 'fluid', type: 'boolean', default: 'false', desc: '套用 img-fluid，圖片寬度自動縮放不超出父層。' },
      { name: c[3], type: 'boolean', default: 'false', desc: '套用 rounded，圖片加上圓角。' },
      { name: 'thumbnail', type: 'boolean', default: 'false', desc: '套用 img-thumbnail，顯示縮圖外框樣式。' }
    ]
  }
]
</script>
