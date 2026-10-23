<template>
  <h2 id="examples">Examples</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CMultiSelect
      :label="c[7]"
      :options="options"
      :text="c[8]"
      :search="c[9]"
      :value="[2, 3, 5]"
    />
  </TestDocCard>
  <h2 id="search">Search</h2>
  <h3 id="disable-search">Disable search</h3>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CMultiSelect :options="options2" />
  </TestDocCard>
  <h3 id="global-search">Global search</h3>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CMultiSelect :options="options" :search="c[9]" />
  </TestDocCard>
  <h2 id="modes">Modes</h2>
  <h3 id="allow-create-options">Allow create options</h3>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CMultiSelect allow-create-options :options="options" />
  </TestDocCard>
  <h3 id="clear-search-on-select">Clear search on select</h3>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CMultiSelect clear-search-on-select :options="options" />
  </TestDocCard>
  <h2 id="selection-types">Selection types</h2>
  <template v-for="item in selectionTypes" :key="item.id">
    <h3 :id="item.id">{{ item.title }}</h3>
    <TestDocCard :code="ex[item.ex][0]" :pug-code="ex[item.ex][1]">
      <CMultiSelect :options="options2" :selection-type="item.id" />
    </TestDocCard>
  </template>
  <h2 id="select-all">Select all</h2>
  <TestDocCard :code="ex[8][0]" :pug-code="ex[8][1]">
    <CMultiSelect :options="options" search />
  </TestDocCard>
  <h3 id="acting-on-filtered-options">Acting on filtered options</h3>
  <TestDocCard :code="ex[9][0]" :pug-code="ex[9][1]">
    <CMultiSelect :options="options" search select-all-mode="filtered" />
  </TestDocCard>
  <h3 id="hiding-select-all-when-search-has-no-results">Hiding select all when search has no results</h3>
  <TestDocCard :code="ex[10][0]" :pug-code="ex[10][1]">
    <CMultiSelect :options="options" search />
  </TestDocCard>
  <TestDocCard :code="ex[11][0]" :pug-code="ex[11][1]">
    <CMultiSelect :options="options" search :hide-select-all-on-search-no-results="false" />
  </TestDocCard>
  <h2 id="selection-limit">Selection limit</h2>
  <TestDocCard :code="ex[12][0]" :pug-code="ex[12][1]">
    <CAlert
      v-if="limitReached"
      color="warning"
      dismissible
      @close="
        () => {
          limitReached = false
        }
      "
    >
      {{ c[10] }}
    </CAlert>
    <CMultiSelect
      :options="options"
      search
      :selection-limit="3"
      @selection-limit="
        () => {
          limitReached = true
        }
      "
    />
  </TestDocCard>
  <h2 id="selectable-groups">Selectable groups</h2>
  <TestDocCard :code="ex[13][0]" :pug-code="ex[13][1]">
    <CMultiSelect :options="options14" search options-groups-selectable />
  </TestDocCard>
  <h2 id="custom-dropdown-header">Custom dropdown header</h2>
  <TestDocCard :code="ex[14][0]" :pug-code="ex[14][1]">
    <CMultiSelect :options="options15" :placeholder="c[11]" search>
      <template #header="{ state, actions }">
        <div class="d-flex flex-wrap gap-2">
          <CButton
            v-for="(btn, idx) in headerBtns"
            :key="idx"
            size="sm"
            :color="btn.color"
            :variant="btn.variant"
            :disabled="btn.disabled(state)"
            @click="btn.action(actions)"
          >
            {{ btn.label(state) }}
          </CButton>
        </div>
      </template>
    </CMultiSelect>
  </TestDocCard>
  <h2 id="single-selection">Single Selection</h2>
  <TestDocCard :code="ex[15][0]" :pug-code="ex[15][1]">
    <CMultiSelect :multiple="false" :options="options" />
  </TestDocCard>
  <h2 id="custom-options-and-options-group-labels">Custom options and options group labels</h2>
  <TestDocCard :code="ex[16][0]" :pug-code="ex[16][1]">
    <CRow>
      <CCol :md="6">
        <CMultiSelect :label="c[12]" :options="countries" options-style="text">
          <template #options="{ option }">
            <div class="d-flex">
              <CIcon class="me-3" :icon="flags[option.value]" size="xl" /> {{ option.label }}
            </div>
          </template>
        </CMultiSelect>
      </CCol>
      <CCol :md="6">
        <CMultiSelect :label="c[13]" :options="cities">
          <template #options-groups="{ option }">
            <div class="d-flex align-items-center">
              <CIcon class="me-3" :icon="flags[option.code]" size="xl" /> {{ option.label }}
            </div>
          </template>
        </CMultiSelect>
      </CCol>
    </CRow>
  </TestDocCard>
  <h2 id="coordinated-selection">Coordinated selection</h2>
  <TestDocCard :code="ex[17][0]" :pug-code="ex[17][1]">
    <CRow>
      <CCol :md="6">
        <CMultiSelect
          :label="c[12]"
          :multiple="false"
          :options="countries2"
          options-style="text"
          @change="(country) => setCities(country.length ? country[0].cities : [])"
        >
          <template #options="{ option }">
            <div class="d-flex">
              <CIcon class="me-3" :icon="flags[option.value]" size="xl" /> {{ option.label }}
            </div>
          </template>
        </CMultiSelect>
      </CCol>
      <CCol :md="6">
        <CMultiSelect
          :label="c[13]"
          :multiple="false"
          :options="availableCities"
          options-style="text"
          reset-selection-on-options-change
        />
      </CCol>
    </CRow>
  </TestDocCard>
  <h2 id="disabled">Disabled</h2>
  <TestDocCard :code="ex[18][0]" :pug-code="ex[18][1]">
    <CMultiSelect :options="options2" disabled />
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="ex[19][0]" :pug-code="ex[19][1]">
    <CRow>
      <CCol
        v-for="(item, idx) in sizingCols"
        :key="idx"
        :md="6"
        :class="{ 'mb-3': item.mb }"
      >
        <CMultiSelect :options="options" :selection-type="item.type" :size="item.size" />
      </CCol>
    </CRow>
  </TestDocCard>
  <h2 id="virtual-scroller-1000-records">Virtual Scroller (1000 records)</h2>
  <TestDocCard :code="ex[20][0]" :pug-code="ex[20][1]">
    <CMultiSelect :options="options" :search="false" />
  </TestDocCard>
  <h2 id="external-data">External Data</h2>
  <TestDocCard :code="ex[21][0]" :pug-code="ex[21][1]">
    <CMultiSelect
      :label="c[14]"
      :loading="loading"
      :options="users"
      :search="{
        external: true,
        global: true,
      }"
      :text="c[15]"
      virtual-scroller
      @show="() => getUsers()"
      @filter-change="(value) => getUsers(value)"
    />
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import { cifPl, cifDe, cifUs, cifEs, cifGb } from '@coreui/icons'
import CMultiSelect from '@/coreui/components/CMultiSelect.vue'
import CAlert from '@/coreui/components/CAlert.vue'
import CButton from '@/coreui/components/CButton.vue'
import CRow from '@/coreui/components/CRow.vue'
import CCol from '@/coreui/components/CCol.vue'
import CIcon from '@/coreui/components/CIcon.vue'

