<template>
  <h2 id="example">Example</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CCard style="width: 18rem">
      <CCardImage orientation="top" :src="vueImg" />
      <CCardBody>
        <CCardTitle>{{ c[21] }}</CCardTitle>
        <CCardText>{{ c[24] }}</CCardText>
        <CButton color="primary" href="#">{{ c[28] }}</CButton>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <h2 id="content-types">Content types</h2>
  <h3 id="body">Body</h3>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CCard>
      <CCardBody> {{ c[26] }} </CCardBody>
    </CCard>
  </TestDocCard>
  <h3 id="titles-text-and-links">Titles, text, and links</h3>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CCard style="width: 18rem">
      <CCardBody>
        <CCardTitle>{{ c[21] }}</CCardTitle>
        <CCardSubtitle class="mb-2 text-body-secondary">{{ c[22] }}</CCardSubtitle>
        <CCardText>{{ c[24] }}</CCardText>
        <CCardLink v-for="link in [c[29], c[30]]" :key="link" href="#">{{ link }}</CCardLink>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <h3 id="images">Images</h3>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CCard style="width: 18rem">
      <CCardImage orientation="top" :src="vueImg" />
      <CCardBody>
        <CCardText>{{ c[24] }}</CCardText>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <h3 id="list-groups">List groups</h3>
  <TestDocCard v-for="( idx) in [4, 5, 6]" :key="idx" :code="ex[idx][0]" :pug-code="ex[idx][1]">
    <CCard style="width: 18rem">
      <CCardHeader v-if="idx === 5">{{ c[31] }}</CCardHeader>
      <CListGroup flush>
        <CListGroupItem v-for="item in listItems" :key="item">{{ item }}</CListGroupItem>
      </CListGroup>
      <CCardFooter v-if="idx === 6">{{ c[32] }}</CCardFooter>
    </CCard>
  </TestDocCard>
  <h3 id="kitchen-sink">Kitchen sink</h3>
  <TestDocCard :code="ex[7][0]" :pug-code="ex[7][1]">
    <CCard style="width: 18rem">
      <CCardImage orientation="top" :src="vueImg" />
      <CCardBody>
        <CCardTitle>{{ c[21] }}</CCardTitle>
        <CCardText>{{ c[24] }}</CCardText>
      </CCardBody>
      <CListGroup flush>
        <CListGroupItem v-for="item in listItems" :key="item">{{ item }}</CListGroupItem>
      </CListGroup>
      <CCardBody>
        <CCardLink v-for="link in [c[29], c[30]]" :key="link" href="#">{{ link }}</CCardLink>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <h3 id="header-and-footer">Header and footer</h3>
  <TestDocCard v-for="item in headerExamples" :key="item.idx" :code="ex[item.idx][0]" :pug-code="ex[item.idx][1]">
    <CCard>
      <CCardHeader :as="item.as">{{ c[31] }}</CCardHeader>
      <CCardBody>
        <CCardTitle>{{ c[23] }}</CCardTitle>
        <CCardText>{{ c[25] }}</CCardText>
        <CButton color="primary" href="#">{{ c[28] }}</CButton>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <TestDocCard :code="ex[10][0]" :pug-code="ex[10][1]">
    <CCard>
      <CCardHeader>{{ c[33] }}</CCardHeader>
      <CCardBody>
        <blockquote class="blockquote mb-0">
          <p>{{ c[34] }}</p>
          <footer class="blockquote-footer">
            {{ c[35] }}<cite :title="c[36]">{{ c[36] }}</cite>
          </footer>
        </blockquote>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <TestDocCard :code="ex[11][0]" :pug-code="ex[11][1]">
    <CCard class="text-center">
      <CCardHeader>{{ c[31] }}</CCardHeader>
      <CCardBody>
        <CCardTitle>{{ c[23] }}</CCardTitle>
        <CCardText>{{ c[25] }}</CCardText>
        <CButton color="primary" href="#">{{ c[28] }}</CButton>
      </CCardBody>
      <CCardFooter class="text-body-secondary">{{ c[37] }}</CCardFooter>
    </CCard>
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <h3 id="using-grid-markup">Using grid markup</h3>
  <TestDocCard :code="ex[12][0]" :pug-code="ex[12][1]">
    <CRow>
      <CCol v-for="n in 2" :key="n" :sm="6">
        <CCard>
          <CCardBody>
            <CCardTitle>{{ c[23] }}</CCardTitle>
            <CCardText>{{ c[25] }}</CCardText>
            <CButton color="primary" href="#">{{ c[28] }}</CButton>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  </TestDocCard>
  <h3 id="using-utilities">Using utilities</h3>
  <TestDocCard :code="ex[13][0]" :pug-code="ex[13][1]">
    <CCard v-for="w in ['w-75', 'w-50']" :key="w" :class="w">
      <CCardBody>
        <CCardTitle>{{ c[21] }}</CCardTitle>
        <CCardText>{{ c[25] }}</CCardText>
        <CButton color="primary" href="#">{{ c[28] }}</CButton>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <h3 id="using-custom-css">Using custom CSS</h3>
  <TestDocCard :code="ex[14][0]" :pug-code="ex[14][1]">
    <CCard style="width: 18rem">
      <CCardBody>
        <CCardTitle>{{ c[23] }}</CCardTitle>
        <CCardText>{{ c[25] }}</CCardText>
        <CButton color="primary" href="#">{{ c[28] }}</CButton>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <h2 id="text-alignment">Text alignment</h2>
  <TestDocCard :code="ex[15][0]" :pug-code="ex[15][1]">
    <CCard v-for="(cls, idx) in [undefined, 'text-center', 'text-end']" :key="idx" :class="cls" style="width: 18rem">
      <CCardBody>
        <CCardTitle>{{ c[23] }}</CCardTitle>
        <CCardText>{{ c[25] }}</CCardText>
        <CButton color="primary" href="#">{{ c[28] }}</CButton>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <h2 id="navigation">Navigation</h2>
  <TestDocCard v-for="nav in navVariants" :key="nav.variant" :code="ex[nav.idx][0]" :pug-code="ex[nav.idx][1]">
    <CCard class="text-center">
      <CCardHeader>
        <CNav :variant="nav.variant" :class="`card-header-${nav.variant}`">
          <CNavItem v-for="item in navItems" :key="item.text">
            <CNavLink href="#" :active="item.active" :disabled="item.disabled"> {{ item.text }} </CNavLink>
          </CNavItem>
        </CNav>
      </CCardHeader>
      <CCardBody>
        <CCardTitle>{{ c[23] }}</CCardTitle>
        <CCardText>{{ c[25] }}</CCardText>
        <CButton color="primary" href="#">{{ c[28] }}</CButton>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <h2 id="images-2">Images</h2>
  <h3 id="image-caps">Image caps</h3>
  <TestDocCard :code="ex[18][0]" :pug-code="ex[18][1]">
    <CCard v-for="pos in ['top', 'bottom']" :key="pos" class="mb-3">
      <CCardImage v-if="pos === 'top'" orientation="top" :src="vueImg" />
      <CCardBody>
        <CCardTitle>{{ c[21] }}</CCardTitle>
        <CCardText>{{ c[27][0] }}</CCardText>
        <CCardText><small class="text-body-secondary">{{ c[38] }}</small></CCardText>
      </CCardBody>
      <CCardImage v-if="pos === 'bottom'" orientation="bottom" :src="vueImg" />
    </CCard>
  </TestDocCard>
  <h3 id="image-overlays">Image overlays</h3>
  <TestDocCard :code="ex[19][0]" :pug-code="ex[19][1]">
    <CCard class="mb-3 bg-dark text-white">
      <CCardImage :src="vueImg" />
      <CCardImageOverlay>
        <CCardTitle>{{ c[21] }}</CCardTitle>
        <CCardText>{{ c[27][0] }}</CCardText>
        <CCardText>{{ c[38] }}</CCardText>
      </CCardImageOverlay>
    </CCard>
  </TestDocCard>
  <h2 id="horizontal">Horizontal</h2>
  <TestDocCard :code="ex[20][0]" :pug-code="ex[20][1]">
    <CCard class="mb-3" style="max-width: 540px">
      <CRow class="g-0">
        <CCol :md="4">
          <CImage class="rounded-start" fluid :src="vueImg" />
        </CCol>
        <CCol :md="8">
          <CCardBody>
            <CCardTitle>{{ c[21] }}</CCardTitle>
            <CCardText>{{ c[27][0] }}</CCardText>
            <CCardText><small class="text-body-secondary">{{ c[38] }}</small></CCardText>
          </CCardBody>
        </CCol>
      </CRow>
    </CCard>
  </TestDocCard>
  <h2 id="card-styles">Card styles</h2>
  <h3 id="background-and-color">Background and color</h3>
  <TestDocCard :code="ex[21][0]" :pug-code="ex[21][1]">
    <CCard
      v-for="item in bgColors"
      :key="item.color"
      :color="item.color"
      :text-color="item.textColor"
      class="mb-3"
      style="max-width: 18rem"
    >
      <CCardHeader>{{ c[31] }}</CCardHeader>
      <CCardBody>
        <CCardTitle>{{ c[40](item.color) }}</CCardTitle>
        <CCardText>{{ c[24] }}</CCardText>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <TestDocCard :code="ex[22][0]" :pug-code="ex[22][1]">
    <CCard
      v-for="color in colors"
      :key="color"
      :text-bg-color="color"
      class="mb-3"
      style="max-width: 18rem"
    >
      <CCardHeader>{{ c[31] }}</CCardHeader>
      <CCardBody>
        <CCardTitle>{{ c[40](color) }}</CCardTitle>
        <CCardText>{{ c[24] }}</CCardText>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <h3 id="border">Border</h3>
  <TestDocCard :code="ex[23][0]" :pug-code="ex[23][1]">
    <CCard
      v-for="item in borderColors"
      :key="item.color"
      :text-color="item.textColor"
      class="mb-3"
      :class="'border-' + item.color"
      style="max-width: 18rem"
    >
      <CCardHeader>{{ c[31] }}</CCardHeader>
      <CCardBody>
        <CCardTitle>{{ c[40](item.color) }}</CCardTitle>
        <CCardText>{{ c[24] }}</CCardText>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <h3 id="top-border">Top border</h3>
  <TestDocCard :code="ex[24][0]" :pug-code="ex[24][1]">
    <CCard
      v-for="item in borderColors"
      :key="item.color"
      :text-color="item.textColor"
      class="mb-3 border-top-3"
      :class="'border-top-' + item.color"
      style="max-width: 18rem"
    >
      <CCardHeader>{{ c[31] }}</CCardHeader>
      <CCardBody>
        <CCardTitle>{{ c[40](item.color) }}</CCardTitle>
        <CCardText>{{ c[24] }}</CCardText>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <h2 id="card-layout">Card layout</h2>
  <h3 id="card-groups">Card groups</h3>
  <TestDocCard v-for="idx in [25, 26]" :key="idx" :code="ex[idx][0]" :pug-code="ex[idx][1]">
    <CCardGroup>
      <CCard v-for="(txt, i) in c[27]" :key="i">
        <CCardImage orientation="top" :src="vueImg" />
        <CCardBody>
          <CCardTitle>{{ c[21] }}</CCardTitle>
          <CCardText>{{ txt }}</CCardText>
          <CCardText v-if="idx === 25"><small class="text-body-secondary">{{ c[38] }}</small></CCardText>
        </CCardBody>
        <CCardFooter v-if="idx === 26"><small class="text-body-secondary">{{ c[38] }}</small></CCardFooter>
      </CCard>
    </CCardGroup>
  </TestDocCard>
  <h3 id="grid-cards">Grid cards</h3>
  <TestDocCard
    v-for="g in gridExamples"
    :key="g.idx"
    :code="ex[g.idx][0]"
    :pug-code="ex[g.idx][1]"
  >
    <CRow :xs="{ cols: 1, gutter: 4 }" :md="{ cols: g.cols }">
      <CCol v-for="(tIdx, i) in g.texts" :key="i" xs>
        <CCard :class="g.cardClass">
          <CCardImage orientation="top" :src="vueImg" />
          <CCardBody>
            <CCardTitle>{{ c[21] }}</CCardTitle>
            <CCardText>{{ c[27][tIdx] }}</CCardText>
          </CCardBody>
          <CCardFooter v-if="g.footer">
            <small class="text-body-secondary">{{ c[38] }}</small>
          </CCardFooter>
        </CCard>
      </CCol>
    </CRow>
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
import CCardSubtitle from '@/coreui/components/CCardSubtitle.vue'
import CCardLink from '@/coreui/components/CCardLink.vue'
import CListGroup from '@/coreui/components/CListGroup.vue'
import CListGroupItem from '@/coreui/components/CListGroupItem.vue'
import CCardHeader from '@/coreui/components/CCardHeader.vue'
import CCardFooter from '@/coreui/components/CCardFooter.vue'
import CRow from '@/coreui/components/CRow.vue'
import CCol from '@/coreui/components/CCol.vue'
import CNav from '@/coreui/components/CNav.vue'
import CNavItem from '@/coreui/components/CNavItem.vue'
import CNavLink from '@/coreui/components/CNavLink.vue'
import CCardImageOverlay from '@/coreui/components/CCardImageOverlay.vue'
import CImage from '@/coreui/components/CImage.vue'
import CCardGroup from '@/coreui/components/CCardGroup.vue'

