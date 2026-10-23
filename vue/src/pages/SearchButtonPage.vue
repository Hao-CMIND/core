<template>
  <h2 id="basic-example">Basic example</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CSearchButton
      :aria-label="c[16]"
      aria-controls="search-button-modal"
      shortcut="meta+/,ctrl+/"
      @trigger="visible1 = true"
    />
    <CModal
      id="search-button-modal"
      :visible="visible1"
      aria-labelledby="search-button-modal-title"
      @close="visible1 = false"
    >
      <CModalHeader>
        <CModalTitle id="search-button-modal-title" class="w-100">
          <CFormInput type="search" :placeholder="c[17]" :aria-label="c[17]" />
        </CModalTitle>
      </CModalHeader>
      <CModalBody>
        <p class="text-body-secondary small mb-2">{{ c[18] }}</p>
        <CListGroup flush>
          <CListGroupItem
            v-for="item in recentItems"
            :key="item"
            as="button"
            type="button"
            :class="c[20]"
          >
            {{ item }}
            <CBadge color="secondary" shape="rounded-pill">{{ c[19] }}</CBadge>
          </CListGroupItem>
        </CListGroup>
      </CModalBody>
    </CModal>
  </TestDocCard>
  <h2 id="custom-shortcut">Custom shortcut</h2>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <div>
      <CSearchButton
        :aria-label="c[21]"
        :placeholder="c[22]"
        shortcut="meta+i,ctrl+i"
        @trigger="count++"
      />
      <CAlert color="info" class="mt-3 mb-0">
        Triggered {{ count }} {{ count === 1 ? 'time' : 'times' }}{{ c[23] }}
      </CAlert>
    </div>
  </TestDocCard>
  <h2 id="launch-an-offcanvas">Launch an offcanvas</h2>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CSearchButton
      :aria-label="c[24]"
      aria-controls="search-button-offcanvas"
      shortcut="meta+shift+o,ctrl+shift+o"
      @trigger="visible3 = true"
    />
    <COffcanvas
      id="search-button-offcanvas"
      placement="end"
      :visible="visible3"
      @hide="visible3 = false"
    >
      <COffcanvasHeader>
        <COffcanvasTitle>{{ c[25] }}</COffcanvasTitle>
        <CCloseButton class="text-reset" @click="visible3 = false" />
      </COffcanvasHeader>
      <COffcanvasBody>
        <CFormInput type="search" class="mb-3" placeholder="Search..." :aria-label="c[26]" />
        <p class="mb-0">{{ c[27] }}</p>
      </COffcanvasBody>
    </COffcanvas>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import CBadge from '@/coreui/components/CBadge.vue'
import CFormInput from '@/coreui/components/CFormInput.vue'
import CListGroup from '@/coreui/components/CListGroup.vue'
import CListGroupItem from '@/coreui/components/CListGroupItem.vue'
import CModal from '@/coreui/components/CModal.vue'
import CModalBody from '@/coreui/components/CModalBody.vue'
import CModalHeader from '@/coreui/components/CModalHeader.vue'
import CModalTitle from '@/coreui/components/CModalTitle.vue'
import CSearchButton from '@/coreui/components/CSearchButton.vue'
import CAlert from '@/coreui/components/CAlert.vue'
import CCloseButton from '@/coreui/components/CCloseButton.vue'
import COffcanvas from '@/coreui/components/COffcanvas.vue'
import COffcanvasBody from '@/coreui/components/COffcanvasBody.vue'
import COffcanvasHeader from '@/coreui/components/COffcanvasHeader.vue'
import COffcanvasTitle from '@/coreui/components/COffcanvasTitle.vue'

const visible1 = ref(false)
const count = ref(0)
const visible3 = ref(false)

const recentItems = [
  'CoreUI components overview',
  'Modal dialog examples',
  'Sidebar navigation customization'
]