const c = [
  'template',
  'CMultiSelect',
  'CAlert',
  'CButton',
  'CRow',
  'CCol',
  'CIcon',
  'Framework',
  'Please select your framework.',
  'global',
  'You can select up to 3 options.',
  'Select frameworks',
  'Select country',
  'Select city',
  'Users',
  'Please select your user.',
  (code) => `<script setup>\n${code}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const labels = ['Angular', 'Bootstrap', 'React.js', 'Vue.js', 'Django', 'Laravel', 'Node.js']

const options = [
  ...labels.slice(0, 4).map((label, value) => ({ value, label })),
  {
    label: 'backend',
    options: labels.slice(4).map((label, idx) => ({ value: idx + 4, label }))
  }
]

const options2 = [
  { value: 0, label: labels[0], selected: true },
  { value: 1, label: labels[1], selected: true, disabled: true },
  { value: 2, label: labels[2] },
  { value: 3, label: labels[3] },
  {
    label: 'backend',
    options: [
      { value: 4, label: labels[4] },
      { value: 5, label: labels[5], selected: true },
      { value: 6, label: labels[6] }
    ]
  }
]

const options14 = [
  { label: 'Frontend', options: options.slice(0, 4) },
  { label: 'Backend', options: options[4].options }
]

const options15 = [
  'angular', 'bootstrap', 'react', 'vue', 'django', 'laravel', 'node'
].map((value, i) => ({ value, label: labels[i] }))

const cities = [
  {
    label: 'United States',
    code: 'us',
    options: [
      { value: 'au', label: 'Austin' },
      { value: 'ch', label: 'Chicago' },
      { value: 'la', label: 'Los Angeles' },
      { value: 'ny', label: 'New York' },
      { value: 'sa', label: 'San Jose' }
    ]
  },
  {
    label: 'United Kingdom',
    code: 'gb',
    options: [
      { value: 'li', label: 'Liverpool' },
      { value: 'lo', label: 'London' },
      { value: 'ma', label: 'Manchester' }
    ]
  }
]

const countries2 = [
  {
    value: 'pl',
    label: 'Poland',
    cities: [
      { value: 'warszawa', label: 'Warszawa' },
      { value: 'krakow', label: 'Kraków' },
      { value: 'lodz', label: 'Łódź' },
      { value: 'wroclaw', label: 'Wrocław' },
      { value: 'poznan', label: 'Poznań' }
    ]
  },
  {
    value: 'de',
    label: 'Germany',
    cities: [
      { value: 'berlin', label: 'Berlin' },
      { value: 'hamburg', label: 'Hamburg' },
      { value: 'munich', label: 'Munich' },
      { value: 'cologne', label: 'Cologne' },
      { value: 'frankfurt', label: 'Frankfurt' }
    ]
  },
  {
    value: 'us',
    label: 'United States',
    cities: [
      { value: 'new_york', label: 'New York' },
      { value: 'los_angeles', label: 'Los Angeles' },
      { value: 'chicago', label: 'Chicago' },
      { value: 'houston', label: 'Houston' },
      { value: 'phoenix', label: 'Phoenix' }
    ]
  },
  {
    value: 'es',
    label: 'Spain',
    cities: [
      { value: 'madrid', label: 'Madrid' },
      { value: 'barcelona', label: 'Barcelona' },
      { value: 'valencia', label: 'Valencia' },
      { value: 'seville', label: 'Seville' },
      { value: 'zaragoza', label: 'Zaragoza' }
    ]
  },
  {
    value: 'gb',
    label: 'United Kingdom',
    cities: [
      { value: 'london', label: 'London' },
      { value: 'birmingham', label: 'Birmingham' },
      { value: 'manchester', label: 'Manchester' },
      { value: 'glasgow', label: 'Glasgow' },
      { value: 'liverpool', label: 'Liverpool' }
    ]
  }
]

const countries = countries2.map(({ value, label }) => ({ value, label }))

const flags = {
  de: cifDe,
  es: cifEs,
  gb: cifGb,
  pl: cifPl,
  us: cifUs
}

const availableCities = ref([])
const setCities = (cities) => {
  availableCities.value = cities
}

const limitReached = ref(false)

const selectionTypes = [
  { id: 'counter', title: 'Counter', ex: 5 },
  { id: 'tags', title: 'Tags', ex: 6 },
  { id: 'text', title: 'Text', ex: 7 }
]

const headerBtns = [
  {
    color: 'primary',
    disabled: (state) => state.selected >= state.total,
    action: (actions) => actions.selectAll(),
    label: (state) => `Select all (${state.total})`
  },
  {
    color: 'secondary',
    disabled: (state) => state.filtered === state.filteredSelected,
    action: (actions) => actions.selectFiltered(),
    label: (state) => `Select filtered (${state.filtered})`
  },
  {
    color: 'secondary',
    variant: 'outline',
    disabled: (state) => state.filteredSelected === 0,
    action: (actions) => actions.deselectFiltered(),
    label: (state) => `Deselect filtered (${state.filteredSelected})`
  },
  {
    color: 'danger',
    variant: 'outline',
    disabled: (state) => state.selected === 0,
    action: (actions) => actions.deselectAll(),
    label: (state) => `Deselect all (${state.selected})`
  }
]

const sizingCols = [
  { size: 'lg', type: 'counter', mb: true },
  { size: 'lg', mb: true },
  { size: 'sm', type: 'counter' },
  { size: 'sm' }
]

const loading = ref(false)
const users = ref([])
const getUsers = async (name = '') => {
  loading.value = true
  fetch(`https://apitest.coreui.io/demos/users?first_name=${name}`)
    .then((response) => response.json())
    .then((result) => {
      loading.value = false
      users.value = result.records.map((record) => ({
        value: record.id,
        label: record.first_name
      }))
    })
    // not in the md: the external API may be unreachable - stop the spinner instead of leaving an unhandled rejection
    .catch(() => {
      loading.value = false
    })
}

