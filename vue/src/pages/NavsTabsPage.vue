<template>
  <h2 id="base-nav">Base nav</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CNav>
      <CNavItem v-for="(item, idx) in navItems" :key="idx">
        <CNavLink href="#" :active="item.active" :disabled="item.disabled">
          {{ item.text }}
        </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CNav as="nav">
      <CNavLink
        v-for="(item, idx) in navItems"
        :key="idx"
        href="#"
        :active="item.active"
        :disabled="item.disabled"
      >
        {{ item.text }}
      </CNavLink>
    </CNav>
  </TestDocCard>
  <h2 id="available-styles">Available styles</h2>
  <h3 id="horizontal-alignment">Horizontal alignment</h3>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CNav class="justify-content-center">
      <CNavItem v-for="(item, idx) in navItems" :key="idx">
        <CNavLink href="#" :active="item.active" :disabled="item.disabled">
          {{ item.text }}
        </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CNav class="justify-content-end">
      <CNavItem v-for="(item, idx) in navItems" :key="idx">
        <CNavLink href="#" :active="item.active" :disabled="item.disabled">
          {{ item.text }}
        </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <h3 id="vertical">Vertical</h3>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CNav class="flex-column">
      <CNavItem v-for="(item, idx) in navItems" :key="idx">
        <CNavLink href="#" :active="item.active" :disabled="item.disabled">
          {{ item.text }}
        </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <h3 id="tabs">Tabs</h3>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <CNav variant="tabs">
      <CNavItem v-for="(item, idx) in navItems" :key="idx">
        <CNavLink href="#" :active="item.active" :disabled="item.disabled">
          {{ item.text }}
        </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <h3 id="pills">Pills</h3>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <CNav variant="pills">
      <CNavItem v-for="(item, idx) in navItems" :key="idx">
        <CNavLink href="#" :active="item.active" :disabled="item.disabled">
          {{ item.text }}
        </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <h3 id="underline">Underline</h3>
  <TestDocCard :code="ex[7][0]" :pug-code="ex[7][1]">
    <CNav variant="underline">
      <CNavItem v-for="(item, idx) in navItems" :key="idx">
        <CNavLink href="#" :active="item.active" :disabled="item.disabled">
          {{ item.text }}
        </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <h3 id="underline-border">Underline border</h3>
  <TestDocCard :code="ex[8][0]" :pug-code="ex[8][1]">
    <CNav variant="underline-border">
      <CNavItem v-for="(item, idx) in navItems" :key="idx">
        <CNavLink href="#" :active="item.active" :disabled="item.disabled">
          {{ item.text }}
        </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <h3 id="enclosed">Enclosed</h3>
  <TestDocCard :code="ex[9][0]" :pug-code="ex[9][1]">
    <CNav variant="enclosed">
      <CNavItem v-for="(item, idx) in navItems" :key="idx">
        <CNavLink href="#" :active="item.active" :disabled="item.disabled">
          {{ item.text }}
        </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <h3 id="enclosed-pills">Enclosed pills</h3>
  <TestDocCard :code="ex[10][0]" :pug-code="ex[10][1]">
    <CNav variant="enclosed-pills">
      <CNavItem v-for="(item, idx) in navItems" :key="idx">
        <CNavLink href="#" :active="item.active" :disabled="item.disabled">
          {{ item.text }}
        </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <h3 id="fill-and-justify">Fill and justify</h3>
  <TestDocCard :code="ex[11][0]" :pug-code="ex[11][1]">
    <CNav variant="pills" layout="fill">
      <CNavItem v-for="(item, idx) in navItems" :key="idx">
        <CNavLink href="#" :active="item.active" :disabled="item.disabled">
          {{ item.text }}
        </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <TestDocCard :code="ex[12][0]" :pug-code="ex[12][1]">
    <CNav variant="pills" layout="justified">
      <CNavItem v-for="(item, idx) in navItems" :key="idx">
        <CNavLink href="#" :active="item.active" :disabled="item.disabled">
          {{ item.text }}
        </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <h2 id="working-with-flex-utilities">Working with flex utilities</h2>
  <TestDocCard :code="ex[13][0]" :pug-code="ex[13][1]">
    <CNav as="nav" variant="pills" class="flex-column flex-sm-row">
      <CNavLink
        v-for="(item, idx) in navItems"
        :key="idx"
        href="#"
        :active="item.active"
        :disabled="item.disabled"
      >
        {{ item.text }}
      </CNavLink>
    </CNav>
  </TestDocCard>
  <h2 id="using-dropdowns">Using dropdowns</h2>
  <h3 id="tabs-with-dropdowns">Tabs with dropdowns</h3>
  <TestDocCard :code="ex[14][0]" :pug-code="ex[14][1]">
    <CNav>
      <CNavItem>
        <CNavLink href="#" active>{{ c[10] }}</CNavLink>
      </CNavItem>
      <CDropdown variant="nav-item">
        <CDropdownToggle color="secondary">{{ c[13] }}</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem v-for="action in c[14]" :key="action" href="#">{{ action }}</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
      <CNavItem v-for="(item, idx) in navItems.slice(2)" :key="idx">
        <CNavLink href="#" :disabled="item.disabled">{{ item.text }}</CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <h3 id="pills-with-dropdowns">Pills with dropdowns</h3>
  <TestDocCard :code="ex[15][0]" :pug-code="ex[15][1]">
    <CNav variant="pills">
      <CNavItem>
        <CNavLink href="#" active>{{ c[10] }}</CNavLink>
      </CNavItem>
      <CDropdown variant="nav-item">
        <CDropdownToggle color="secondary">{{ c[13] }}</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem v-for="action in c[14]" :key="action" href="#">{{ action }}</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
      <CNavItem v-for="(item, idx) in navItems.slice(2)" :key="idx">
        <CNavLink href="#" :disabled="item.disabled">{{ item.text }}</CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <h2 id="tab-panes">Tab panes</h2>
  <TestDocCard :code="ex[16][0]" :pug-code="ex[16][1]">
    <CNav variant="tabs" role="tablist">
      <CNavItem v-for="tab in tabs" :key="tab.key">
        <CNavLink
          :href="c[15]"
          :active="tabPaneActiveKey === tab.key"
          @click="
            () => {
              tabPaneActiveKey = tab.key
            }
          "
        >
          {{ tab.label }}
        </CNavLink>
      </CNavItem>
    </CNav>
    <CTabContent>
      <CTabPane
        v-for="tab in tabs"
        :key="tab.key"
        role="tabpanel"
        :aria-labelledby="tab.aria"
        :visible="tabPaneActiveKey === tab.key"
      >
        {{ tab.text }}
      </CTabPane>
    </CTabContent>
  </TestDocCard>
  <TestDocCard :code="ex[17][0]" :pug-code="ex[17][1]">
    <CNav variant="pills" role="tablist">
      <CNavItem v-for="tab in tabs" :key="tab.key">
        <CNavLink
          :href="c[15]"
          :active="tabPanePillsActiveKey === tab.key"
          @click="
            () => {
              tabPanePillsActiveKey = tab.key
            }
          "
        >
          {{ tab.label }}
        </CNavLink>
      </CNavItem>
    </CNav>
    <CTabContent>
      <CTabPane
        v-for="tab in tabs"
        :key="tab.key"
        role="tabpanel"
        :aria-labelledby="tab.aria"
        :visible="tabPanePillsActiveKey === tab.key"
      >
        {{ tab.text }}
      </CTabPane>
    </CTabContent>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import CNav from '@/coreui/components/CNav.vue'
