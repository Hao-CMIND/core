<template>
  <h2 id="examples">Examples</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CMultiSelect
      label="Framework"
      :options="options1"
      text="Please select your framework."
      search="global"
      :value="[2, 3, 5]"
    />
  </TestDocCard>
  <h2 id="search">Search</h2>
  <h3 id="disable-search">Disable search</h3>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CMultiSelect :options="options22" />
  </TestDocCard>
  <h3 id="global-search">Global search</h3>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CMultiSelect :options="options3" search="global" />
  </TestDocCard>
  <h2 id="modes">Modes</h2>
  <h3 id="allow-create-options">Allow create options</h3>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CMultiSelect allow-create-options :options="options4" />
  </TestDocCard>
  <h3 id="clear-search-on-select">Clear search on select</h3>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CMultiSelect clear-search-on-select :options="options5" />
  </TestDocCard>
  <h2 id="selection-types">Selection types</h2>
  <h3 id="counter">Counter</h3>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CMultiSelect :options="options26" selection-type="counter" />
  </TestDocCard>
  <h3 id="tags">Tags</h3>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CMultiSelect :options="options27" selection-type="tags" />
  </TestDocCard>
  <h3 id="text">Text</h3>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <CMultiSelect :options="options28" selection-type="text" />
  </TestDocCard>
  <h2 id="select-all">Select all</h2>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <CMultiSelect :options="options9" search />
  </TestDocCard>
  <h3 id="acting-on-filtered-options">Acting on filtered options</h3>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <CMultiSelect :options="options10" search select-all-mode="filtered" />
  </TestDocCard>
  <h3 id="hiding-select-all-when-search-has-no-results">Hiding select all when search has no results</h3>
  <TestDocCard :code="example11Code" :pug-code="example11PugCode">
    <CMultiSelect :options="options11" search />
  </TestDocCard>
  <TestDocCard :code="example12Code" :pug-code="example12PugCode">
    <CMultiSelect :options="options12" search :hide-select-all-on-search-no-results="false" />
  </TestDocCard>
  <h2 id="selection-limit">Selection limit</h2>
  <TestDocCard :code="example13Code" :pug-code="example13PugCode">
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
      You can select up to 3 options.
    </CAlert>
    <CMultiSelect
      :options="options13"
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
  <TestDocCard :code="example14Code" :pug-code="example14PugCode">
    <CMultiSelect :options="options14" search options-groups-selectable />
  </TestDocCard>
  <h2 id="custom-dropdown-header">Custom dropdown header</h2>
  <TestDocCard :code="example15Code" :pug-code="example15PugCode">
    <CMultiSelect :options="options15" placeholder="Select frameworks" search>
      <template #header="{ state, actions }">
        <div class="d-flex flex-wrap gap-2">
          <CButton
            size="sm"
            color="primary"
            :disabled="state.selected >= state.total"
            @click="actions.selectAll()"
          >
            Select all ({{ state.total }})
          </CButton>
          <CButton
            size="sm"
            color="secondary"
            :disabled="state.filtered === state.filteredSelected"
            @click="actions.selectFiltered()"
          >
            Select filtered ({{ state.filtered }})
          </CButton>
          <CButton
            size="sm"
            color="secondary"
            variant="outline"
            :disabled="state.filteredSelected === 0"
            @click="actions.deselectFiltered()"
          >
            Deselect filtered ({{ state.filteredSelected }})
          </CButton>
          <CButton
            size="sm"
            color="danger"
            variant="outline"
            :disabled="state.selected === 0"
            @click="actions.deselectAll()"
          >
            Deselect all ({{ state.selected }})
          </CButton>
        </div>
      </template>
    </CMultiSelect>
  </TestDocCard>
  <h2 id="single-selection">Single Selection</h2>
  <TestDocCard :code="example16Code" :pug-code="example16PugCode">
    <CMultiSelect :multiple="false" :options="options16" />
  </TestDocCard>
  <h2 id="custom-options-and-options-group-labels">Custom options and options group labels</h2>
  <TestDocCard :code="example17Code" :pug-code="example17PugCode">
    <CRow>
      <CCol :md="6">
        <CMultiSelect label="Select country" :options="countries" options-style="text">
          <template #options="{ option }">
            <div class="d-flex">
              <CIcon class="me-3" :icon="flags17[option.value]" size="xl" /> {{ option.label }}
            </div>
          </template>
        </CMultiSelect>
      </CCol>
      <CCol :md="6">
        <CMultiSelect label="Select city" :options="cities">
          <template #options-groups="{ option }">
            <div class="d-flex align-items-center">
              <CIcon class="me-3" :icon="flags17[option.code]" size="xl" /> {{ option.label }}
            </div>
          </template>
        </CMultiSelect>
      </CCol>
    </CRow>
  </TestDocCard>
  <h2 id="coordinated-selection">Coordinated selection</h2>
  <TestDocCard :code="example18Code" :pug-code="example18PugCode">
    <CRow>
      <CCol :md="6">
        <CMultiSelect
          label="Select country"
          :multiple="false"
          :options="countries2"
          options-style="text"
          @change="(country) => setCities(country.length ? country[0].cities : [])"
        >
          <template #options="{ option }">
            <div class="d-flex">
              <CIcon class="me-3" :icon="flags18[option.value]" size="xl" /> {{ option.label }}
            </div>
          </template>
        </CMultiSelect>
      </CCol>
      <CCol :md="6">
        <CMultiSelect
          label="Select city"
          :multiple="false"
          :options="availableCities"
          options-style="text"
          reset-selection-on-options-change
        />
      </CCol>
    </CRow>
  </TestDocCard>
  <h2 id="disabled">Disabled</h2>
  <TestDocCard :code="example19Code" :pug-code="example19PugCode">
    <CMultiSelect :options="options219" disabled />
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="example20Code" :pug-code="example20PugCode">
    <CRow>
      <CCol :md="6" class="mb-3">
        <CMultiSelect :options="options20" selection-type="counter" size="lg" />
      </CCol>
      <CCol :md="6" class="mb-3">
        <CMultiSelect :options="options20" size="lg" />
      </CCol>
      <CCol :md="6">
        <CMultiSelect :options="options20" selection-type="counter" size="sm" />
      </CCol>
      <CCol :md="6">
        <CMultiSelect :options="options20" size="sm" />
      </CCol>
    </CRow>
  </TestDocCard>
  <h2 id="virtual-scroller-1000-records">Virtual Scroller (1000 records)</h2>
  <TestDocCard :code="example21Code" :pug-code="example21PugCode">
    <CMultiSelect :options="options21" :search="false" />
  </TestDocCard>
  <h2 id="external-data">External Data</h2>
  <TestDocCard :code="example22Code" :pug-code="example22PugCode">
    <CMultiSelect
      label="Users"
      :loading="loading"
      :options="users"
      :search="{
        external: true,
        global: true,
      }"
      text="Please select your user."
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