const s = Array(4).fill('')

for (let i = 0; i < 4; i++) {
  s[0] += `  {\n    value: ${i},\n    label: '${labels[i]}',\n  },\n`
}
for (let i = 0; i < 4; i++) {
  const extra = i === 0 ? '    selected: true,\n' : i === 1 ? '    selected: true,\n    disabled: true,\n' : ''
  s[1] += `  {\n    value: ${i},\n    label: '${labels[i]}',\n${extra}  },\n`
}
let b0 = '', b1 = ''
for (let i = 0; i < 3; i++) {
  b0 += `      {\n        value: ${i + 4},\n        label: '${labels[i + 4]}',\n      },\n`
  const extra = i === 1 ? '        selected: true,\n' : ''
  b1 += `      {\n        value: ${i + 4},\n        label: '${labels[i + 4]}',\n${extra}      },\n`
}
s[0] = `const options = [\n${s[0]}  {\n    label: 'backend',\n    options: [\n${b0}    ],\n  },\n]`
s[1] = `const options2 = [\n${s[1]}  {\n    label: 'backend',\n    options: [\n${b1}    ],\n  },\n]`

for (const item of sizingCols) {
  const mbAttr = item.mb ? ' class="mb-3"' : ''
  const mbClass = item.mb ? '.mb-3' : ''
  const typeAttr = item.type ? ` selection-type="${item.type}"` : ''
  s[2] += `\n    <${c[5]} :md="6"${mbAttr}>\n      <${c[1]} :options="options"${typeAttr} size="${item.size}" />\n    </${c[5]}>`
  s[3] += `\n    ${c[5]}${mbClass}(:md="6")\n      ${c[1]}(:options="options"${typeAttr} size="${item.size}")`
}

const options14Code =
  `const options = [\n` +
  options14
    .map(
      (g) =>
        `  {\n    label: '${g.label}',\n    options: [\n` +
        g.options
          .map((o) => `      {\n        value: ${o.value},\n        label: '${o.label}',\n      },`)
          .join('\n') +
        `\n    ],\n  },`
    )
    .join('\n') +
  `\n]`