import CNavItem from '@/coreui/components/CNavItem.vue'
import CNavLink from '@/coreui/components/CNavLink.vue'
import CDropdown from '@/coreui/components/CDropdown.vue'
import CDropdownToggle from '@/coreui/components/CDropdownToggle.vue'
import CDropdownMenu from '@/coreui/components/CDropdownMenu.vue'
import CDropdownItem from '@/coreui/components/CDropdownItem.vue'
import CTabContent from '@/coreui/components/CTabContent.vue'
import CTabPane from '@/coreui/components/CTabPane.vue'

const c = [
  'template',
  'CNav',
  'CNavItem',
  'CNavLink',
  'CDropdown',
  'CDropdownToggle',
  'CDropdownMenu',
  'CDropdownItem',
  'CTabContent',
  'CTabPane',
  'Active',
  'Link',
  'Disabled',
  'Dropdown button',
  ['Action', 'Another action', 'Something else here'],
  'javascript:void(0);',
  ['tabPaneActiveKey', 'tabPanePillsActiveKey'],
  (list, extra = '') =>
    `<script setup>\nimport {${list.length > 5 ? `\n  ${list.join(',\n  ')},\n` : ` ${list.join(', ')} `}} from '@coreui/vue'${extra ? `\n${extra}` : ''}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const navItems = [
  { text: c[10], active: true, attr: ' active' },
  { text: c[11], attr: '' },
  { text: c[11], attr: '' },
  { text: c[12], disabled: true, attr: ' disabled' }
]

const tabs = [
  {
    key: 1,
    label: 'Home',
    aria: 'home-tab',
    text: `Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown
      aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan
      helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi,
      qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis
      cardigan american apparel, butcher voluptate nisi qui.`
  },
  {
    key: 2,
    label: 'Profile',
    aria: 'profile-tab',
    text: `Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid.
      Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four
      loko farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer
      mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore
      aesthetic magna delectus mollit. Keytar helvetica VHS salvia yr, vero magna velit sapiente
      labore stumptown. Vegan fanny pack odio cillum wes anderson 8-bit, sustainable jean shorts
      beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester stumptown, tumblr
      butcher vero sint qui sapiente accusamus tattooed echo park.`
  },
  {
    key: 3,
    label: 'Contact',
    aria: 'contact-tab',
    text: `Etsy mixtape wayfarers, ethical wes anderson tofu before they sold out mcsweeney's organic
      lomo retro fanny pack lo-fi farm-to-table readymade. Messenger bag gentrify pitchfork tattooed
      craft beer, iphone skateboard locavore carles etsy salvia banksy hoodie helvetica. DIY synth
      PBR banksy irony. Leggings gentrify squid 8-bit cred pitchfork. Williamsburg banh mi whatever
      gluten-free, carles pitchfork biodiesel fixie etsy retro mlkshk vice blog. Scenester cred you
      probably haven't heard of them, vinyl craft beer blog stumptown. Pitchfork sustainable tofu
      synth chambray yr.`
  }
]

// example 17
const tabPaneActiveKey = ref(1)

// example 18
const tabPanePillsActiveKey = ref(1)

const sc = [
  c[17](c.slice(1, 4)),
  c[17]([c[1], c[3]]),
  c[17](c.slice(1, 8)),
  c[17]([...c.slice(1, 4), c[8], c[9]], `import { ref } from 'vue'\nconst ${c[16][0]} = ref(1)`),
  c[17]([...c.slice(1, 4), c[8], c[9]], `import { ref } from 'vue'\nconst ${c[16][1]} = ref(1)`)
]

const s = Array(12).fill('')

for (const action of c[14]) {
  s[4] += `\n        <${c[7]} href="#">${action}</${c[7]}>`
  s[5] += `\n        ${c[7]}(href="#") ${action}`
}

for (let idx = 0; idx < navItems.length; idx++) {
  const { text, attr } = navItems[idx]
  const hText = attr ? ` ${text} ` : text
  const hLink = `<${c[3]} href="#"${attr}>${hText}</${c[3]}>`
  const pLink = `${c[3]}(href="#"${attr}) ${text}`
  const hItem = `\n    <${c[2]}>\n      ${hLink}\n    </${c[2]}>`
  const pItem = `\n    ${c[2]}\n      ${pLink}`

  s[0] += hItem
  s[1] += pItem
  s[2] += `\n    ${hLink}`
  s[3] += `\n    ${pLink}`

  if (idx === 1) {
    s[6] += `\n    <${c[4]} variant="nav-item">\n      <${c[5]} color="secondary">${c[13]}</${c[5]}>\n      <${c[6]}>${s[4]}\n      </${c[6]}>\n    </${c[4]}>`
    s[7] += `\n    ${c[4]}(variant="nav-item")\n      ${c[5]}(color="secondary") ${c[13]}\n      ${c[6]}${s[5]}`
  } else {
    s[6] += hItem
    s[7] += pItem
  }
}

for (let i = 0; i < 2; i++) {
  const stateVar = c[16][i]
  const variant = i ? 'pills' : 'tabs'
  let hNav = ''
  let pNav = ''
  let hPanes = ''
  let pPanes = ''

  for (const tab of tabs) {
    hNav += `\n    <${c[2]}>\n      <${c[3]}\n        href="${c[15]}"\n        :active="${stateVar} === ${tab.key}"\n        @click="\n          () => {\n            ${stateVar} = ${tab.key}\n          }\n        "\n      >\n        ${tab.label}\n      </${c[3]}>\n    </${c[2]}>`
    pNav += `\n    ${c[2]}\n      ${c[3]}(\n        href="${c[15]}"\n        :active="${stateVar} === ${tab.key}"\n        @click=\`\n              () => {\n                ${stateVar} = ${tab.key}\n              }\n            \`\n      ) ${tab.label}`
    hPanes += `\n    <${c[9]} role="tabpanel" aria-labelledby="${tab.aria}" :visible="${stateVar} === ${tab.key}">\n      ${tab.text}\n    </${c[9]}>`
    const pText = tab.text.replace(/\n +/g, ' ')
    pPanes += i
      ? `\n    ${c[9]}(\n      role="tabpanel"\n      aria-labelledby="${tab.aria}"\n      :visible="${stateVar} === ${tab.key}"\n    ) ${pText}`
      : `\n    ${c[9]}(role="tabpanel" aria-labelledby="${tab.aria}" :visible="${stateVar} === ${tab.key}") ${pText}`
  }

  s[8 + i * 2] = `  <${c[1]} variant="${variant}" role="tablist">${hNav}\n  </${c[1]}>\n  <${c[8]}>${hPanes}\n  </${c[8]}>`
  s[9 + i * 2] = `  ${c[1]}(variant="${variant}" role="tablist")${pNav}\n  ${c[8]}${pPanes}`
}

