<template>
  <h2 id="examples">Examples</h2>
  <h3 id="modal-components">Modal components</h3>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CModal class="show d-block position-static" :backdrop="false" :keyboard="false" visible>
      <CModalHeader>
        <CModalTitle>{{ c[8] }}</CModalTitle>
      </CModalHeader>
      <CModalBody>{{ c[9] }}</CModalBody>
      <CModalFooter>
        <CButton color="secondary">{{ c[10] }}</CButton>
        <CButton color="primary">{{ c[11] }}</CButton>
      </CModalFooter>
    </CModal>
  </TestDocCard>
  <h3 id="live-demo">Live demo</h3>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CButton
      color="primary"
      @click="
        () => {
          v[0] = true
        }
      "
      >{{ c[12] }}</CButton
    >
    <CModal
      :visible="v[0]"
      aria-labelledby="LiveDemoExampleLabel"
      @close="
        () => {
          v[0] = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="LiveDemoExampleLabel">{{ c[8] }}</CModalTitle>
      </CModalHeader>
      <CModalBody>{{ c[13] }}</CModalBody>
      <CModalFooter>
        <CButton
          color="secondary"
          @click="
            () => {
              v[0] = false
            }
          "
        >
          {{ c[10] }}
        </CButton>
        <CButton color="primary">{{ c[11] }}</CButton>
      </CModalFooter>
    </CModal>
  </TestDocCard>
  <h3 id="static-backdrop">Static backdrop</h3>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CButton
      color="primary"
      @click="
        () => {
          v[1] = true
        }
      "
      >{{ c[14] }}</CButton
    >
    <CModal
      backdrop="static"
      :visible="v[1]"
      aria-labelledby="StaticBackdropExampleLabel"
      @close="
        () => {
          v[1] = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="StaticBackdropExampleLabel">{{ c[8] }}</CModalTitle>
      </CModalHeader>
      <CModalBody>{{ c[13] }}</CModalBody>
      <CModalFooter>
        <CButton
          color="secondary"
          @click="
            () => {
              v[1] = false
            }
          "
        >
          {{ c[10] }}
        </CButton>
        <CButton color="primary">{{ c[11] }}</CButton>
      </CModalFooter>
    </CModal>
  </TestDocCard>
  <h3 id="scrolling-long-content">Scrolling long content</h3>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CButton
      color="primary"
      @click="
        () => {
          v[2] = true
        }
      "
      >{{ c[14] }}</CButton
    >
    <CModal
      :visible="v[2]"
      aria-labelledby="ScrollingLongContentExampleLabel"
      @close="
        () => {
          v[2] = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="ScrollingLongContentExampleLabel">{{ c[8] }}</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <p v-for="i in 18" :key="i">{{ c[15][(i - 1) % 3] }}</p>
      </CModalBody>
    </CModal>
  </TestDocCard>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CButton
      color="primary"
      @click="
        () => {
          v[3] = true
        }
      "
      >{{ c[14] }}</CButton
    >
    <CModal
      scrollable
      :visible="v[3]"
      aria-labelledby="ScrollingLongContentExampleLabel2"
      @close="
        () => {
          v[3] = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="ScrollingLongContentExampleLabel2">{{ c[8] }}</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <p v-for="i in 18" :key="i">{{ c[15][(i - 1) % 3] }}</p>
      </CModalBody>
    </CModal>
  </TestDocCard>
  <h3 id="vertically-centered">Vertically centered</h3>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <CButton
      color="primary"
      @click="
        () => {
          v[4] = true
        }
      "
      >{{ c[16] }}</CButton
    >
    <CModal
      alignment="center"
      :visible="v[4]"
      aria-labelledby="VerticallyCenteredExample"
      @close="
        () => {
          v[4] = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="VerticallyCenteredExample">{{ c[8] }}</CModalTitle>
      </CModalHeader>
      <CModalBody>{{ c[15][0] }}</CModalBody>
      <CModalFooter>
        <CButton
          color="secondary"
          @click="
            () => {
              v[4] = false
            }
          "
        >
          {{ c[10] }}
        </CButton>
        <CButton color="primary">{{ c[11] }}</CButton>
      </CModalFooter>
    </CModal>
  </TestDocCard>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <CButton
      color="primary"
      @click="
        () => {
          v[5] = true
        }
      "
      >{{ c[17] }}</CButton
    >
    <CModal
      alignment="center"
      scrollable
      :visible="v[5]"
      aria-labelledby="VerticallyCenteredExample2"
      @close="
        () => {
          v[5] = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="VerticallyCenteredExample2">{{ c[8] }}</CModalTitle>
      </CModalHeader>
      <CModalBody>{{ c[15][0] }}</CModalBody>
      <CModalFooter>
        <CButton
          color="secondary"
          @click="
            () => {
              v[5] = false
            }
          "
        >
          {{ c[10] }}
        </CButton>
        <CButton color="primary">{{ c[11] }}</CButton>
      </CModalFooter>
    </CModal>
  </TestDocCard>
  <h3 id="tooltips-and-popovers">Tooltips and popovers</h3>
  <TestDocCard :code="ex[7][0]" :pug-code="ex[7][1]">
    <CButton
      color="primary"
      @click="
        () => {
          v[6] = true
        }
      "
      >{{ c[12] }}</CButton
    >
    <CModal
      :visible="v[6]"
      aria-labelledby="TooltipsAndPopoverExample"
      @close="
        () => {
          v[6] = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="TooltipsAndPopoverExample">{{ c[8] }}</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <h5>{{ c[18][0] }}</h5>
        <p>
          {{ c[18][1] }}
          <CButton
            v-c-popover="{
              header: c[18][2],
              content: c[18][3]
            }"
            color="secondary"
            >{{ c[18][4] }}</CButton
          >
        </p>
        <hr />
        <h5>{{ c[18][5] }}</h5>
        <p>
          <CLink v-c-tooltip="c[18][6]">{{ c[18][7] }}</CLink> and
          <CLink v-c-tooltip="c[18][6]">{{ c[18][8] }}</CLink> {{ c[18][9] }}
        </p>
      </CModalBody>
      <CModalFooter>
        <CButton
          color="secondary"
          @click="
            () => {
              v[6] = false
            }
          "
        >
          {{ c[10] }}
        </CButton>
        <CButton color="primary">{{ c[11] }}</CButton>
      </CModalFooter>
    </CModal>
  </TestDocCard>
  <h3 id="toggle-between-modals">Toggle between modals</h3>
  <TestDocCard :code="ex[8][0]" :pug-code="ex[8][1]">
    <CButton
      color="primary"
      @click="
        () => {
          v[7] = true
        }
      "
      >{{ c[19] }}</CButton
    >
    <CModal
      v-for="item in toggleModals"
      :key="item.id"
      :visible="v[item.vIdx]"
      :aria-labelledby="item.id"
      @close="item.onClose"
    >
      <CModalHeader>
        <CModalTitle :id="item.id">{{ item.title }}</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <p>{{ item.body }}</p>
      </CModalBody>
      <CModalFooter>
        <CButton color="primary" @click="item.onClick">{{ item.btn }}</CButton>
      </CModalFooter>
    </CModal>
  </TestDocCard>
  <h2 id="optional-sizes">Optional sizes</h2>
  <TestDocCard :code="ex[9][0]" :pug-code="ex[9][1]">
    <CButton
      v-for="item in sizeModals"
      :key="item.size"
      color="primary"
      @click="
        () => {
          v[item.vIdx] = true
        }
      "
      >{{ item.label }}</CButton
    >
    <CModal
      v-for="item in sizeModals"
      :key="item.id"
      :size="item.size"
      :visible="v[item.vIdx]"
      :aria-labelledby="item.id"
      @close="
        () => {
          v[item.vIdx] = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle :id="item.id">{{ item.label }}</CModalTitle>
      </CModalHeader>
      <CModalBody>{{ c[20] }}</CModalBody>
    </CModal>
  </TestDocCard>
  <h2 id="fullscreen-modal">Fullscreen Modal</h2>
  <TestDocCard :code="ex[10][0]" :pug-code="ex[10][1]">
    <CButton
      v-for="item in fullModals"
      :key="item.ref"
      color="primary"
      @click="
        () => {
          v[item.vIdx] = true
        }
      "
      >{{ item.label }}</CButton
    >
    <CModal
      v-for="item in fullModals"
      :key="item.id"
      :fullscreen="item.bp"
      :visible="v[item.vIdx]"
      :aria-labelledby="item.id"
      @close="
        () => {
          v[item.vIdx] = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle :id="item.id">{{ item.label }}</CModalTitle>
      </CModalHeader>
      <CModalBody>{{ c[20] }}</CModalBody>
    </CModal>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import CModal from '@/coreui/components/CModal.vue'
import CModalHeader from '@/coreui/components/CModalHeader.vue'
import CModalTitle from '@/coreui/components/CModalTitle.vue'
import CModalBody from '@/coreui/components/CModalBody.vue'
import CModalFooter from '@/coreui/components/CModalFooter.vue'
import CButton from '@/coreui/components/CButton.vue'
import CLink from '@/coreui/components/CLink.vue'
import { vCPopover } from '@/coreui/directives/vcPopover.js'
import { vCTooltip } from '@/coreui/directives/vcTooltip.js'

const v = ref(Array(18).fill(false))

const c = [
  'template',
  'CModal',
  'CModalHeader',
  'CModalTitle',
  'CModalBody',
  'CModalFooter',
  'CButton',
  'CLink',
  'Modal title',
  'Modal body text goes here.',
  'Close',
  'Save changes',
  'Launch demo modal',
  "Woohoo, you're reading this text in a modal!",
  'Launch static backdrop modal',
  [
    'Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,\negestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.',
    'Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus\nvel augue laoreet rutrum faucibus dolor auctor.',
    'Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel\nscelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus\nauctor fringilla.'
  ],
  'Vertically centered modal',
  'Vertically centered scrollable modal',
  [
    'Popover in a modal',
    'This',
    'Popover title',
    'Popover body content is set in this property.',
    'button',
    'Tooltips in a modal',
    'Tooltip',
    'This link',
    'that link',
    'have tooltips on hover.'
  ],
  'Open first modal',
  ' ... ',
  (bp) => (bp === true ? 'Full screen' : `Full screen below ${bp}`),
  (refName, label) => `  <${c[6]}
    color="primary"
    @click="
      () => {
        ${refName} = true
      }
    "
    >${label}</${c[6]}
  >`,
  (refName, label, pad = '        ') => `  ${c[6]}(
    color="primary"
    @click=\`
  ${pad}() => {
  ${pad}  ${refName} = true
  ${pad}}
${pad}\`
  ) ${label}`,
  (refName) => `\n    <${c[5]}>
      <${c[6]}
        color="secondary"
        @click="
          () => {
            ${refName} = false
          }
        "
      >
        ${c[10]}
      </${c[6]}>
      <${c[6]} color="primary">${c[11]}</${c[6]}>
    </${c[5]}>`,
  (refName) => `\n    ${c[5]}
      ${c[6]}(
        color="secondary"
        @click=\`
              () => {
                ${refName} = false
              }
            \`
      ) ${c[10]}
      ${c[6]}(color="primary") ${c[11]}`,
  (attr, refName, id, title, body, footer = '', closeExpr = `${refName} = false`) => `  <${c[1]}${attr}
    :visible="${refName}"
    aria-labelledby="${id}"
    @close="
      () => {
        ${closeExpr}
      }
    "
  >
    <${c[2]}>
      <${c[3]} id="${id}">${title}</${c[3]}>
    </${c[2]}>
    <${c[4]}>${body}</${c[4]}>${footer}
  </${c[1]}>`,
  (
    attr,
    refName,
    id,
    title,
    body,
    footer = '',
    closeExpr = `${refName} = false`,
    pad = '        '
  ) => `  ${c[1]}(${attr}
    :visible="${refName}"
    aria-labelledby="${id}"
    @close=\`
  ${pad}() => {
  ${pad}  ${closeExpr}
  ${pad}}
${pad}\`
  )
    ${c[2]}
      ${c[3]}#${id} ${title}
    ${c[4]}${body}${footer}`,
  (list, refs = [], multiline = false) => {
    const imp = multiline
      ? `import {\n  ${list.join(',\n  ')},\n} from '@coreui/vue'`
      : `import { ${list.join(', ')} } from '@coreui/vue'`
    const refLines = refs.length
      ? `\nimport { ref } from 'vue'\n${refs.map((r) => `const ${r} = ref(false)`).join('\n')}`
      : ''
    return `<script setup>\n${imp}${refLines}\n<\/script>`
  },
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const toggleModals = [
  {
    vIdx: 7,
    ref: 'visibleToggleBetweenModalsDemo1',
    id: 'ToggleBetweenModalsExample1',
    title: 'Modal 1 title',
    body: 'Show a second modal and hide this one with the button below.',
    btn: 'Open second modal',
    closeLines: ['visibleToggleBetweenModalsDemo1 = false'],
    clickLines: ['visibleToggleBetweenModalsDemo1 = false', 'visibleToggleBetweenModalsDemo2 = true'],
    onClose: () => {
      v.value[7] = false
    },
    onClick: () => {
      v.value[7] = false
      v.value[8] = true
    }
  },
  {
    vIdx: 8,
    ref: 'visibleToggleBetweenModalsDemo2',
    id: 'ToggleBetweenModalsExample2',
    title: 'Modal 2 title',
    body: 'Hide this modal and show the first with the button below.',
    btn: 'Back to first',
    closeLines: ['visibleToggleBetweenModalsDemo1 = true', 'visibleToggleBetweenModalsDemo2 = false'],
    clickLines: ['visibleToggleBetweenModalsDemo1 = true', 'visibleToggleBetweenModalsDemo2 = false'],
    onClose: () => {
      v.value[7] = true
      v.value[8] = false
    },
    onClick: () => {
      v.value[7] = true
      v.value[8] = false
    }
  }
]

const sizeModals = [
  { size: 'xl', vIdx: 9, ref: 'xlDemo', id: 'OptionalSizesExample1', label: 'Extra large modal' },
  { size: 'lg', vIdx: 10, ref: 'lgDemo', id: 'OptionalSizesExample2', label: 'Large modal' },
  { size: 'sm', vIdx: 11, ref: 'smDemo', id: 'OptionalSizesExample3', label: 'Small modal' }
]

const fullModals = [
  { bp: true, attr: '\n    fullscreen', vIdx: 12, ref: 'fullscreenDemo', id: 'FullscreenExample1', label: c[21](true) },
  { bp: 'sm', attr: '\n    fullscreen="sm"', vIdx: 13, ref: 'fullscreenSmDemo', id: 'FullscreenExample2', label: c[21]('sm') },
  { bp: 'md', attr: '\n    fullscreen="md"', vIdx: 14, ref: 'fullscreenMdDemo', id: 'FullscreenExample3', label: c[21]('md') },
  { bp: 'lg', attr: '\n    fullscreen="lg"', vIdx: 15, ref: 'fullscreenLgDemo', id: 'FullscreenExample4', label: c[21]('lg') },
  { bp: 'xl', attr: '\n    fullscreen="xl"', vIdx: 16, ref: 'fullscreenXlDemo', id: 'FullscreenExample5', label: c[21]('xl') },
  { bp: 'xxl', attr: '\n    fullscreen="xxl"', vIdx: 17, ref: 'fullscreenXxlDemo', id: 'FullscreenExample6', label: c[21]('xxl') }
]

const stdList = [c[6], ...c.slice(1, 6)]
const noFooterList = [c[6], ...c.slice(1, 5)]

const sc = [
  c[28](c.slice(1, 7)),
  c[28](stdList, ['visibleLiveDemo']),
  c[28](stdList, ['visibleStaticBackdropDemo']),
  c[28](noFooterList, ['visibleScrollingLongContentDemo']),
  c[28](noFooterList, ['visibleScrollableDemo']),
  c[28](stdList, ['visibleVerticallyCenteredDemo']),
  c[28](stdList, ['visibleVerticallyCenteredScrollableDemo']),
  c[28](
    [...noFooterList, c[7], c[5], 'vcpopover as vCPopover', 'vctooltip as vCTooltip'],
    ['visibleTooltipsAndPopoversDemo'],
    true
  ),
  c[28](stdList, toggleModals.map((m) => m.ref)),
  c[28](noFooterList, sizeModals.map((m) => m.ref)),
  c[28](noFooterList, fullModals.map((m) => m.ref))
]

const s = Array(12).fill('')

for (let i = 0; i < 18; i++) {
  const p = c[15][i % 3]
  s[0] += `\n      <p>\n        ${p.replace(/\n/g, '\n        ')}\n      </p>`
  s[1] += `\n      p ${p.replace(/\n/g, ' ')}`
}

for (const m of toggleModals) {
  const fH = `\n    <${c[5]}>
      <${c[6]}
        color="primary"
        @click="
          () => {
            ${m.clickLines.join('\n            ')}
          }
        "
        >${m.btn}</${c[6]}
      >
    </${c[5]}>`
  const fP = `\n    ${c[5]}
      ${c[6]}(
        color="primary"
        @click=\`
              () => {
                ${m.clickLines.join('\n                ')}
              }
            \`
      ) ${m.btn}`
  s[2] += `\n${c[26]('', m.ref, m.id, m.title, `\n      <p>${m.body}</p>\n    `, fH, m.closeLines.join('\n        '))}`
  s[3] += `\n${c[27]('', m.ref, m.id, m.title, `\n      p ${m.body}`, fP, m.closeLines.join('\n            '))}`
}

for (const m of sizeModals) {
  const attr = `\n    size="${m.size}"`
  s[4] += `\n${c[22](m.ref, m.label)}`
  s[5] += `\n${c[26](attr, m.ref, m.id, m.label, c[20])}`
  s[6] += `\n${c[23](m.ref, m.label)}`
  s[7] += `\n${c[27](attr, m.ref, m.id, m.label, ' ...')}`
}

for (const m of fullModals) {
  s[8] += `\n${c[22](m.ref, m.label)}`
  s[9] += `\n${c[26](m.attr, m.ref, m.id, m.label, c[20])}`
  s[10] += `\n${c[23](m.ref, m.label)}`
  s[11] += `\n${c[27](m.attr, m.ref, m.id, m.label, ' ...')}`
}

const centerBodyH = `\n      ${c[15][0].replace(/\n/g, '\n      ')}\n    `
const centerBodyP = ` ${c[15][0].replace(/\n/g, ' ')}`

const ex = [
  [
    `  <${c[1]} class="show d-block position-static" :backdrop="false" :keyboard="false" visible>
    <${c[2]}>
      <${c[3]}>${c[8]}</${c[3]}>
    </${c[2]}>
    <${c[4]}>${c[9]}</${c[4]}>
    <${c[5]}>
      <${c[6]} color="secondary">${c[10]}</${c[6]}>
      <${c[6]} color="primary">${c[11]}</${c[6]}>
    </${c[5]}>
  </${c[1]}>`,
    `  ${c[1]}.show.d-block.position-static(:backdrop="false" :keyboard="false" visible)
    ${c[2]}
      ${c[3]} ${c[8]}
    ${c[4]} ${c[9]}
    ${c[5]}
      ${c[6]}(color="secondary") ${c[10]}
      ${c[6]}(color="primary") ${c[11]}`,
    0
  ],
  [
    `${c[22]('visibleLiveDemo', c[12])}\n${c[26]('', 'visibleLiveDemo', 'LiveDemoExampleLabel', c[8], c[13], c[24]('visibleLiveDemo'))}`,
    `${c[23]('visibleLiveDemo', c[12])}\n${c[27]('', 'visibleLiveDemo', 'LiveDemoExampleLabel', c[8], ` ${c[13]}`, c[25]('visibleLiveDemo'))}`,
    1
  ],
  [
    `${c[22]('visibleStaticBackdropDemo', c[14])}\n${c[26]('\n    backdrop="static"', 'visibleStaticBackdropDemo', 'StaticBackdropExampleLabel', c[8], c[13], c[24]('visibleStaticBackdropDemo'))}`,
    `${c[23]('visibleStaticBackdropDemo', c[14])}\n${c[27]('\n    backdrop="static"', 'visibleStaticBackdropDemo', 'StaticBackdropExampleLabel', c[8], ` ${c[13]}`, c[25]('visibleStaticBackdropDemo'))}`,
    2
  ],
  [
    `${c[22]('visibleScrollingLongContentDemo', c[14])}\n${c[26]('', 'visibleScrollingLongContentDemo', 'ScrollingLongContentExampleLabel', c[8], `${s[0]}\n    `)}`,
    `${c[23]('visibleScrollingLongContentDemo', c[14], '    ')}\n${c[27]('', 'visibleScrollingLongContentDemo', 'ScrollingLongContentExampleLabel', c[8], s[1], '', 'visibleScrollingLongContentDemo = false', '    ')}`,
    3
  ],
  [
    `${c[22]('visibleScrollableDemo', c[14])}\n${c[26]('\n    scrollable', 'visibleScrollableDemo', 'ScrollingLongContentExampleLabel2', c[8], `${s[0]}\n    `)}`,
    `${c[23]('visibleScrollableDemo', c[14], '    ')}\n${c[27]('\n    scrollable', 'visibleScrollableDemo', 'ScrollingLongContentExampleLabel2', c[8], s[1], '', 'visibleScrollableDemo = false', '    ')}`,
    4
  ],
  [
    `${c[22]('visibleVerticallyCenteredDemo', c[16])}\n${c[26]('\n    alignment="center"', 'visibleVerticallyCenteredDemo', 'VerticallyCenteredExample', c[8], centerBodyH, c[24]('visibleVerticallyCenteredDemo'))}`,
    `${c[23]('visibleVerticallyCenteredDemo', c[16])}\n${c[27]('\n    alignment="center"', 'visibleVerticallyCenteredDemo', 'VerticallyCenteredExample', c[8], centerBodyP, c[25]('visibleVerticallyCenteredDemo'))}`,
    5
  ],
  [
    `${c[22]('visibleVerticallyCenteredScrollableDemo', c[17])}\n${c[26]('\n    alignment="center"\n    scrollable', 'visibleVerticallyCenteredScrollableDemo', 'VerticallyCenteredExample2', c[8], centerBodyH, c[24]('visibleVerticallyCenteredScrollableDemo'))}`,
    `${c[23]('visibleVerticallyCenteredScrollableDemo', c[17])}\n${c[27]('\n    alignment="center"\n    scrollable', 'visibleVerticallyCenteredScrollableDemo', 'VerticallyCenteredExample2', c[8], centerBodyP, c[25]('visibleVerticallyCenteredScrollableDemo'))}`,
    6
  ],
  [
    `${c[22]('visibleTooltipsAndPopoversDemo', c[12])}\n${c[26](
      '',
      'visibleTooltipsAndPopoversDemo',
      'TooltipsAndPopoverExample',
      c[8],
      `\n      <h5>${c[18][0]}</h5>
      <p>
        ${c[18][1]}
        <${c[6]}
          v-c-popover="{
            header: '${c[18][2]}',
            content: '${c[18][3]}',
          }"
          color="secondary"
          >${c[18][4]}</${c[6]}
        >
      </p>
      <hr />
      <h5>${c[18][5]}</h5>
      <p>
        <${c[7]} v-c-tooltip="'${c[18][6]}'">${c[18][7]}</${c[7]}> and
        <${c[7]} v-c-tooltip="'${c[18][6]}'">${c[18][8]}</${c[7]}> ${c[18][9]}
      </p>\n    `,
      c[24]('visibleTooltipsAndPopoversDemo')
    )}`,
    `${c[23]('visibleTooltipsAndPopoversDemo', c[12])}\n${c[27](
      '',
      'visibleTooltipsAndPopoversDemo',
      'TooltipsAndPopoverExample',
      c[8],
      `\n      h5 ${c[18][0]}
      p ${c[18][1]} 
        ${c[6]}(
          v-c-popover=\`{
                header: '${c[18][2]}',
                content: '${c[18][3]}',
              }\`
          color="secondary"
        ) ${c[18][4]}
      hr
      h5 ${c[18][5]}
      p
        ${c[7]}(v-c-tooltip="'${c[18][6]}'") ${c[18][7]}
        |  and 
        ${c[7]}(v-c-tooltip="'${c[18][6]}'") ${c[18][8]}
        |  ${c[18][9]}`,
      c[25]('visibleTooltipsAndPopoversDemo')
    )}`,
    7
  ],
  [
    `${c[22]('visibleToggleBetweenModalsDemo1', c[19])}${s[2]}`,
    `${c[23]('visibleToggleBetweenModalsDemo1', c[19])}${s[3]}`,
    8
  ],
  [(s[4] + s[5]).slice(1), (s[6] + s[7]).slice(1), 9],
  [(s[8] + s[9]).slice(1), (s[10] + s[11]).slice(1), 10]
].map(([h, p, i]) => [c[29](h, sc[i]), c[30](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    note: '此元件設定 inheritAttrs: false，class、style 等原生屬性會套用在最外層的 .modal 元素。',
    props: [
      { name: 'alignment', type: "'top' | 'center'", default: "'top'", desc: '對話框的垂直位置；center 為垂直置中。' },
      {
        name: 'backdrop',
        type: "boolean | 'static'",
        default: 'true',
        desc: "是否顯示背景遮罩；設為 'static' 時，點擊遮罩或按 Esc 不會關閉，只會觸發 close-prevented 並播放晃動動畫。"
      },
      {
        name: 'container',
        type: 'object | string',
        default: "'body'",
        desc: '搭配 teleport 使用，指定 modal 要傳送到的容器（元素或選擇器）。'
      },
      { name: 'contentClassName', type: 'string', desc: '額外加到 .modal-content 元素的 class。' },
      {
        name: 'focus',
        type: 'boolean',
        default: 'true',
        desc: '開啟後是否自動聚焦並鎖定焦點在 modal 內，關閉時還原先前的焦點。'
      },
      {
        name: 'fullscreen',
        type: "boolean | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'",
        desc: 'true 為永遠全螢幕；字串則在小於該斷點時才全螢幕（modal-fullscreen-{breakpoint}-down）。'
      },
      { name: 'keyboard', type: 'boolean', default: 'true', desc: '按 Esc 是否關閉 modal。' },
      {
        name: 'scrollable',
        type: 'boolean',
        default: 'false',
        desc: '內容過長時，只捲動 modal-body，標題與頁尾固定。'
      },
      { name: 'size', type: "'sm' | 'lg' | 'xl'", desc: '對話框寬度；未指定為預設寬度。' },
      {
        name: 'teleport',
        type: 'boolean',
        default: 'false',
        desc: '是否將 modal 與遮罩傳送到 container 指定的容器。'
      },
      { name: 'transition', type: 'boolean', default: 'true', desc: '是否使用淡入淡出動畫（fade）。' },
      {
        name: 'unmountOnClose',
        type: 'boolean',
        default: 'true',
        desc: '關閉後是否移除 modal 內容；設為 false 時改用 v-show 保留內容。'
      },
      {
        name: 'visible',
        type: 'boolean',
        default: 'false',
        desc: '是否顯示 modal。元件內部關閉（Esc、點擊遮罩、關閉按鈕）時不會回寫此值，需在 @close 中自行設為 false。'
      }
    ],
    events: [
      { name: 'show', desc: '開啟動畫開始時觸發。' },
      { name: 'close', desc: '關閉動畫開始時觸發，可在此同步父層的 visible 狀態。' },
      {
        name: 'close-prevented',
        desc: "backdrop 為 'static' 時，使用者嘗試關閉（點擊遮罩或按 Esc）但被阻擋時觸發。"
      }
    ]
  },
  {
    name: c[2],
    props: [
      { name: 'ariaCloseLabel', type: 'string', desc: '關閉按鈕的 aria-label。' },
      {
        name: 'closeButton',
        type: 'boolean',
        default: 'true',
        desc: '是否顯示右上角關閉按鈕；點擊會關閉所屬的 modal。'
      }
    ]
  },
  {
    name: c[3],
    props: [{ name: 'as', type: 'string', default: "'h5'", desc: '渲染的 HTML 標籤。' }]
  }
]
</script>