const options15Code =
  `const options = [\n` +
  options15
    .map((o) => `  {\n    value: '${o.value}',\n    label: '${o.label}',\n  },`)
    .join('\n') +
  `\n]`

const citiesCode =
  `const cities = [\n` +
  cities
    .map(
      (g) =>
        `  {\n    label: '${g.label}',\n    code: '${g.code}',\n    options: [\n` +
        g.options
          .map((o) => `      {\n        value: '${o.value}',\n        label: '${o.label}',\n      },`)
          .join('\n') +
        `\n    ],\n  },`
    )
    .join('\n') +
  `\n]`

const countriesCode =
  `const countries = [\n` +
  countries
    .map((c) => `  {\n    value: '${c.value}',\n    label: '${c.label}',\n  },`)
    .join('\n') +
  `\n]`

const flagsCode = `const flags = {\n  de: cifDe,\n  es: cifEs,\n  gb: cifGb,\n  pl: cifPl,\n  us: cifUs,\n}`

const countries2Code =
  `const countries2 = [\n` +
  countries2
    .map(
      (c) =>
        `  {\n    value: '${c.value}',\n    label: '${c.label}',\n    cities: [\n` +
        c.cities.map((ct) => `      { value: '${ct.value}', label: '${ct.label}' },`).join('\n') +
        `\n    ],\n  },`
    )
    .join('\n') +
  `\n]`

const sc = [
  c[16](`import { ${c[1]} } from '@coreui/vue-pro'\n${s[0]}`),
  c[16](`import { ${c[1]} } from '@coreui/vue-pro'\n${s[1]}`),
  c[16](`import { ref } from 'vue'\nimport { ${c[2]} } from '@coreui/vue'\nimport { ${c[1]} } from '@coreui/vue-pro'\n\nconst limitReached = ref(false)\n\n${s[0]}`),
  c[16](`import { ${c[1]} } from '@coreui/vue-pro'\n\n${options14Code}`),
  c[16](`import { ${c[3]} } from '@coreui/vue'\nimport { ${c[1]} } from '@coreui/vue-pro'\n\n${options15Code}`),
  c[16](`import { ${c[4]}, ${c[5]} } from '@coreui/vue'\nimport { ${c[1]} } from '@coreui/vue-pro'\nimport { cifPl, cifDe, cifUs, cifEs, cifGb } from '@coreui/icons'\nimport ${c[6]} from '@coreui/icons-vue'\n${citiesCode}\n${countriesCode}\n${flagsCode}`),
  c[16](`import { ${c[4]}, ${c[5]} } from '@coreui/vue'\nimport { ${c[1]} } from '@coreui/vue-pro'\nimport { ref } from 'vue'\nimport { cifPl, cifDe, cifUs, cifEs, cifGb } from '@coreui/icons'\nimport ${c[6]} from '@coreui/icons-vue'\nconst availableCities = ref([])\n${flagsCode}\n${countries2Code}\nconst setCities = (cities) => {\n  availableCities.value = cities\n}`),
  c[16](`import { ${c[4]}, ${c[5]} } from '@coreui/vue'\nimport { ${c[1]} } from '@coreui/vue-pro'\n${s[0]}`),
  c[16](`import { ${c[1]} } from '@coreui/vue-pro'\nimport { ref } from 'vue'\nconst loading = ref(false)\nconst users = ref([])\nconst getUsers = async (name = '') => {\n  loading.value = true\n  fetch(\`https://apitest.coreui.io/demos/users?first_name=\${name}\`)\n    .then((response) => response.json())\n    .then((result) => {\n      loading.value = false\n      users.value = result.records.map((record) => ({\n        value: record.id,\n        label: record.first_name,\n      }))\n    })\n}`)
]

const singleTag = (attrs, scIdx = 0, pugAttrs = attrs) => [
  `  <${c[1]} ${attrs} />`,
  `  ${c[1]}(${pugAttrs})`,
  scIdx
]