const navEx = [
  ['', '', 0, 0],
  [' as="nav"', '(as="nav")', 2, 1],
  [' class="justify-content-center"', '.justify-content-center', 0, 0],
  [' class="justify-content-end"', '.justify-content-end', 0, 0],
  [' class="flex-column"', '.flex-column', 0, 0],
  [' variant="tabs"', '(variant="tabs")', 0, 0],
  [' variant="pills"', '(variant="pills")', 0, 0],
  [' variant="underline"', '(variant="underline")', 0, 0],
  [' variant="underline-border"', '(variant="underline-border")', 0, 0],
  [' variant="enclosed"', '(variant="enclosed")', 0, 0],
  [' variant="enclosed-pills"', '(variant="enclosed-pills")', 0, 0],
  [' variant="pills" layout="fill"', '(variant="pills" layout="fill")', 0, 0],
  [' variant="pills" layout="justified"', '(variant="pills" layout="justified")', 0, 0],
  [
    ' as="nav" variant="pills" class="flex-column flex-sm-row"',
    '.flex-column.flex-sm-row(as="nav" variant="pills")',
    2,
    1
  ],
  ['', '', 6, 2],
  [' variant="pills"', '(variant="pills")', 6, 2]
].map(([hAttr, pAttr, sIdx, scIdx]) => [
  `  <${c[1]}${hAttr}>${s[sIdx]}\n  </${c[1]}>`,
  `  ${c[1]}${pAttr}${s[sIdx + 1]}`,
  scIdx
])