// example 1 (renamed: options->options1)
const options1 = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]

// example 2 (renamed: options2->options22)
const options22 = [
  {
    value: 0,
    label: 'Angular',
    selected: true,
  },
  {
    value: 1,
    label: 'Bootstrap',
    selected: true,
    disabled: true,
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
        selected: true,
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]

// example 3 (renamed: options->options3)
const options3 = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]

// example 4 (renamed: options->options4)
const options4 = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]

// example 5 (renamed: options->options5)
const options5 = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]

// example 6 (renamed: options2->options26)
const options26 = [
  {
    value: 0,
    label: 'Angular',
    selected: true,
  },
  {
    value: 1,
    label: 'Bootstrap',
    selected: true,
    disabled: true,
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
        selected: true,
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]

// example 7 (renamed: options2->options27)
const options27 = [
  {
    value: 0,
    label: 'Angular',
    selected: true,
  },
  {
    value: 1,
    label: 'Bootstrap',
    selected: true,
    disabled: true,
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
        selected: true,
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]

// example 8 (renamed: options2->options28)
const options28 = [
  {
    value: 0,
    label: 'Angular',
    selected: true,
  },
  {
    value: 1,
    label: 'Bootstrap',
    selected: true,
    disabled: true,
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
        selected: true,
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]

// example 9 (renamed: options->options9)
const options9 = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]

// example 10 (renamed: options->options10)
const options10 = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]

// example 11 (renamed: options->options11)
const options11 = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]

// example 12 (renamed: options->options12)
const options12 = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]

// example 13 (renamed: options->options13)
const limitReached = ref(false)

const options13 = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]