const ex = [
  [
    `  <${c[1]}
    label="${c[7]}"
    :options="options"
    text="${c[8]}"
    search="${c[9]}"
    :value="[2, 3, 5]"
  />`,
    `  ${c[1]}(label="${c[7]}" :options="options" text="${c[8]}" search="${c[9]}" :value="[2, 3, 5]")`,
    0
  ],
  singleTag(':options="options2"', 1),
  singleTag(`:options="options" search="${c[9]}"`, 0),
  singleTag('allow-create-options :options="options"', 0),
  singleTag('clear-search-on-select :options="options"', 0),
  singleTag(':options="options2" selection-type="counter"', 1),
  singleTag(':options="options2" selection-type="tags"', 1),
  singleTag(':options="options2" selection-type="text"', 1),
  singleTag(':options="options" search', 0),
  singleTag(':options="options" search select-all-mode="filtered"', 0),
  singleTag(':options="options" search', 0),
  singleTag(':options="options" search :hide-select-all-on-search-no-results="false"', 0),
  [
    `  <${c[2]}
    v-if="limitReached"
    color="warning"
    dismissible
    @close="
      () => {
        limitReached = false
      }
    "
  >
    ${c[10]}
  </${c[2]}>
  <${c[1]}
    :options="options"
    search
    :selection-limit="3"
    @selection-limit="
      () => {
        limitReached = true
      }
    "
  />`,
    `  ${c[2]}(
    v-if="limitReached"
    color="warning"
    dismissible
    @close=\`
      () => {
        limitReached = false
      }
    \`
  ) ${c[10]}
  ${c[1]}(
    :options="options"
    search
    :selection-limit="3"
    @selection-limit=\`
      () => {
        limitReached = true
      }
    \`
  )`,
    2
  ],
  singleTag(':options="options" search options-groups-selectable', 3),
  [
    `  <${c[1]} :options="options" placeholder="${c[11]}" search>
    <${c[0]} #header="{ state, actions }">
      <div class="d-flex flex-wrap gap-2">
        <${c[3]}
          size="sm"
          color="primary"
          :disabled="state.selected >= state.total"
          @click="actions.selectAll()"
        >
          Select all ({{ state.total }})
        </${c[3]}>
        <${c[3]}
          size="sm"
          color="secondary"
          :disabled="state.filtered === state.filteredSelected"
          @click="actions.selectFiltered()"
        >
          Select filtered ({{ state.filtered }})
        </${c[3]}>
        <${c[3]}
          size="sm"
          color="secondary"
          variant="outline"
          :disabled="state.filteredSelected === 0"
          @click="actions.deselectFiltered()"
        >
          Deselect filtered ({{ state.filteredSelected }})
        </${c[3]}>
        <${c[3]}
          size="sm"
          color="danger"
          variant="outline"
          :disabled="state.selected === 0"
          @click="actions.deselectAll()"
        >
          Deselect all ({{ state.selected }})
        </${c[3]}>
      </div>
    </${c[0]}>
  </${c[1]}>`,
    `  ${c[1]}(:options="options" placeholder="${c[11]}" search)
    ${c[0]}(#header="{ state, actions }")
      div.d-flex.flex-wrap.gap-2
        ${c[3]}(size="sm" color="primary" :disabled="state.selected >= state.total" @click="actions.selectAll()") Select all ({{ state.total }})
        ${c[3]}(size="sm" color="secondary" :disabled="state.filtered === state.filteredSelected" @click="actions.selectFiltered()") Select filtered ({{ state.filtered }})
        ${c[3]}(size="sm" color="secondary" variant="outline" :disabled="state.filteredSelected === 0" @click="actions.deselectFiltered()") Deselect filtered ({{ state.filteredSelected }})
        ${c[3]}(size="sm" color="danger" variant="outline" :disabled="state.selected === 0" @click="actions.deselectAll()") Deselect all ({{ state.selected }})`,
    4
  ],
  singleTag(':multiple="false" :options="options"', 0),
  [
    `  <${c[4]}>
    <${c[5]} :md="6">
      <${c[1]} label="${c[12]}" :options="countries" options-style="text">
        <${c[0]} #options="{ option }">
          <div class="d-flex">
            <${c[6]} class="me-3" :icon="flags[option.value]" size="xl" /> {{ option.label }}
          </div>
        </${c[0]}>
      </${c[1]}>
    </${c[5]}>
    <${c[5]} :md="6">
      <${c[1]} label="${c[13]}" :options="cities">
        <${c[0]} #options-groups="{ option }">
          <div class="d-flex align-items-center">
            <${c[6]} class="me-3" :icon="flags[option.code]" size="xl" /> {{ option.label }}
          </div>
        </${c[0]}>
      </${c[1]}>
    </${c[5]}>
  </${c[4]}>`,
    `  ${c[4]}
    ${c[5]}(:md="6")
      ${c[1]}(label="${c[12]}" :options="countries" options-style="text")
        ${c[0]}(#options="{ option }")
          div.d-flex
            ${c[6]}.me-3(:icon="flags[option.value]" size="xl")
            |  {{ option.label }}
    ${c[5]}(:md="6")
      ${c[1]}(label="${c[13]}" :options="cities")
        ${c[0]}(#options-groups="{ option }")
          div.d-flex.align-items-center
            ${c[6]}.me-3(:icon="flags[option.code]" size="xl")
            |  {{ option.label }}`,
    5
  ],
  [
    `  <${c[4]}>
    <${c[5]} :md="6">
      <${c[1]}
        label="${c[12]}"
        :multiple="false"
        :options="countries2"
        options-style="text"
        @change="(country) => setCities(country.length ? country[0].cities : [])"
      >
        <${c[0]} #options="{ option }">
          <div class="d-flex">
            <${c[6]} class="me-3" :icon="flags[option.value]" size="xl" /> {{ option.label }}
          </div>
        </${c[0]}>
      </${c[1]}>
    </${c[5]}>
    <${c[5]} :md="6">
      <${c[1]}
        label="${c[13]}"
        :multiple="false"
        :options="availableCities"
        options-style="text"
        reset-selection-on-options-change
      />
    </${c[5]}>
  </${c[4]}>`,
    `  ${c[4]}
    ${c[5]}(:md="6")
      ${c[1]}(label="${c[12]}" :multiple="false" :options="countries2" options-style="text" @change="(country) => setCities(country.length ? country[0].cities : [])")
        ${c[0]}(#options="{ option }")
          div.d-flex
            ${c[6]}.me-3(:icon="flags[option.value]" size="xl")
            |  {{ option.label }}
    ${c[5]}(:md="6")
      ${c[1]}(label="${c[13]}" :multiple="false" :options="availableCities" options-style="text" reset-selection-on-options-change)`,
    6
  ],
  singleTag(':options="options2" disabled', 1),
  [
    `  <${c[4]}>${s[2]}\n  </${c[4]}>`,
    `  ${c[4]}${s[3]}`,
    7
  ],
  singleTag(':options="options" :search="false"', 0),
  [
    `  <${c[1]}
    label="${c[14]}"
    :loading="loading"
    :options="users"
    :search="{
      external: true,
      global: true,
    }"
    text="${c[15]}"
    virtual-scroller
    @show="() => getUsers()"
    @filter-change="(value) => getUsers(value)"
  />`,
    `  ${c[1]}(
    label="${c[14]}"
    :loading="loading"
    :options="users"
    :search=\`{
      external: true,
      global: true,
    }\`
    text="${c[15]}"
    virtual-scroller
    @show="() => getUsers()"
    @filter-change="(value) => getUsers(value)"
  )`,
    8
  ]
].map(([h, p, i]) => [c[17](h, sc[i]), c[18](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    note: '最外層是 CFormControlWrapper（inheritAttrs: false）且未綁定 $attrs，因此 class、style 等額外屬性不會套用到任何元素；元件只讀取 aria-label、aria-labelledby（套用在 role="combobox" 的容器）與 aria-describedby（轉傳給 CFormControlWrapper）。元件內含一個隱藏的原生 <select>（id、name、required 套用於此），選取結果會同步到其中。沒有 modelValue／v-model，選取結果透過 change 事件取得。',
    props: [
      {
        name: 'allowCreateOptions',
        type: 'boolean',
        default: 'false',
        desc: '允許在搜尋框輸入文字後按 Enter 建立新選項：value 為「小寫並把空白換成 -」的字串（重複時加 -1、-2…），label 為搜尋框內已轉成小寫的文字，並標記 custom: true；找不到任何符合選項時，下拉清單會顯示這個待建立的項目。'
      },
      {
        name: 'ariaCleanerLabel',
        type: 'string',
        default: "'Clear all selections'",
        desc: '清除全部按鈕的 aria-label。'
      },
      {
        name: 'ariaIndicatorLabel',
        type: 'string',
        default: "'Toggle dropdown'",
        desc: '展開／收合指示按鈕的 aria-label。'
      },
      {
        name: 'ariaSearchLabel',
        type: 'string',
        default: "'Search options'",
        desc: '搜尋輸入框的 aria-label。'
      },
      {
        name: 'ariaTagDeleteLabel',
        type: 'string',
        default: "'Remove'",
        desc: '標籤（tags）刪除按鈕 aria-label 的前綴，實際為「前綴 + 空白 + 選項 label」。'
      },
      {
        name: 'cleaner',
        type: 'boolean',
        default: 'true',
        desc: '有選取項目且未 disabled 時顯示清除全部按鈕；點擊後取消所有選取，但被停用（disabled）的已選項目會保留。'
      },
      {
        name: 'clearSearchOnSelect',
        type: 'boolean',
        default: 'false',
        desc: '多選時，選取（或取消）選項後清空搜尋字串並重新聚焦搜尋框；建立的自訂選項不論此設定都會清空搜尋字串。'
      },
      {
        name: 'container',
        type: 'string | HTMLElement',
        default: "'body'",
        desc: 'teleport 為 true 時，下拉清單搬移到的目標（選擇器字串或元素）；teleport 為 false 時無作用。'
      },
      {
        name: 'deselectAllLabel',
        type: 'string',
        default: "'Deselect all'",
        desc: '全選按鈕在「已全部選取」且不是過濾狀態時顯示的文字。'
      },
      {
        name: 'deselectFilteredLabel',
        type: 'string',
        default: "'Deselect filtered'",
        desc: '全選按鈕在 selectAllMode="filtered"、搜尋過濾生效且已全部選取時顯示的文字。'
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        desc: '停用元件：無法開啟下拉、輸入搜尋或移除已選項目，不顯示清除按鈕。'
      },
      {
        name: 'feedback',
        type: 'string',
        desc: '一般回饋文字；只有在 valid 或 invalid 為 true 時才會顯示（由 CFormControlWrapper 渲染）。'
      },
      {
        name: 'feedbackInvalid',
        type: 'string',
        desc: '無效狀態的回饋文字；有值就會顯示（不需要搭配 invalid 才渲染，樣式為無效）。'
      },
      {
        name: 'feedbackValid',
        type: 'string',
        desc: '有效狀態的回饋文字；有值就會顯示（不需要搭配 valid 才渲染，樣式為有效）。'
      },
      {
        name: 'hideSelectAllOnSearchNoResults',
        type: 'boolean',
        default: 'true',
        desc: '搜尋沒有任何結果時隱藏預設的全選按鈕；設為 false 則仍顯示。使用 header slot 時不受影響（slot 一律渲染）。'
      },
      {
        name: 'id',
        type: 'string',
        desc: '隱藏原生 select 的 id、label 的 for 與搜尋框 id（search-{id}）；未提供時使用 useId() 產生。'
      },
      {
        name: 'invalid',
        type: 'boolean',
        default: 'false',
        desc: '套用無效樣式（is-invalid），並傳給 CFormControlWrapper 以顯示 feedback／feedbackInvalid。'
      },
      {
        name: 'label',
        type: 'string',
        desc: '元件上方的標籤文字。'
      },
      {
        name: 'loading',
        type: 'boolean',
        default: 'false',
        desc: '在選項清單上覆蓋載入中遮罩（CElementCover），常搭配 search="external" 非同步載入。'
      },
      {
        name: 'multiple',
        type: 'boolean',
        default: 'true',
        desc: '是否多選；設為 false 為單選：選取後關閉下拉，選取項顯示為搜尋框的 placeholder（search 為 false 時顯示為文字），且不顯示全選按鈕、群組勾選與 selectionLimit。'
      },
      {
        name: 'name',
        type: 'string',
        desc: '隱藏原生 select 的 name 屬性。'
      },
      {
        name: 'options',
        type: '({ value: string | number, label: string, disabled?: boolean, selected?: boolean } | { label: string, options: Option[], disabled?: boolean })[]',
        default: '[]',
        desc: '選項清單。一般選項以 label 顯示、value 作為識別值（必須存在，沒有 value 的物件會被視為群組），disabled 為 true 時無法選取，selected 為 true 時作為初始選取（未被 value prop 覆蓋時）；含 options 陣列的物件為群組（label 為群組標題，disabled 會傳遞給底下所有選項）。搜尋只比對 label（不分大小寫、包含即符合）。'
      },
      {
        name: 'optionsGroupsSelectable',
        type: 'boolean',
        default: 'false',
        desc: '群組標題可點擊，一次選取或取消該群組內所有未停用的選項；只在多選（multiple）、未停用的群組且 optionsGroupsStyle 為 \'checkbox\' 時生效。'
      },
      {
        name: 'optionsGroupsStyle',
        type: "'checkbox' | 'text'",
        default: "'checkbox'",
        desc: '群組標題樣式；\'checkbox\' 顯示可勾選方塊（搭配 optionsGroupsSelectable 才可點擊），\'text\' 為純文字。'
      },
      {
        name: 'optionsMaxHeight',
        type: 'number | string',
        default: "'auto'",
        desc: '選項清單的最大高度，直接設定為 style max-height 並使清單可捲動（overflow: scroll）；為 \'auto\' 時不限制。使用字串並帶單位（如 \'200px\'）最保險。'
      },
      {
        name: 'optionsStyle',
        type: "'checkbox' | 'text'",
        default: "'checkbox'",
        desc: '選項樣式；\'checkbox\' 在每個選項前顯示勾選方塊，\'text\' 為純文字（以高亮表示選取）。'
      },
      {
        name: 'placeholder',
        type: 'string',
        default: "'Select...'",
        desc: '尚未選取任何項目時顯示的提示文字（有搜尋框時為搜尋框 placeholder，無搜尋時為 span文字）。'
      },
      {
        name: 'required',
        type: 'boolean',
        default: 'false',
        desc: '隱藏原生 select 的 required 屬性。'
      },
      {
        name: 'resetSelectionOnOptionsChange',
        type: 'boolean',
        default: 'false',
        desc: 'options 內容變動時清空目前選取（清空本身會觸發 change，參數為空陣列）。注意：判斷依據包含 value prop 的變動，value 改變時也會一併清空。'
      },
      {
        name: 'search',
        type: "boolean | 'external' | 'global' | { external?: boolean, global?: boolean }",
        default: 'true',
        desc: "搜尋模式。true 顯示搜尋框並內建過濾；false 不顯示搜尋框（輸入群組改為可 Tab 聚焦）；'external'（或 external: true）不在元件內過濾 options（僅過濾自訂建立的選項），改由外部依 filterChange 更新 options；'global'（或 global: true）在頁面上按下字元、Backspace、Delete 時自動聚焦搜尋框。"
      },
      {
        name: 'searchNoResultsLabel',
        type: 'string',
        default: "'no items'",
        desc: '沒有任何可顯示選項時，清單內顯示的文字。'
      },
      {
        name: 'selectAll',
        type: 'boolean',
        default: 'true',
        desc: '多選時在下拉清單頂部顯示全選按鈕；設為 false 隱藏（提供 header slot 時仍會渲染 slot）。'
      },
      {
        name: 'selectAllLabel',
        type: 'string',
        default: "'Select all'",
        desc: '全選按鈕在尚未全部選取且不是過濾狀態時顯示的文字。'
      },
      {
        name: 'selectAllMode',
        type: "'all' | 'filtered'",
        default: "'all'",
        desc: "全選按鈕作用範圍：'all' 對所有未停用的選項；'filtered' 只對目前搜尋過濾後的結果，且過濾生效時按鈕文字改用 selectFilteredLabel／deselectFilteredLabel。"
      },
      {
        name: 'selectAllStyle',
        type: "'checkbox' | 'text'",
        default: "'checkbox'",
        desc: "全選按鈕樣式；'checkbox' 顯示可表示全選／部分選取的方塊，'text' 為純文字按鈕。"
      },
      {
        name: 'selectFilteredLabel',
        type: 'string',
        default: "'Select filtered'",
        desc: '全選按鈕在 selectAllMode="filtered"、搜尋過濾生效且尚未全部選取時顯示的文字。'
      },
      {
        name: 'selectionLimit',
        type: 'number | null',
        default: 'null',
        desc: '多選時最多可選取的數量；達到上限後再選取新項目不會加入並觸發 selectionLimit 事件，全選／群組選取則只會補到上限為止。null 表示不限制。'
      },
      {
        name: 'selectionType',
        type: "'tags' | 'counter' | 'text'",
        default: "'tags'",
        desc: "已選項目的呈現方式（僅多選）：'tags' 顯示可刪除的標籤；'counter' 顯示「數量 + selectionTypeCounterText」；'text' 以逗號串接 label。"
      },
      {
        name: 'selectionTypeCounterText',
        type: 'string',
        default: "'item(s) selected'",
        desc: "selectionType 為 'counter' 時接在數量後面的文字。"
      },
      {
        name: 'size',
        type: "'sm' | 'lg'",
        desc: '元件尺寸，套用 form-multi-select-{size} 樣式。'
      },
      {
        name: 'teleport',
        type: 'boolean',
        default: 'false',
        desc: '把下拉清單 teleport 到 container 指定的位置，最小寬度會設為輸入群組寬度；適合避免被父層 overflow 裁切。'
      },
      {
        name: 'text',
        type: 'string',
        desc: '元件下方的說明文字。'
      },
      {
        name: 'tooltipFeedback',
        type: 'boolean',
        default: 'false',
        desc: '回饋訊息改用浮動提示（tooltip）樣式顯示。'
      },
      {
        name: 'valid',
        type: 'boolean',
        default: 'false',
        desc: '套用有效樣式（is-valid），並傳給 CFormControlWrapper 以顯示 feedback。'
      },
      {
        name: 'value',
        type: 'string | number | (string | number)[]',
        desc: '非 v-model 的受控選取值，依選項的 value 比對：傳入陣列時，陣列內的選項會被選取、陣列外的選項會被取消選取（空陣列等於清空）；傳入單一值時只會選取符合的選項，不會取消其他已選項。選取變動會透過 change 事件回報，但不會有 update:value，使用者操作後需自行以 change 更新。'
      },
      {
        name: 'virtualScroller',
        type: 'boolean',
        default: 'false',
        desc: '改用 CVirtualScroller 渲染選項清單，適合大量選項。'
      },
      {
        name: 'visible',
        type: 'boolean',
        default: 'false',
        desc: '控制下拉清單顯示（含初次掛載時）；prop 變 true 開啟、變 false 關閉。非 v-model，使用者操作造成的開關需監聽 show／hide 事件。'
      },
      {
        name: 'visibleItems',
        type: 'number',
        default: '10',
        desc: '啟用 virtualScroller 時，清單同時可見的選項數量。'
      }
    ],
    events: [
      {
        name: 'change',
        args: '(selected: { value: string | number, label: string, disabled?: boolean, custom?: boolean }[])',
        desc: '選取結果改變時觸發（使用者操作、全選、清除、建立選項，以及 value／options 的 selected 同步造成的變動都會），參數為目前所有已選取的選項物件陣列；單選時最多一筆。'
      },
      {
        name: 'filterChange',
        args: '(value: string)',
        desc: '搜尋框輸入內容時觸發，參數為輸入的原始字串（未轉小寫）；搭配 search="external" 取得關鍵字以載入資料。'
      },
      {
        name: 'selectionLimit',
        args: '(limit: number)',
        desc: '多選時嘗試選取超過 selectionLimit 時觸發，參數為 selectionLimit 的值。'
      },
      {
        name: 'show',
        desc: '下拉清單展開時觸發。'
      },
      {
        name: 'hide',
        desc: '下拉清單關閉時觸發（包含單選選取後、按 Esc、點擊元件外部、Tab 離開等情況）。'
      }
    ],
    slots: [
      {
        name: 'header',
        desc: 'Scoped slot，取代下拉清單頂部的預設全選按鈕（提供後不論 multiple、selectAll 一律渲染，點擊 slot 區域不會關閉清單）。slot props：{ state: { selected: number（已選數量）, total: number（所有未停用選項數量）, filtered: number（過濾後未停用選項數量）, filteredSelected: number（過濾結果中已選數量） }, actions: { selectAll(), deselectAll(), selectFiltered(), deselectFiltered() } }。'
      },
      {
        name: 'options',
        desc: 'Scoped slot，slot props：{ option }（option 為選項物件，含 value、label 等欄位），自訂單一選項的內容。'
      },
      {
        name: 'options-groups',
        desc: 'Scoped slot，slot props：{ option }（option 為群組物件，含 label 與 options），自訂群組標題的內容。'
      }
    ]
  }
]
</script>