const listItems = ['Cras justo odio', 'Dapibus ac facilisis in', 'Vestibulum at eros']
const headerExamples = [
  { idx: 8 },
  { idx: 9, as: 'h5' }
]
const navVariants = [
  { idx: 16, variant: 'tabs' },
  { idx: 17, variant: 'pills' }
]
const navItems = [
  { text: 'Active', active: true, attr: ' active', pAttr: ' active' },
  { text: 'Link', attr: '', pAttr: '' },
  { text: 'Disabled', disabled: true, attr: ' disabled', pAttr: ' disabled' }
]
const colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']
const bgColors = colors.map((color) =>
  color === 'warning' || color === 'light' ? { color } : { color, textColor: 'white' }
)
const borderColors = colors.map((color) =>
  color === 'light' || color === 'dark' ? { color } : { color, textColor: color }
)
const gridExamples = [
  { idx: 27, cols: 2, texts: [0, 0, 0, 0], footer: true },
  { idx: 28, cols: 3, texts: [0, 0, 0, 0], footer: true },
  { idx: 29, cols: 3, texts: [0, 1, 2, 0], cardClass: 'h-100', footer: false },
  { idx: 30, cols: 3, texts: [0, 1, 2], cardClass: 'h-100', footer: true }
]

const c = [
  'template',
  'CCard',
  'CCardImage',
  'CCardBody',
  'CCardTitle',
  'CCardText',
  'CButton',
  'CCardSubtitle',
  'CCardLink',
  'CListGroup',
  'CListGroupItem',
  'CCardHeader',
  'CCardFooter',
  'CRow',
  'CCol',
  'CNav',
  'CNavItem',
  'CNavLink',
  'CCardImageOverlay',
  'CImage',
  'CCardGroup',
  'Card title',
  'Card subtitle',
  'Special title treatment',
  "Some quick example text to build on the card title and make up the bulk of the card's content.",
  'With supporting text below as a natural lead-in to additional content.',
  'This is some text within a card body.',
  [
    'This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.',
    'This card has supporting text below as a natural lead-in to additional content.',
    'This is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show that equal height action.'
  ],
  'Go somewhere',
  'Card link',
  'Another link',
  'Header',
  'Footer',
  'Quote',
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.',
  'Someone famous in ',
  'Source Title',
  '2 days ago',
  'Last updated 3 mins ago',
  '/assets/img/vue.jpg',
  (color) => `${color} card title`,
  (list, multi = false) =>
    `<script setup>\nimport ${multi ? `{\n  ${list.join(',\n  ')},\n}` : `{ ${list.join(', ')} }`} from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [
  c[41]([c[1], c[2], c[3], c[4], c[5], c[6]]),
  c[41]([c[1], c[3]]),
  c[41]([c[1], c[3], c[4], c[7], c[5], c[8]]),
  c[41]([c[1], c[2], c[3], c[5]]),
  c[41]([c[1], c[9], c[10]]),
  c[41]([c[1], c[11], c[9], c[10]]),
  c[41]([c[1], c[9], c[10], c[12]]),
  c[41]([c[1], c[2], c[3], c[4], c[5], c[9], c[10], c[8]], true),
  c[41]([c[1], c[11], c[3], c[4], c[5], c[6]]),
  c[41]([c[1], c[11], c[3]]),
  c[41]([c[1], c[11], c[3], c[4], c[5], c[6], c[12]], true),
  c[41]([c[13], c[14], c[1], c[3], c[4], c[5], c[6]]),
  c[41]([c[1], c[3], c[4], c[5], c[6]]),
  c[41]([c[1], c[11], c[15], c[16], c[17], c[3], c[4], c[5], c[6]], true),
  c[41]([c[1], c[2], c[3], c[4], c[5]]),
  c[41]([c[1], c[2], c[18], c[4], c[5]]),
  c[41]([c[1], c[13], c[14], c[19], c[3], c[4], c[5]]),
  c[41]([c[1], c[11], c[3], c[4], c[5]]),
  c[41]([c[20], c[1], c[2], c[3], c[4], c[5]]),
  c[41]([c[20], c[1], c[2], c[3], c[4], c[5], c[12]], true),
  c[41]([c[13], c[14], c[1], c[2], c[3], c[4], c[5], c[12]], true),
  c[41]([c[13], c[14], c[1], c[2], c[3], c[4], c[5]])
]

const s = Array(22).fill('')

for (const item of listItems) {
  s[0] += `\n      <${c[10]}>${item}</${c[10]}>`
  s[1] += `\n      ${c[10]} ${item}`
}
s[2] = `    <${c[9]} flush>${s[0]}\n    </${c[9]}>`
s[3] = `    ${c[9]}(flush)${s[1]}`

const quickTextH = (ind = '      ') =>
  `${ind}<${c[5]}\n${ind}  >Some quick example text to build on the card title and make up the bulk of the card's\n${ind}  content.</${c[5]}\n${ind}>`
const widerTextH = (idx, ind = '      ') => {
  if (idx === 0) {
    return ind.length === 6
      ? `${ind}<${c[5]}\n${ind}  >This is a wider card with supporting text below as a natural lead-in to additional content.\n${ind}  This content is a little bit longer.</${c[5]}\n${ind}>`
      : `${ind}<${c[5]}\n${ind}  >This is a wider card with supporting text below as a natural lead-in to additional\n${ind}  content. This content is a little bit longer.</${c[5]}\n${ind}>`
  }
  if (idx === 1) {
    return `${ind}<${c[5]}\n${ind}  >This card has supporting text below as a natural lead-in to additional\n${ind}  content.</${c[5]}\n${ind}>`
  }
  return `${ind}<${c[5]}\n${ind}  >This is a wider card with supporting text below as a natural lead-in to additional\n${ind}  content. This card has even longer content than the first to show that equal height\n${ind}  action.</${c[5]}\n${ind}>`
}

const specialBodyH = (title = c[23], ind = '    ') =>
  `${ind}<${c[3]}>\n${ind}  <${c[4]}>${title}</${c[4]}>\n${ind}  ${
    ind.length > 4
      ? `<${c[5]}\n${ind}    >${c[25]}</${c[5]}\n${ind}  >`
      : `<${c[5]}>${c[25]}</${c[5]}>`
  }\n${ind}  <${c[6]} color="primary" href="#">${c[28]}</${c[6]}>\n${ind}</${c[3]}>`

const specialBodyP = (title = c[23], ind = '    ') =>
  `${ind}${c[3]}\n${ind}  ${c[4]} ${title}\n${ind}  ${c[5]} ${c[25]}\n${ind}  ${c[6]}(color="primary" href="#") ${c[28]}`

for (let i = 0; i < 2; i++) {
  s[4] += `\n    <${c[14]} :sm="6">\n      <${c[1]}>\n${specialBodyH(c[23], '        ')}\n      </${c[1]}>\n    </${c[14]}>`
  s[5] += `\n    ${c[14]}(:sm="6")\n      ${c[1]}\n${specialBodyP(c[23], '        ')}`
}

for (const w of ['w-75', 'w-50']) {
  s[6] += `\n  <${c[1]} class="${w}">\n${specialBodyH(c[21])}\n  </${c[1]}>`
  s[7] += `\n  ${c[1]}.${w}\n${specialBodyP(c[21])}`
}

for (const cls of ['', ' class="text-center"', ' class="text-end"']) {
  const pCls = cls ? `.${cls.slice(8, -1)}` : ''
  s[8] += `\n  <${c[1]}${cls} style="width: 18rem">\n${specialBodyH()}\n  </${c[1]}>`
  s[9] += `\n  ${c[1]}${pCls}(style="width: 18rem")\n${specialBodyP()}`
}

for (const nav of navItems) {
  s[10] += `\n        <${c[16]}>\n          <${c[17]} href="#"${nav.attr}> ${nav.text} </${c[17]}>\n        </${c[16]}>`
  s[11] += `\n        ${c[16]}\n          ${c[17]}(href="#"${nav.pAttr}) ${nav.text}`
}

for (let i = 0; i < 4; i++) {
  const idx = i < 3 ? i : 0
  const imgH = (ind) => `${ind}<${c[2]} orientation="top" src="${c[39]}" />`
  const imgP = (ind) => `${ind}${c[2]}(orientation="top" src="${c[39]}")`
  const smallTextH = (tag, wrap, ind) =>
    wrap
      ? `${ind}<${tag}\n${ind}  ><small class="text-body-secondary">${c[38]}</small></${tag}\n${ind}>`
      : `${ind}<${tag}><small class="text-body-secondary">${c[38]}</small></${tag}>`
  const smallTextP = (tag, ind) =>
    `${ind}${tag}\n${ind}  small.text-body-secondary ${c[38]}`

  if (i < 3) {
    s[12] += `\n    <${c[1]}>\n${imgH('      ')}\n      <${c[3]}>\n        <${c[4]}>${c[21]}</${c[4]}>\n${widerTextH(i, '        ')}\n${smallTextH(c[5], false, '        ')}\n      </${c[3]}>\n    </${c[1]}>`
    s[13] += `\n    ${c[1]}\n${imgP('      ')}\n      ${c[3]}\n        ${c[4]} ${c[21]}\n        ${c[5]} ${c[27][i]}\n${smallTextP(c[5], '        ')}`

    s[14] += `\n    <${c[1]}>\n${imgH('      ')}\n      <${c[3]}>\n        <${c[4]}>${c[21]}</${c[4]}>\n${widerTextH(i, '        ')}\n      </${c[3]}>\n${smallTextH(c[12], false, '      ')}\n    </${c[1]}>`
    s[15] += `\n    ${c[1]}\n${imgP('      ')}\n      ${c[3]}\n        ${c[4]} ${c[21]}\n        ${c[5]} ${c[27][i]}\n${smallTextP(c[12], '      ')}`

    s[20] += `\n    <${c[14]} xs>\n      <${c[1]} class="h-100">\n${imgH('        ')}\n        <${c[3]}>\n          <${c[4]}>${c[21]}</${c[4]}>\n${widerTextH(i, '          ')}\n        </${c[3]}>\n${smallTextH(c[12], true, '        ')}\n      </${c[1]}>\n    </${c[14]}>`
    s[21] += `\n    ${c[14]}(xs)\n      ${c[1]}.h-100\n${imgP('        ')}\n        ${c[3]}\n          ${c[4]} ${c[21]}\n          ${c[5]} ${c[27][i]}\n${smallTextP(c[12], '        ')}`
  }

  s[16] += `\n    <${c[14]} xs>\n      <${c[1]}>\n${imgH('        ')}\n        <${c[3]}>\n          <${c[4]}>${c[21]}</${c[4]}>\n${widerTextH(0, '          ')}\n        </${c[3]}>\n${smallTextH(c[12], true, '        ')}\n      </${c[1]}>\n    </${c[14]}>`
  s[17] += `\n    ${c[14]}(xs)\n      ${c[1]}\n${imgP('        ')}\n        ${c[3]}\n          ${c[4]} ${c[21]}\n          ${c[5]} ${c[27][0]}\n${smallTextP(c[12], '        ')}`

  s[18] += `\n    <${c[14]} xs>\n      <${c[1]} class="h-100">\n${imgH('        ')}\n        <${c[3]}>\n          <${c[4]}>${c[21]}</${c[4]}>\n${widerTextH(idx, '          ')}\n        </${c[3]}>\n      </${c[1]}>\n    </${c[14]}>`
  s[19] += `\n    ${c[14]}(xs)\n      ${c[1]}.h-100\n${imgP('        ')}\n        ${c[3]}\n          ${c[4]} ${c[21]}\n          ${c[5]} ${c[27][idx]}`
}

const formatVFor = (items, hCard, pCard) => {
  const linesH = items
    .map((it) => `      { color: '${it.color}'${it.textColor ? `, textColor: '${it.textColor}'` : ''} },`)
    .join('\n')
  const linesP = items
    .map((it) => `          { color: '${it.color}'${it.textColor ? `, textColor: '${it.textColor}'` : ''} },`)
    .join('\n')
  return [
    `  <${c[0]}\n    v-for="item in [\n${linesH}\n    ]"\n    :key="item.color"\n  >\n${hCard}\n      <${c[11]}>${c[31]}</${c[11]}>\n      <${c[3]}>\n        <${c[4]}>{{ item.color }} card title</${c[4]}>\n${quickTextH('        ')}\n      </${c[3]}>\n    </${c[1]}>\n  </${c[0]}>`,
    `  ${c[0]}(\n    v-for=\`item in [\n${linesP}\n        ]\`\n    :key="item.color"\n  )\n${pCard}\n      ${c[11]} ${c[31]}\n      ${c[3]}\n        ${c[4]} {{ item.color }} card title\n        ${c[5]} ${c[24]}`
  ]
}

const navCardH = (v) =>
  `  <${c[1]} class="text-center">\n    <${c[11]}>\n      <${c[15]} variant="${v}" class="card-header-${v}">${s[10]}\n      </${c[15]}>\n    </${c[11]}>\n${specialBodyH()}\n  </${c[1]}>`
const navCardP = (v) =>
  `  ${c[1]}.text-center\n    ${c[11]}\n      ${c[15]}.card-header-${v}(variant="${v}")${s[11]}\n${specialBodyP()}`

const capBodyH = `    <${c[3]}>\n      <${c[4]}>${c[21]}</${c[4]}>\n${widerTextH(0)}\n      <${c[5]}><small class="text-body-secondary">${c[38]}</small></${c[5]}>\n    </${c[3]}>`
const capBodyP = `    ${c[3]}\n      ${c[4]} ${c[21]}\n      ${c[5]} ${c[27][0]}\n      ${c[5]}\n        small.text-body-secondary ${c[38]}`

const ex = [
  [
    `  <${c[1]} style="width: 18rem">\n    <${c[2]} orientation="top" src="${c[39]}" />\n    <${c[3]}>\n      <${c[4]}>${c[21]}</${c[4]}>\n${quickTextH()}\n      <${c[6]} color="primary" href="#">${c[28]}</${c[6]}>\n    </${c[3]}>\n  </${c[1]}>`,
    `  ${c[1]}(style="width: 18rem")\n    ${c[2]}(orientation="top" src="${c[39]}")\n    ${c[3]}\n      ${c[4]} ${c[21]}\n      ${c[5]} ${c[24]}\n      ${c[6]}(color="primary" href="#") ${c[28]}`,
    0
  ],
  [
    `  <${c[1]}>\n    <${c[3]}> ${c[26]} </${c[3]}>\n  </${c[1]}>`,
    `  ${c[1]}\n    ${c[3]} ${c[26]}`,
    1
  ],
  [
    `  <${c[1]} style="width: 18rem">\n    <${c[3]}>\n      <${c[4]}>${c[21]}</${c[4]}>\n      <${c[7]} class="mb-2 text-body-secondary">${c[22]}</${c[7]}>\n${quickTextH()}\n      <${c[8]} href="#">${c[29]}</${c[8]}>\n      <${c[8]} href="#">${c[30]}</${c[8]}>\n    </${c[3]}>\n  </${c[1]}>`,
    `  ${c[1]}(style="width: 18rem")\n    ${c[3]}\n      ${c[4]} ${c[21]}\n      ${c[7]}.mb-2.text-body-secondary ${c[22]}\n      ${c[5]} ${c[24]}\n      ${c[8]}(href="#") ${c[29]}\n      ${c[8]}(href="#") ${c[30]}`,
    2
  ],
  [
    `  <${c[1]} style="width: 18rem">\n    <${c[2]} orientation="top" src="${c[39]}" />\n    <${c[3]}>\n${quickTextH()}\n    </${c[3]}>\n  </${c[1]}>`,
    `  ${c[1]}(style="width: 18rem")\n    ${c[2]}(orientation="top" src="${c[39]}")\n    ${c[3]}\n      ${c[5]} ${c[24]}`,
    3
  ],
  [`  <${c[1]} style="width: 18rem">\n${s[2]}\n  </${c[1]}>`, `  ${c[1]}(style="width: 18rem")\n${s[3]}`, 4],
  [
    `  <${c[1]} style="width: 18rem">\n    <${c[11]}>${c[31]}</${c[11]}>\n${s[2]}\n  </${c[1]}>`,
    `  ${c[1]}(style="width: 18rem")\n    ${c[11]} ${c[31]}\n${s[3]}`,
    5
  ],
  [
    `  <${c[1]} style="width: 18rem">\n${s[2]}\n    <${c[12]}>${c[32]}</${c[12]}>\n  </${c[1]}>`,
    `  ${c[1]}(style="width: 18rem")\n${s[3]}\n    ${c[12]} ${c[32]}`,
    6
  ],
  [
    `  <${c[1]} style="width: 18rem">\n    <${c[2]} orientation="top" src="${c[39]}" />\n    <${c[3]}>\n      <${c[4]}>${c[21]}</${c[4]}>\n${quickTextH()}\n    </${c[3]}>\n${s[2]}\n    <${c[3]}>\n      <${c[8]} href="#">${c[29]}</${c[8]}>\n      <${c[8]} href="#">${c[30]}</${c[8]}>\n    </${c[3]}>\n  </${c[1]}>`,
    `  ${c[1]}(style="width: 18rem")\n    ${c[2]}(orientation="top" src="${c[39]}")\n    ${c[3]}\n      ${c[4]} ${c[21]}\n      ${c[5]} ${c[24]}\n${s[3]}\n    ${c[3]}\n      ${c[8]}(href="#") ${c[29]}\n      ${c[8]}(href="#") ${c[30]}`,
    7
  ],
  [`  <${c[1]}>\n    <${c[11]}>${c[31]}</${c[11]}>\n${specialBodyH()}\n  </${c[1]}>`, `  ${c[1]}\n    ${c[11]} ${c[31]}\n${specialBodyP()}`, 8],
  [`  <${c[1]}>\n    <${c[11]} as="h5">${c[31]}</${c[11]}>\n${specialBodyH()}\n  </${c[1]}>`, `  ${c[1]}\n    ${c[11]}(as="h5") ${c[31]}\n${specialBodyP()}`, 8],
  [
    `  <${c[1]}>\n    <${c[11]}>${c[33]}</${c[11]}>\n    <${c[3]}>\n      <blockquote class="blockquote mb-0">\n        <p>${c[34]}</p>\n        <footer class="blockquote-footer">\n          ${c[35]}<cite title="${c[36]}">${c[36]}</cite>\n        </footer>\n      </blockquote>\n    </${c[3]}>\n  </${c[1]}>`,
    `  ${c[1]}\n    ${c[11]} ${c[33]}\n    ${c[3]}\n      blockquote.blockquote.mb-0\n        p ${c[34]}\n        footer.blockquote-footer ${c[35]}\n          cite(title="${c[36]}") ${c[36]}`,
    9
  ],
  [
    `  <${c[1]} class="text-center">\n    <${c[11]}>${c[31]}</${c[11]}>\n${specialBodyH()}\n    <${c[12]} class="text-body-secondary">${c[37]}</${c[12]}>\n  </${c[1]}>`,
    `  ${c[1]}.text-center\n    ${c[11]} ${c[31]}\n${specialBodyP()}\n    ${c[12]}.text-body-secondary ${c[37]}`,
    10
  ],
  [`  <${c[13]}>${s[4]}\n  </${c[13]}>`, `  ${c[13]}${s[5]}`, 11],
  [s[6].slice(1), s[7].slice(1), 12],
  [`  <${c[1]} style="width: 18rem">\n${specialBodyH()}\n  </${c[1]}>`, `  ${c[1]}(style="width: 18rem")\n${specialBodyP()}`, 12],
  [s[8].slice(1), s[9].slice(1), 12],
  [navCardH('tabs'), navCardP('tabs'), 13],
  [navCardH('pills'), navCardP('pills'), 13],
  [
    `  <${c[1]} class="mb-3">\n    <${c[2]} orientation="top" src="${c[39]}" />\n${capBodyH}\n  </${c[1]}>\n  <${c[1]} class="mb-3">\n${capBodyH}\n    <${c[2]} orientation="bottom" src="${c[39]}" />\n  </${c[1]}>`,
    `  ${c[1]}.mb-3\n    ${c[2]}(orientation="top" src="${c[39]}")\n${capBodyP}\n  ${c[1]}.mb-3\n${capBodyP}\n    ${c[2]}(orientation="bottom" src="${c[39]}")`,
    14
  ],
  [
    `  <${c[1]} class="mb-3 bg-dark text-white">\n    <${c[2]} src="${c[39]}" />\n    <${c[18]}>\n      <${c[4]}>${c[21]}</${c[4]}>\n${widerTextH(0)}\n      <${c[5]}>${c[38]}</${c[5]}>\n    </${c[18]}>\n  </${c[1]}>`,
    `  ${c[1]}.mb-3.bg-dark.text-white\n    ${c[2]}(src="${c[39]}")\n    ${c[18]}\n      ${c[4]} ${c[21]}\n      ${c[5]} ${c[27][0]}\n      ${c[5]} ${c[38]}`,
    15
  ],
  [
    `  <${c[1]} class="mb-3" style="max-width: 540px">\n    <${c[13]} class="g-0">\n      <${c[14]} :md="4">\n        <${c[19]} class="rounded-start" fluid src="${c[39]}" />\n      </${c[14]}>\n      <${c[14]} :md="8">\n        <${c[3]}>\n          <${c[4]}>${c[21]}</${c[4]}>\n${widerTextH(0, '          ')}\n          <${c[5]}><small class="text-body-secondary">${c[38]}</small></${c[5]}>\n        </${c[3]}>\n      </${c[14]}>\n    </${c[13]}>\n  </${c[1]}>`,
    `  ${c[1]}.mb-3(style="max-width: 540px")\n    ${c[13]}.g-0\n      ${c[14]}(:md="4")\n        ${c[19]}.rounded-start(fluid src="${c[39]}")\n      ${c[14]}(:md="8")\n        ${c[3]}\n          ${c[4]} ${c[21]}\n          ${c[5]} ${c[27][0]}\n          ${c[5]}\n            small.text-body-secondary ${c[38]}`,
    16
  ],
  [
    ...formatVFor(
      bgColors,
      `    <${c[1]} :color="item.color" :text-color="item.textColor" class="mb-3" style="max-width: 18rem">`,
      `    ${c[1]}.mb-3(:color="item.color" :text-color="item.textColor" style="max-width: 18rem")`
    ),
    17
  ],
  [
    ...formatVFor(
      colors.map((color) => ({ color })),
      `    <${c[1]} :text-bg-color="item.color" class="mb-3" style="max-width: 18rem">`,
      `    ${c[1]}.mb-3(:text-bg-color="item.color" style="max-width: 18rem")`
    ),
    17
  ],
  [
    ...formatVFor(
      borderColors,
      `    <${c[1]}\n      :text-color="item.textColor"\n      class="mb-3"\n      :class="'border-' + item.color"\n      style="max-width: 18rem"\n    >`,
      `    ${c[1]}.mb-3(\n      :text-color="item.textColor"\n      :class="'border-' + item.color"\n      style="max-width: 18rem"\n    )`
    ),
    17
  ],
  [
    ...formatVFor(
      borderColors,
      `    <${c[1]}\n      :text-color="item.textColor"\n      class="mb-3 border-top-3"\n      :class="'border-top-' + item.color"\n      style="max-width: 18rem"\n    >`,
      `    ${c[1]}.mb-3.border-top-3(\n      :text-color="item.textColor"\n      :class="'border-top-' + item.color"\n      style="max-width: 18rem"\n    )`
    ),
    17
  ],
  [`  <${c[20]}>${s[12]}\n  </${c[20]}>`, `  ${c[20]}${s[13]}`, 18],
  [`  <${c[20]}>${s[14]}\n  </${c[20]}>`, `  ${c[20]}${s[15]}`, 19],
  [
    `  <${c[13]} :xs="{ cols: 1, gutter: 4 }" :md="{ cols: 2 }">${s[16]}\n  </${c[13]}>`,
    `  ${c[13]}(:xs="{ cols: 1, gutter: 4 }" :md="{ cols: 2 }")${s[17]}`,
    20
  ],
  [
    `  <${c[13]} :xs="{ cols: 1, gutter: 4 }" :md="{ cols: 3 }">${s[16]}\n  </${c[13]}>`,
    `  ${c[13]}(:xs="{ cols: 1, gutter: 4 }" :md="{ cols: 3 }")${s[17]}`,
    20
  ],
  [
    `  <${c[13]} :xs="{ cols: 1, gutter: 4 }" :md="{ cols: 3 }">${s[18]}\n  </${c[13]}>`,
    `  ${c[13]}(:xs="{ cols: 1, gutter: 4 }" :md="{ cols: 3 }")${s[19]}`,
    21
  ],
  [
    `  <${c[13]} :xs="{ cols: 1, gutter: 4 }" :md="{ cols: 3 }">${s[20]}\n  </${c[13]}>`,
    `  ${c[13]}(:xs="{ cols: 1, gutter: 4 }" :md="{ cols: 3 }")${s[21]}`,
    20
  ]
].map(([h, p, i]) => [c[42](h, sc[i]), c[43](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    props: [
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        desc: '卡片背景色，套用 bg-{color} class；不會自動調整文字顏色。'
      },
      {
        name: 'textBgColor',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        desc: '卡片背景色，套用 text-bg-{color} class，文字顏色會自動搭配背景對比。'
      },
      {
        name: 'textColor',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'primary-emphasis' | 'secondary-emphasis' | 'success-emphasis' | 'danger-emphasis' | 'warning-emphasis' | 'info-emphasis' | 'light-emphasis' | 'body' | 'body-emphasis' | 'body-secondary' | 'body-tertiary' | 'black' | 'black-50' | 'white' | 'white-50'",
        desc: '卡片文字顏色，套用 text-{color} class。'
      }
    ]
  },
  {
    name: c[11],
    props: [{ name: 'as', type: 'string', default: "'div'", desc: '要渲染的 HTML 標籤。' }]
  },
  {
    name: c[2],
    props: [
      { name: 'as', type: 'string', default: "'img'", desc: '要渲染的 HTML 標籤。' },
      {
        name: 'orientation',
        type: "'top' | 'bottom'",
        desc: '圖片位置：top 套用 card-img-top、bottom 套用 card-img-bottom；未設定時套用 card-img。'
      }
    ]
  },
  {
    name: c[8],
    props: [{ name: 'href', type: 'string', default: "'#'", desc: '連結網址；值為 # 時點擊會阻止預設跳轉。' }]
  },
  {
    name: c[7],
    props: [{ name: 'as', type: 'string', default: "'h6'", desc: '要渲染的 HTML 標籤。' }]
  },
  {
    name: c[5],
    props: [{ name: 'as', type: 'string', default: "'p'", desc: '要渲染的 HTML 標籤。' }]
  },
  {
    name: c[4],
    props: [{ name: 'as', type: 'string', default: "'h5'", desc: '要渲染的 HTML 標籤。' }]
  }
]
</script>