// example 14 (renamed: options->options14)
const options14 = [
  {
    label: 'Frontend',
    options: [
      {
        value: 0,
        label: 'Angular',
      },
      {
        value: 1,
        label: 'Bootstrap',
      },
      {
        value: 2,
        label: 'React.js',
      },
      {
        value: 3,
        label: 'Vue.js',
      },
    ],
  },
  {
    label: 'Backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]

// example 15 (renamed: options->options15)
const options15 = [
  {
    value: 'angular',
    label: 'Angular',
  },
  {
    value: 'bootstrap',
    label: 'Bootstrap',
  },
  {
    value: 'react',
    label: 'React.js',
  },
  {
    value: 'vue',
    label: 'Vue.js',
  },
  {
    value: 'django',
    label: 'Django',
  },
  {
    value: 'laravel',
    label: 'Laravel',
  },
  {
    value: 'node',
    label: 'Node.js',
  },
]

// example 16 (renamed: options->options16)
const options16 = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]

// example 17 (renamed: flags->flags17)
const cities = [
  {
    label: 'United States',
    code: 'us',
    options: [
      {
        value: 'au',
        label: 'Austin',
      },
      {
        value: 'ch',
        label: 'Chicago',
      },
      {
        value: 'la',
        label: 'Los Angeles',
      },
      {
        value: 'ny',
        label: 'New York',
      },
      {
        value: 'sa',
        label: 'San Jose',
      },
    ],
  },
  {
    label: 'United Kingdom',
    code: 'gb',
    options: [
      {
        value: 'li',
        label: 'Liverpool',
      },
      {
        value: 'lo',
        label: 'London',
      },
      {
        value: 'ma',
        label: 'Manchester',
      },
    ],
  },
]
const countries = [
  {
    value: 'pl',
    label: 'Poland',
  },
  {
    value: 'de',
    label: 'Germany',
  },
  {
    value: 'us',
    label: 'United States',
  },
  {
    value: 'es',
    label: 'Spain',
  },
  {
    value: 'gb',
    label: 'United Kingdom',
  },
]
const flags17 = {
  de: cifDe,
  es: cifEs,
  gb: cifGb,
  pl: cifPl,
  us: cifUs,
}

// example 18 (renamed: flags->flags18)
const availableCities = ref([])
const flags18 = {
  de: cifDe,
  es: cifEs,
  gb: cifGb,
  pl: cifPl,
  us: cifUs,
}
const countries2 = [
  {
    value: 'pl',
    label: 'Poland',
    cities: [
      { value: 'warszawa', label: 'Warszawa' },
      { value: 'krakow', label: 'Kraków' },
      { value: 'lodz', label: 'Łódź' },
      { value: 'wroclaw', label: 'Wrocław' },
      { value: 'poznan', label: 'Poznań' },
    ],
  },
  {
    value: 'de',
    label: 'Germany',
    cities: [
      { value: 'berlin', label: 'Berlin' },
      { value: 'hamburg', label: 'Hamburg' },
      { value: 'munich', label: 'Munich' },
      { value: 'cologne', label: 'Cologne' },
      { value: 'frankfurt', label: 'Frankfurt' },
    ],
  },
  {
    value: 'us',
    label: 'United States',
    cities: [
      { value: 'new_york', label: 'New York' },
      { value: 'los_angeles', label: 'Los Angeles' },
      { value: 'chicago', label: 'Chicago' },
      { value: 'houston', label: 'Houston' },
      { value: 'phoenix', label: 'Phoenix' },
    ],
  },
  {
    value: 'es',
    label: 'Spain',
    cities: [
      { value: 'madrid', label: 'Madrid' },
      { value: 'barcelona', label: 'Barcelona' },
      { value: 'valencia', label: 'Valencia' },
      { value: 'seville', label: 'Seville' },
      { value: 'zaragoza', label: 'Zaragoza' },
    ],
  },
  {
    value: 'gb',
    label: 'United Kingdom',
    cities: [
      { value: 'london', label: 'London' },
      { value: 'birmingham', label: 'Birmingham' },
      { value: 'manchester', label: 'Manchester' },
      { value: 'glasgow', label: 'Glasgow' },
      { value: 'liverpool', label: 'Liverpool' },
    ],
  },
]
const setCities = (cities) => {
  availableCities.value = cities
}

// example 19 (renamed: options2->options219)
const options219 = [
  {
    value: 0,
    label: 'Angular',
    selected: true,
  },
  {
    value: 1,
    label: 'Bootstrap',
    selected: true,
    disabled: true,
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
        selected: true,
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]

// example 20 (renamed: options->options20)
const options20 = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]

// example 21 (renamed: options->options21)
const options21 = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]

// example 22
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
        label: record.first_name,
      }))
    })
    // not in the md: the external API may be unreachable - stop the spinner instead of leaving an unhandled rejection
    .catch(() => {
      loading.value = false
    })
}

// ---- example code: generated verbatim from doc/multi-select.md; do not edit by hand ----
const example1Code = `<template>
  <CMultiSelect
    label="Framework"
    :options="options"
    text="Please select your framework."
    search="global"
    :value="[2, 3, 5]"
  />
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example1PugCode = `<template lang="pug">
  CMultiSelect(label="Framework" :options="options" text="Please select your framework." search="global" :value="[2, 3, 5]")
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