const ex = [
  ...navEx,
  [s[8], s[9], 3],
  [s[10], s[11], 4]
].map(([h, p, i]) => [c[18](h, sc[i]), c[19](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    props: [
      { name: 'as', type: 'string', default: "'ul'", desc: '要渲染的 HTML 標籤。' },
      {
        name: 'layout',
        type: "'fill' | 'justified'",
        desc: '排列方式：fill 依內容撐滿整列，justified 等寬撐滿整列。'
      },
      {
        name: 'variant',
        type: "'enclosed' | 'enclosed-pills' | 'pills' | 'tabs' | 'underline' | 'underline-border'",
        desc: '導覽樣式；enclosed-pills 會同時套用 nav-enclosed 與 nav-enclosed-pills。'
      }
    ]
  },
  {
    name: c[2],
    note: 'inheritAttrs 為 false：根元素（as，預設 li）只會套用 class prop；其餘屬性與事件不會落在 li，僅在有設定 href 時才轉給內層的 CNavLink（a），沒有 href 時會被丟棄。active、disabled 同樣只在有 href 時才傳給 CNavLink。',
    props: [
      { name: 'active', type: 'boolean', default: 'false', desc: '是否為啟用狀態；僅在設定 href 時傳給內層 CNavLink。' },
      { name: 'as', type: 'string', default: "'li'", desc: '根元素的 HTML 標籤。' },
      { name: 'class', type: 'string', desc: '附加在 nav-item 根元素上的 class。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '是否停用；僅在設定 href 時傳給內層 CNavLink。' },
      { name: 'href', type: 'string', desc: '設定後會在 nav-item 內自動渲染 CNavLink，並以 default slot 作為連結內容；未設定則 default slot 直接渲染在 nav-item 內。' }
    ]
  },
  {
    name: c[3],
    props: [
      { name: 'active', type: 'boolean', default: 'false', desc: '是否為啟用狀態，套用 active class 與 aria-current="page"。' },
      { name: 'as', type: 'string', default: "'a'", desc: '要渲染的 HTML 標籤。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '是否停用，套用 disabled class；as 為 a 時另加 aria-disabled 並移出 Tab 順序。' },
      { name: 'href', type: 'string', desc: '連結網址；值為空字串或 # 時點擊會阻止預設跳轉。' }
    ]
  },
  {
    name: c[9],
    props: [
      { name: 'transition', type: 'boolean', default: 'true', desc: '切換時是否使用淡入淡出動畫。' },
      { name: 'visible', type: 'boolean', default: 'false', desc: '是否顯示此分頁面板，由父層自行控制。' }
    ],
    events: [
      { name: 'show', desc: '面板開始顯示時觸發。' },
      { name: 'hide', desc: '面板開始隱藏時觸發。' }
    ]
  }
]
</script>