const c = [
  'template',
  'CSearchButton',
  'CBadge',
  'CFormInput',
  'CListGroup',
  'CListGroupItem',
  'CModal',
  'CModalBody',
  'CModalHeader',
  'CModalTitle',
  'CAlert',
  'CCloseButton',
  'COffcanvas',
  'COffcanvasBody',
  'COffcanvasHeader',
  'COffcanvasTitle',
  'Open search dialog',
  'Search',
  'Recent searches',
  'Open',
  'd-flex justify-content-between align-items-center',
  'Open command palette',
  'Command palette',
  ' with click or shortcut.',
  'Open search panel',
  'Search panel',
  'Search in panel',
  'Use this space for filters, recent searches, or command shortcuts.',
  (list, state = 'const visible = ref(false)', multi = true) =>
    `<script setup>\nimport { ref } from 'vue'\nimport {${
      multi ? `\n  ${list.join(',\n  ')},\n` : ` ${list.join(', ')} `
    }} from '@coreui/vue'\n\n${state}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [
  c[28]([...c.slice(2, 10), c[1]]),
  c[28]([c[10], c[1]], 'const count = ref(0)', false),
  c[28]([c[11], c[3], ...c.slice(12, 16), c[1]])
]

const s = ['', '']
for (const item of recentItems) {
  s[0] += `\n        <${c[5]}\n          as="button"\n          type="button"\n          class="${c[20]}"\n        >\n          ${item}\n          <${c[2]} color="secondary" shape="rounded-pill">${c[19]}</${c[2]}>\n        </${c[5]}>`
  s[1] += `\n        ${c[5]}.${c[20].replace(/ /g, '.')}(as="button" type="button") ${item} \n          ${c[2]}(color="secondary" shape="rounded-pill") ${c[19]}`
}

const ex = [
  [
    `  <${c[1]}\n    aria-label="${c[16]}"\n    aria-controls="search-button-modal"\n    shortcut="meta+/,ctrl+/"\n    @trigger="visible = true"\n  />\n  <${c[6]}\n    id="search-button-modal"\n    :visible="visible"\n    aria-labelledby="search-button-modal-title"\n    @close="visible = false"\n  >\n    <${c[8]}>\n      <${c[9]} id="search-button-modal-title" class="w-100">\n        <${c[3]} type="search" placeholder="${c[17]}" aria-label="${c[17]}" />\n      </${c[9]}>\n    </${c[8]}>\n    <${c[7]}>\n      <p class="text-body-secondary small mb-2">${c[18]}</p>\n      <${c[4]} flush>${s[0]}\n      </${c[4]}>\n    </${c[7]}>\n  </${c[6]}>`,
    `  ${c[1]}(aria-label="${c[16]}" aria-controls="search-button-modal" shortcut="meta+/,ctrl+/" @trigger="visible = true")\n  ${c[6]}#search-button-modal(:visible="visible" aria-labelledby="search-button-modal-title" @close="visible = false")\n    ${c[8]}\n      ${c[9]}#search-button-modal-title.w-100\n        ${c[3]}(type="search" placeholder="${c[17]}" aria-label="${c[17]}")\n    ${c[7]}\n      p.text-body-secondary.small.mb-2 ${c[18]}\n      ${c[4]}(flush)${s[1]}`,
    0
  ],
  [
    `  <div>\n    <${c[1]}\n      aria-label="${c[21]}"\n      placeholder="${c[22]}"\n      shortcut="meta+i,ctrl+i"\n      @trigger="count++"\n    />\n    <${c[10]} color="info" class="mt-3 mb-0">\n      Triggered {{ count }} {{ count === 1 ? 'time' : 'times' }}${c[23]}\n    </${c[10]}>\n  </div>`,
    `  div\n    ${c[1]}(aria-label="${c[21]}" placeholder="${c[22]}" shortcut="meta+i,ctrl+i" @trigger="count++")\n    ${c[10]}.mt-3.mb-0(color="info")\n      | Triggered \n      | {{ count }}\n      | {{ count === 1 ? 'time' : 'times' }}\n      | ${c[23]}`,
    1
  ],
  [
    `  <${c[1]}\n    aria-label="${c[24]}"\n    aria-controls="search-button-offcanvas"\n    shortcut="meta+shift+o,ctrl+shift+o"\n    @trigger="visible = true"\n  />\n  <${c[12]}\n    id="search-button-offcanvas"\n    placement="end"\n    :visible="visible"\n    @hide="visible = false"\n  >\n    <${c[14]}>\n      <${c[15]}>${c[25]}</${c[15]}>\n      <${c[11]} class="text-reset" @click="visible = false" />\n    </${c[14]}>\n    <${c[13]}>\n      <${c[3]} type="search" class="mb-3" placeholder="Search..." aria-label="${c[26]}" />\n      <p class="mb-0">${c[27]}</p>\n    </${c[13]}>\n  </${c[12]}>`,
    `  ${c[1]}(\n    aria-label="${c[24]}"\n    aria-controls="search-button-offcanvas"\n    shortcut="meta+shift+o,ctrl+shift+o"\n    @trigger="visible = true"\n  )\n  ${c[12]}#search-button-offcanvas(\n    placement="end"\n    :visible="visible"\n    @hide="visible = false"\n  )\n    ${c[14]}\n      ${c[15]} ${c[25]}\n      ${c[11]}.text-reset(@click="visible = false")\n    ${c[13]}\n      ${c[3]}.mb-3(type="search" placeholder="Search..." aria-label="${c[26]}")\n      p.mb-0 ${c[27]}`,
    2
  ]
].map(([h, p, i]) => [c[29](h, sc[i]), c[30](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    props: [
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用按鈕，同時不再回應快捷鍵。' },
      { name: 'placeholder', type: 'string', default: "'Search'", desc: '按鈕上的提示文字；提供 default slot 時整個內容被取代，不會顯示。' },
      { name: 'preventDefault', type: 'boolean', default: 'true', desc: '快捷鍵符合時是否呼叫 event.preventDefault() 阻止瀏覽器預設行為。' },
      {
        name: 'shortcut',
        type: 'string',
        default: "'meta+/,ctrl+/'",
        desc: '全域快捷鍵；以逗號分隔多組、以 + 組合按鍵（支援 alt、ctrl、meta、shift 及 cmd、command、option、esc 等別名）。按鈕上顯示的按鍵提示在 macOS 優先採用含 meta 的組合，其他平台優先採用含 ctrl 的組合，找不到則用第一組。在輸入框等可編輯元素中，只有按住 ctrl 或 meta 時才會觸發。'
      }
    ],
    events: [
      { name: 'click', args: '(event: MouseEvent)', desc: '點擊按鈕時觸發，隨後立即觸發 trigger。' },
      { name: 'trigger', desc: '點擊按鈕或按下符合的快捷鍵時觸發，用來開啟搜尋介面。' }
    ],
    slots: [
      { name: 'icon', desc: '取代預設的搜尋圖示；只有在沒有 default slot 時才會使用。' }
    ]
  }
]
</script>