const example2Code = `<template>
  <CMultiSelect :options="options2" />
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options2 = [
  {
    value: 0,
    label: 'Angular',
    selected: true,
  },
  {
    value: 1,
    label: 'Bootstrap',
    selected: true,
    disabled: true,
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
        selected: true,
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example2PugCode = `<template lang="pug">
  CMultiSelect(:options="options2")
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options2 = [
  {
    value: 0,
    label: 'Angular',
    selected: true,
  },
  {
    value: 1,
    label: 'Bootstrap',
    selected: true,
    disabled: true,
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
        selected: true,
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

const example3Code = `<template>
  <CMultiSelect :options="options" search="global" />
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example3PugCode = `<template lang="pug">
  CMultiSelect(:options="options" search="global")
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

const example4Code = `<template>
  <CMultiSelect allow-create-options :options="options" />
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example4PugCode = `<template lang="pug">
  CMultiSelect(allow-create-options :options="options")
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

const example5Code = `<template>
  <CMultiSelect clear-search-on-select :options="options" />
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example5PugCode = `<template lang="pug">
  CMultiSelect(clear-search-on-select :options="options")
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

const example6Code = `<template>
  <CMultiSelect :options="options2" selection-type="counter" />
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options2 = [
  {
    value: 0,
    label: 'Angular',
    selected: true,
  },
  {
    value: 1,
    label: 'Bootstrap',
    selected: true,
    disabled: true,
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
        selected: true,
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example6PugCode = `<template lang="pug">
  CMultiSelect(:options="options2" selection-type="counter")
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options2 = [
  {
    value: 0,
    label: 'Angular',
    selected: true,
  },
  {
    value: 1,
    label: 'Bootstrap',
    selected: true,
    disabled: true,
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
        selected: true,
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

const example7Code = `<template>
  <CMultiSelect :options="options2" selection-type="tags" />
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options2 = [
  {
    value: 0,
    label: 'Angular',
    selected: true,
  },
  {
    value: 1,
    label: 'Bootstrap',
    selected: true,
    disabled: true,
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
        selected: true,
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example7PugCode = `<template lang="pug">
  CMultiSelect(:options="options2" selection-type="tags")
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options2 = [
  {
    value: 0,
    label: 'Angular',
    selected: true,
  },
  {
    value: 1,
    label: 'Bootstrap',
    selected: true,
    disabled: true,
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
        selected: true,
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

const example8Code = `<template>
  <CMultiSelect :options="options2" selection-type="text" />
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options2 = [
  {
    value: 0,
    label: 'Angular',
    selected: true,
  },
  {
    value: 1,
    label: 'Bootstrap',
    selected: true,
    disabled: true,
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
        selected: true,
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example8PugCode = `<template lang="pug">
  CMultiSelect(:options="options2" selection-type="text")
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options2 = [
  {
    value: 0,
    label: 'Angular',
    selected: true,
  },
  {
    value: 1,
    label: 'Bootstrap',
    selected: true,
    disabled: true,
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
        selected: true,
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

const example9Code = `<template>
  <CMultiSelect :options="options" search />
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example9PugCode = `<template lang="pug">
  CMultiSelect(:options="options" search)
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

const example10Code = `<template>
  <CMultiSelect :options="options" search select-all-mode="filtered" />
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example10PugCode = `<template lang="pug">
  CMultiSelect(:options="options" search select-all-mode="filtered")
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

const example11Code = `<template>
  <CMultiSelect :options="options" search />
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example11PugCode = `<template lang="pug">
  CMultiSelect(:options="options" search)
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

const example12Code = `<template>
  <CMultiSelect :options="options" search :hide-select-all-on-search-no-results="false" />
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example12PugCode = `<template lang="pug">
  CMultiSelect(:options="options" search :hide-select-all-on-search-no-results="false")
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

const example13Code = `<template>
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
    You can select up to 3 options.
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
</template>

<script setup>
import { ref } from 'vue'
import { CAlert } from '@coreui/vue'
import { CMultiSelect } from '@coreui/vue-pro'

const limitReached = ref(false)

const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example13PugCode = `<template lang="pug">
  CAlert(
    v-if="limitReached"
    color="warning"
    dismissible
    @close=\`
      () => {
        limitReached = false
      }
    \`
  ) You can select up to 3 options.
  CMultiSelect(
    :options="options"
    search
    :selection-limit="3"
    @selection-limit=\`
      () => {
        limitReached = true
      }
    \`
  )
</template>

<script setup>
import { ref } from 'vue'
import { CAlert } from '@coreui/vue'
import { CMultiSelect } from '@coreui/vue-pro'

const limitReached = ref(false)

const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

const example14Code = `<template>
  <CMultiSelect :options="options" search options-groups-selectable />
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'

const options = [
  {
    label: 'Frontend',
    options: [
      {
        value: 0,
        label: 'Angular',
      },
      {
        value: 1,
        label: 'Bootstrap',
      },
      {
        value: 2,
        label: 'React.js',
      },
      {
        value: 3,
        label: 'Vue.js',
      },
    ],
  },
  {
    label: 'Backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example14PugCode = `<template lang="pug">
  CMultiSelect(:options="options" search options-groups-selectable)
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'

const options = [
  {
    label: 'Frontend',
    options: [
      {
        value: 0,
        label: 'Angular',
      },
      {
        value: 1,
        label: 'Bootstrap',
      },
      {
        value: 2,
        label: 'React.js',
      },
      {
        value: 3,
        label: 'Vue.js',
      },
    ],
  },
  {
    label: 'Backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

const example15Code = `<template>
  <CMultiSelect :options="options" placeholder="Select frameworks" search>
    <template #header="{ state, actions }">
      <div class="d-flex flex-wrap gap-2">
        <CButton
          size="sm"
          color="primary"
          :disabled="state.selected >= state.total"
          @click="actions.selectAll()"
        >
          Select all ({{ state.total }})
        </CButton>
        <CButton
          size="sm"
          color="secondary"
          :disabled="state.filtered === state.filteredSelected"
          @click="actions.selectFiltered()"
        >
          Select filtered ({{ state.filtered }})
        </CButton>
        <CButton
          size="sm"
          color="secondary"
          variant="outline"
          :disabled="state.filteredSelected === 0"
          @click="actions.deselectFiltered()"
        >
          Deselect filtered ({{ state.filteredSelected }})
        </CButton>
        <CButton
          size="sm"
          color="danger"
          variant="outline"
          :disabled="state.selected === 0"
          @click="actions.deselectAll()"
        >
          Deselect all ({{ state.selected }})
        </CButton>
      </div>
    </template>
  </CMultiSelect>
</template>

<script setup>
import { CButton } from '@coreui/vue'
import { CMultiSelect } from '@coreui/vue-pro'

const options = [
  {
    value: 'angular',
    label: 'Angular',
  },
  {
    value: 'bootstrap',
    label: 'Bootstrap',
  },
  {
    value: 'react',
    label: 'React.js',
  },
  {
    value: 'vue',
    label: 'Vue.js',
  },
  {
    value: 'django',
    label: 'Django',
  },
  {
    value: 'laravel',
    label: 'Laravel',
  },
  {
    value: 'node',
    label: 'Node.js',
  },
]
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example15PugCode = `<template lang="pug">
  CMultiSelect(:options="options" placeholder="Select frameworks" search)
    template(#header="{ state, actions }")
      div.d-flex.flex-wrap.gap-2
        CButton(size="sm" color="primary" :disabled="state.selected >= state.total" @click="actions.selectAll()")
          | Select all ({{ state.total }})
        CButton(size="sm" color="secondary" :disabled="state.filtered === state.filteredSelected" @click="actions.selectFiltered()")
          | Select filtered ({{ state.filtered }})
        CButton(size="sm" color="secondary" variant="outline" :disabled="state.filteredSelected === 0" @click="actions.deselectFiltered()")
          | Deselect filtered ({{ state.filteredSelected }})
        CButton(size="sm" color="danger" variant="outline" :disabled="state.selected === 0" @click="actions.deselectAll()")
          | Deselect all ({{ state.selected }})
</template>

<script setup>
import { CButton } from '@coreui/vue'
import { CMultiSelect } from '@coreui/vue-pro'

const options = [
  {
    value: 'angular',
    label: 'Angular',
  },
  {
    value: 'bootstrap',
    label: 'Bootstrap',
  },
  {
    value: 'react',
    label: 'React.js',
  },
  {
    value: 'vue',
    label: 'Vue.js',
  },
  {
    value: 'django',
    label: 'Django',
  },
  {
    value: 'laravel',
    label: 'Laravel',
  },
  {
    value: 'node',
    label: 'Node.js',
  },
]
<\/script>`

const example16Code = `<template>
  <CMultiSelect :multiple="false" :options="options" />
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example16PugCode = `<template lang="pug">
  CMultiSelect(:multiple="false" :options="options")
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

const example17Code = `<template>
  <CRow>
    <CCol :md="6">
      <CMultiSelect label="Select country" :options="countries" options-style="text">
        <template #options="{ option }">
          <div class="d-flex">
            <CIcon class="me-3" :icon="flags[option.value]" size="xl" /> {{ option.label }}
          </div>
        </template>
      </CMultiSelect>
    </CCol>
    <CCol :md="6">
      <CMultiSelect label="Select city" :options="cities">
        <template #options-groups="{ option }">
          <div class="d-flex align-items-center">
            <CIcon class="me-3" :icon="flags[option.code]" size="xl" /> {{ option.label }}
          </div>
        </template>
      </CMultiSelect>
    </CCol>
  </CRow>
</template>

<script setup>
import { CRow, CCol } from '@coreui/vue'
import { CMultiSelect } from '@coreui/vue-pro'
import { cifPl, cifDe, cifUs, cifEs, cifGb } from '@coreui/icons'
import CIcon from '@coreui/icons-vue'
const cities = [
  {
    label: 'United States',
    code: 'us',
    options: [
      {
        value: 'au',
        label: 'Austin',
      },
      {
        value: 'ch',
        label: 'Chicago',
      },
      {
        value: 'la',
        label: 'Los Angeles',
      },
      {
        value: 'ny',
        label: 'New York',
      },
      {
        value: 'sa',
        label: 'San Jose',
      },
    ],
  },
  {
    label: 'United Kingdom',
    code: 'gb',
    options: [
      {
        value: 'li',
        label: 'Liverpool',
      },
      {
        value: 'lo',
        label: 'London',
      },
      {
        value: 'ma',
        label: 'Manchester',
      },
    ],
  },
]
const countries = [
  {
    value: 'pl',
    label: 'Poland',
  },
  {
    value: 'de',
    label: 'Germany',
  },
  {
    value: 'us',
    label: 'United States',
  },
  {
    value: 'es',
    label: 'Spain',
  },
  {
    value: 'gb',
    label: 'United Kingdom',
  },
]
const flags = {
  de: cifDe,
  es: cifEs,
  gb: cifGb,
  pl: cifPl,
  us: cifUs,
}
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example17PugCode = `<template lang="pug">
  CRow
    CCol(:md="6")
      CMultiSelect(label="Select country" :options="countries" options-style="text")
        template(#options="{ option }")
          div.d-flex
            CIcon.me-3(:icon="flags[option.value]" size="xl")
            |  {{ option.label }}
    CCol(:md="6")
      CMultiSelect(label="Select city" :options="cities")
        template(#options-groups="{ option }")
          div.d-flex.align-items-center
            CIcon.me-3(:icon="flags[option.code]" size="xl")
            |  {{ option.label }}
</template>

<script setup>
import { CRow, CCol } from '@coreui/vue'
import { CMultiSelect } from '@coreui/vue-pro'
import { cifPl, cifDe, cifUs, cifEs, cifGb } from '@coreui/icons'
import CIcon from '@coreui/icons-vue'
const cities = [
  {
    label: 'United States',
    code: 'us',
    options: [
      {
        value: 'au',
        label: 'Austin',
      },
      {
        value: 'ch',
        label: 'Chicago',
      },
      {
        value: 'la',
        label: 'Los Angeles',
      },
      {
        value: 'ny',
        label: 'New York',
      },
      {
        value: 'sa',
        label: 'San Jose',
      },
    ],
  },
  {
    label: 'United Kingdom',
    code: 'gb',
    options: [
      {
        value: 'li',
        label: 'Liverpool',
      },
      {
        value: 'lo',
        label: 'London',
      },
      {
        value: 'ma',
        label: 'Manchester',
      },
    ],
  },
]
const countries = [
  {
    value: 'pl',
    label: 'Poland',
  },
  {
    value: 'de',
    label: 'Germany',
  },
  {
    value: 'us',
    label: 'United States',
  },
  {
    value: 'es',
    label: 'Spain',
  },
  {
    value: 'gb',
    label: 'United Kingdom',
  },
]
const flags = {
  de: cifDe,
  es: cifEs,
  gb: cifGb,
  pl: cifPl,
  us: cifUs,
}
<\/script>`

const example18Code = `<template>
  <CRow>
    <CCol :md="6">
      <CMultiSelect
        label="Select country"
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
        label="Select city"
        :multiple="false"
        :options="availableCities"
        options-style="text"
        reset-selection-on-options-change
      />
    </CCol>
  </CRow>
</template>

<script setup>
import { CRow, CCol } from '@coreui/vue'
import { CMultiSelect } from '@coreui/vue-pro'
import { ref } from 'vue'
import { cifPl, cifDe, cifUs, cifEs, cifGb } from '@coreui/icons'
import CIcon from '@coreui/icons-vue'
const availableCities = ref([])
const flags = {
  de: cifDe,
  es: cifEs,
  gb: cifGb,
  pl: cifPl,
  us: cifUs,
}
const countries2 = [
  {
    value: 'pl',
    label: 'Poland',
    cities: [
      { value: 'warszawa', label: 'Warszawa' },
      { value: 'krakow', label: 'Kraków' },
      { value: 'lodz', label: 'Łódź' },
      { value: 'wroclaw', label: 'Wrocław' },
      { value: 'poznan', label: 'Poznań' },
    ],
  },
  {
    value: 'de',
    label: 'Germany',
    cities: [
      { value: 'berlin', label: 'Berlin' },
      { value: 'hamburg', label: 'Hamburg' },
      { value: 'munich', label: 'Munich' },
      { value: 'cologne', label: 'Cologne' },
      { value: 'frankfurt', label: 'Frankfurt' },
    ],
  },
  {
    value: 'us',
    label: 'United States',
    cities: [
      { value: 'new_york', label: 'New York' },
      { value: 'los_angeles', label: 'Los Angeles' },
      { value: 'chicago', label: 'Chicago' },
      { value: 'houston', label: 'Houston' },
      { value: 'phoenix', label: 'Phoenix' },
    ],
  },
  {
    value: 'es',
    label: 'Spain',
    cities: [
      { value: 'madrid', label: 'Madrid' },
      { value: 'barcelona', label: 'Barcelona' },
      { value: 'valencia', label: 'Valencia' },
      { value: 'seville', label: 'Seville' },
      { value: 'zaragoza', label: 'Zaragoza' },
    ],
  },
  {
    value: 'gb',
    label: 'United Kingdom',
    cities: [
      { value: 'london', label: 'London' },
      { value: 'birmingham', label: 'Birmingham' },
      { value: 'manchester', label: 'Manchester' },
      { value: 'glasgow', label: 'Glasgow' },
      { value: 'liverpool', label: 'Liverpool' },
    ],
  },
]
const setCities = (cities) => {
  availableCities.value = cities
}
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example18PugCode = `<template lang="pug">
  CRow
    CCol(:md="6")
      CMultiSelect(label="Select country" :multiple="false" :options="countries2" options-style="text" @change="(country) => setCities(country.length ? country[0].cities : [])")
        template(#options="{ option }")
          div.d-flex
            CIcon.me-3(:icon="flags[option.value]" size="xl")
            |  {{ option.label }}
    CCol(:md="6")
      CMultiSelect(label="Select city" :multiple="false" :options="availableCities" options-style="text" reset-selection-on-options-change)
</template>

<script setup>
import { CRow, CCol } from '@coreui/vue'
import { CMultiSelect } from '@coreui/vue-pro'
import { ref } from 'vue'
import { cifPl, cifDe, cifUs, cifEs, cifGb } from '@coreui/icons'
import CIcon from '@coreui/icons-vue'
const availableCities = ref([])
const flags = {
  de: cifDe,
  es: cifEs,
  gb: cifGb,
  pl: cifPl,
  us: cifUs,
}
const countries2 = [
  {
    value: 'pl',
    label: 'Poland',
    cities: [
      { value: 'warszawa', label: 'Warszawa' },
      { value: 'krakow', label: 'Kraków' },
      { value: 'lodz', label: 'Łódź' },
      { value: 'wroclaw', label: 'Wrocław' },
      { value: 'poznan', label: 'Poznań' },
    ],
  },
  {
    value: 'de',
    label: 'Germany',
    cities: [
      { value: 'berlin', label: 'Berlin' },
      { value: 'hamburg', label: 'Hamburg' },
      { value: 'munich', label: 'Munich' },
      { value: 'cologne', label: 'Cologne' },
      { value: 'frankfurt', label: 'Frankfurt' },
    ],
  },
  {
    value: 'us',
    label: 'United States',
    cities: [
      { value: 'new_york', label: 'New York' },
      { value: 'los_angeles', label: 'Los Angeles' },
      { value: 'chicago', label: 'Chicago' },
      { value: 'houston', label: 'Houston' },
      { value: 'phoenix', label: 'Phoenix' },
    ],
  },
  {
    value: 'es',
    label: 'Spain',
    cities: [
      { value: 'madrid', label: 'Madrid' },
      { value: 'barcelona', label: 'Barcelona' },
      { value: 'valencia', label: 'Valencia' },
      { value: 'seville', label: 'Seville' },
      { value: 'zaragoza', label: 'Zaragoza' },
    ],
  },
  {
    value: 'gb',
    label: 'United Kingdom',
    cities: [
      { value: 'london', label: 'London' },
      { value: 'birmingham', label: 'Birmingham' },
      { value: 'manchester', label: 'Manchester' },
      { value: 'glasgow', label: 'Glasgow' },
      { value: 'liverpool', label: 'Liverpool' },
    ],
  },
]
const setCities = (cities) => {
  availableCities.value = cities
}
<\/script>`

const example19Code = `<template>
  <CMultiSelect :options="options2" disabled />
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options2 = [
  {
    value: 0,
    label: 'Angular',
    selected: true,
  },
  {
    value: 1,
    label: 'Bootstrap',
    selected: true,
    disabled: true,
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
        selected: true,
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example19PugCode = `<template lang="pug">
  CMultiSelect(:options="options2" disabled)
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options2 = [
  {
    value: 0,
    label: 'Angular',
    selected: true,
  },
  {
    value: 1,
    label: 'Bootstrap',
    selected: true,
    disabled: true,
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
        selected: true,
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

const example20Code = `<template>
  <CRow>
    <CCol :md="6" class="mb-3">
      <CMultiSelect :options="options" selection-type="counter" size="lg" />
    </CCol>
    <CCol :md="6" class="mb-3">
      <CMultiSelect :options="options" size="lg" />
    </CCol>
    <CCol :md="6">
      <CMultiSelect :options="options" selection-type="counter" size="sm" />
    </CCol>
    <CCol :md="6">
      <CMultiSelect :options="options" size="sm" />
    </CCol>
  </CRow>
</template>

<script setup>
import { CRow, CCol } from '@coreui/vue'
import { CMultiSelect } from '@coreui/vue-pro'
const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example20PugCode = `<template lang="pug">
  CRow
    CCol.mb-3(:md="6")
      CMultiSelect(:options="options" selection-type="counter" size="lg")
    CCol.mb-3(:md="6")
      CMultiSelect(:options="options" size="lg")
    CCol(:md="6")
      CMultiSelect(:options="options" selection-type="counter" size="sm")
    CCol(:md="6")
      CMultiSelect(:options="options" size="sm")
</template>

<script setup>
import { CRow, CCol } from '@coreui/vue'
import { CMultiSelect } from '@coreui/vue-pro'
const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

const example21Code = `<template>
  <CMultiSelect :options="options" :search="false" />
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example21PugCode = `<template lang="pug">
  CMultiSelect(:options="options" :search="false")
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
const options = [
  {
    value: 0,
    label: 'Angular',
  },
  {
    value: 1,
    label: 'Bootstrap',
  },
  {
    value: 2,
    label: 'React.js',
  },
  {
    value: 3,
    label: 'Vue.js',
  },
  {
    label: 'backend',
    options: [
      {
        value: 4,
        label: 'Django',
      },
      {
        value: 5,
        label: 'Laravel',
      },
      {
        value: 6,
        label: 'Node.js',
      },
    ],
  },
]
<\/script>`

const example22Code = `<template>
  <CMultiSelect
    label="Users"
    :loading="loading"
    :options="users"
    :search="{
      external: true,
      global: true,
    }"
    text="Please select your user."
    virtual-scroller
    @show="() => getUsers()"
    @filter-change="(value) => getUsers(value)"
  />
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
import { ref } from 'vue'
const loading = ref(false)
const users = ref([])
const getUsers = async (name = '') => {
  loading.value = true
  fetch(\`https://apitest.coreui.io/demos/users?first_name=\${name}\`)
    .then((response) => response.json())
    .then((result) => {
      loading.value = false
      users.value = result.records.map((record) => ({
        value: record.id,
        label: record.first_name,
      }))
    })
}
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example22PugCode = `<template lang="pug">
  CMultiSelect(
    label="Users"
    :loading="loading"
    :options="users"
    :search=\`{
      external: true,
      global: true,
    }\`
    text="Please select your user."
    virtual-scroller
    @show="() => getUsers()"
    @filter-change="(value) => getUsers(value)"
  )
</template>

<script setup>
import { CMultiSelect } from '@coreui/vue-pro'
import { ref } from 'vue'
const loading = ref(false)
const users = ref([])
const getUsers = async (name = '') => {
  loading.value = true
  fetch(\`https://apitest.coreui.io/demos/users?first_name=\${name}\`)
    .then((response) => response.json())
    .then((result) => {
      loading.value = false
      users.value = result.records.map((record) => ({
        value: record.id,
        label: record.first_name,
      }))
    })
}
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CMultiSelect',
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
        desc: '尚未選取任何項目時顯示的提示文字（有搜尋框時為搜尋框 placeholder，無搜尋時為 span 文字）。'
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
