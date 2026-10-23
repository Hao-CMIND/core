<template>
  <h2 id="examples">Examples</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CAccordion>
      <CAccordionItem v-for="item in items" :key="item.key" :item-key="item.key">
        <CAccordionHeader>{{ c[8](item.key) }}</CAccordionHeader>
        <CAccordionBody>
          <strong>{{ c[9](item.order) }}</strong> {{ c[5] }}
          <code>{{ c[7] }}</code>{{ c[6] }}
        </CAccordionBody>
      </CAccordionItem>
    </CAccordion>
  </TestDocCard>
  <h3 id="flush">Flush</h3>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CAccordion flush>
      <CAccordionItem v-for="item in items" :key="item.key">
        <CAccordionHeader>{{ c[8](item.key) }}</CAccordionHeader>
        <CAccordionBody>
          <strong>{{ c[9](item.order) }}</strong> {{ c[5] }}
          <code>{{ c[7] }}</code>{{ c[6] }}
        </CAccordionBody>
      </CAccordionItem>
    </CAccordion>
  </TestDocCard>
  <h3 id="always-open">Always open</h3>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CAccordion :active-item-key="2" always-open>
      <CAccordionItem v-for="item in items" :key="item.key" :item-key="item.key">
        <CAccordionHeader>{{ c[8](item.key) }}</CAccordionHeader>
        <CAccordionBody>
          <strong>{{ c[9](item.order) }}</strong> {{ c[5] }}
          <code>{{ c[7] }}</code>{{ c[6] }}
        </CAccordionBody>
      </CAccordionItem>
    </CAccordion>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CAccordion from '@/coreui/components/CAccordion.vue'
import CAccordionItem from '@/coreui/components/CAccordionItem.vue'
import CAccordionHeader from '@/coreui/components/CAccordionHeader.vue'
import CAccordionBody from '@/coreui/components/CAccordionBody.vue'

const items = [
  { key: 1, order: 'first' },
  { key: 2, order: 'second' },
  { key: 3, order: 'third' }
]

const c = [
  'template',
  'CAccordion',
  'CAccordionItem',
  'CAccordionHeader',
  'CAccordionBody',
  "It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the",
  ', though the transition does limit overflow.',
  '.accordion-body',
  (key) => ` Accordion Item #${key} `,
  (order) => `This is the ${order} item's accordion body.`,
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const scriptCode = c[10](c.slice(1, 5))
const s = ['', '', '', '']

for (const { key, order } of items) {
  const innerHtml = `      <${c[3]}>${c[8](key)}</${c[3]}>
      <${c[4]}>
        <strong>${c[9](order)}</strong> ${c[5]}
        <code>${c[7]}</code>${c[6]}
      </${c[4]}>`
  const innerPug = `      ${c[3]}${c[8](key).trimEnd()}
      ${c[4]}
        strong ${c[9](order)}
        |  ${c[5]} 
        code ${c[7]}
        | ${c[6]}`

  s[0] += `\n    <${c[2]} :item-key="${key}">\n${innerHtml}\n    </${c[2]}>`
  s[1] += `\n    <${c[2]}>\n${innerHtml}\n    </${c[2]}>`
  s[2] += `\n    ${c[2]}(:item-key="${key}")\n${innerPug}`
  s[3] += `\n    ${c[2]}\n${innerPug}`
}

const ex = [
  ['', '', 0],
  [' flush', '(flush)', 1],
  [' :active-item-key="2" always-open', '(:active-item-key="2" always-open)', 0]
].map(([hAttr, pAttr, idx]) => [
  c[11](`  <${c[1]}${hAttr}>${s[idx]}\n  </${c[1]}>`, scriptCode),
  c[12](`  ${c[1]}${pAttr}${s[idx + 2]}`, scriptCode)
])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    props: [
      {
        name: 'activeItemKey',
        type: 'number | string',
        desc: '目前展開的項目 key，對應 CAccordionItem 的 item-key；變更時會同步展開對應項目。'
      },
      {
        name: 'alwaysOpen',
        type: 'boolean',
        default: 'false',
        desc: '是否允許同時展開多個項目；為 false 時展開一項會收合其他項目。'
      },
      {
        name: 'flush',
        type: 'boolean',
        default: 'false',
        desc: '移除外框與圓角，讓 accordion 填滿父容器（accordion-flush）。'
      }
    ]
  },
  {
    name: c[2],
    props: [
      {
        name: 'id',
        type: 'string',
        desc: '項目 id，同時作為內容區 collapse 的 id；未指定時自動產生。'
      },
      {
        name: 'itemKey',
        type: 'number | string',
        desc: '項目識別 key，用來與 CAccordion 的 active-item-key 比對是否展開；未指定時使用 id。'
      }
    ]
  }
]
</script>
