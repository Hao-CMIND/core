<template>
  <h2 id="basic-example">Basic example</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CAutocomplete
      cleaner
      highlight-options-on-search
      indicator
      label="Framework"
      :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
      placeholder="Search technologies..."
      search="global"
      search-no-results-label="No results found"
      show-hints
      text="Start typing to search option or provide value"
      value="Bootstrap"
    />
  </TestDocCard>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CAutocomplete
      cleaner
      highlight-options-on-search
      indicator
      label="Framework"
      :options="options"
      placeholder="Search technologies..."
      search="global"
      search-no-results-label="No results found"
      show-hints
      text="Start typing to search option or provide value"
      :value="1"
    />
  </TestDocCard>
  <h2 id="component-v-model-support">Component v-model support</h2>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CRow>
      <CCol md="6">
        <CAutocomplete
          v-model="selectedFramework"
          label="Framework (v-model)"
          :options="frameworks"
          placeholder="Select framework..."
          text="Using v-model with string array"
        />
        <p class="mt-2">Selected: {{ selectedFramework || 'None' }}</p>
      </CCol>
      <CCol md="6">
        <CAutocomplete
          v-model="selectedCountry"
          label="Country (v-model)"
          :options="countries3"
          placeholder="Select country..."
          text="Using v-model with object array"
        />
        <p class="mt-2">Selected value: {{ selectedCountry || 'None' }}</p>
      </CCol>
    </CRow>
  </TestDocCard>
  <h2 id="search-functionality">Search functionality</h2>
  <h3 id="default-search">Default search</h3>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CAutocomplete
      :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
      placeholder="Search technologies..."
    />
  </TestDocCard>
  <h3 id="global-search">Global search</h3>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CAutocomplete
      :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
      placeholder="Search technologies..."
      search="global"
      text="Click on component and start typing"
    />
  </TestDocCard>
  <h2 id="restricted-selection">Restricted selection</h2>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CAutocomplete
      allow-only-defined-options
      label="Framework"
      :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
      placeholder="Only predefined options allowed..."
      text="Try typing a custom value - it won't be selectable"
    />
  </TestDocCard>
  <h2 id="blur-behavior">Blur behavior</h2>
  <h3 id="auto-selection-on-exact-match">Auto-selection on exact match</h3>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CAutocomplete
      label="Fruit"
      :options="['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry']"
      placeholder="Type apple (lowercase) and click outside..."
      text="The component will auto-select Apple when you blur with an exact match"
    />
  </TestDocCard>
  <h3 id="strict-mode-behavior">Strict mode behavior</h3>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <CAutocomplete
      allow-only-defined-options
      label="Fruit"
      :options="['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry']"
      placeholder="Try typing orange and blur..."
      text="In strict mode, invalid values are cleared on blur"
    />
  </TestDocCard>
  <h3 id="non-strict-mode-behavior-default">Non-strict mode behavior (default)</h3>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <CAutocomplete
      v-model="selectedValue"
      label="Fruit"
      :options="['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry']"
      placeholder="Type any value and blur..."
      text="Custom values are accepted when allowOnlyDefinedOptions is false"
      @change="handleChange"
    />
    <div v-if="customValue" class="mt-3">
      <strong>Custom value entered:</strong> {{ customValue }}
    </div>
  </TestDocCard>
  <h2 id="user-experience-enhancements">User experience enhancements</h2>
  <h3 id="show-hints">Show hints</h3>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <CAutocomplete
      label="Framework"
      :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
      placeholder="Type to see hints..."
      show-hints
      text="Start typing to see preview hints"
    />
  </TestDocCard>
  <h3 id="highlight-matching-text">Highlight matching text</h3>
  <TestDocCard :code="example11Code" :pug-code="example11PugCode">
    <CAutocomplete
      highlight-options-on-search
      label="Framework"
      :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
      placeholder="Type to see highlighted matches..."
      text="Search terms will be highlighted in the dropdown options"
    />
  </TestDocCard>
  <h2 id="validation-states">Validation states</h2>
  <TestDocCard :code="example12Code" :pug-code="example12PugCode">
    <CRow>
      <CCol :md="6">
        <CAutocomplete
          invalid
          feedback-invalid="Please select a valid option"
          label="Invalid state"
          :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
          placeholder="Invalid autocomplete..."
        />
      </CCol>
      <CCol :md="6">
        <CAutocomplete
          valid
          feedback-valid="Looks good!"
          label="Valid state"
          :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
          placeholder="Valid autocomplete..."
          value="Vue.js"
        />
      </CCol>
    </CRow>
  </TestDocCard>
  <h2 id="disabled-state">Disabled state</h2>
  <TestDocCard :code="example13Code" :pug-code="example13PugCode">
    <CAutocomplete
      disabled
      label="Framework"
      :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
      placeholder="Disabled autocomplete..."
      value="Vue.js"
    />
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="example14Code" :pug-code="example14PugCode">
    <CAutocomplete
      :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
      placeholder="Small size..."
      size="sm"
    />
    <CAutocomplete
      :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
      placeholder="Default size..."
    />
    <CAutocomplete
      :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
      placeholder="Large size..."
      size="lg"
    />
  </TestDocCard>
  <h2 id="cleaner-functionality">Cleaner functionality</h2>
  <TestDocCard :code="example15Code" :pug-code="example15PugCode">
    <CAutocomplete
      cleaner
      :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
      placeholder="With cleaner button..."
    />
  </TestDocCard>
  <h2 id="custom-templates">Custom templates</h2>
  <TestDocCard :code="example16Code" :pug-code="example16PugCode">
    <CRow>
      <CCol md="6">
        <CAutocomplete label="Country" :options="countries16" placeholder="Select country" show-hints>
          <template #options="{ option }">
            <div class="d-flex">
              <CIcon :icon="flags[option.value]" size="xl" class="me-3" />
              {{ option.label }}
            </div>
          </template>
        </CAutocomplete>
      </CCol>
      <CCol md="6">
        <CAutocomplete label="City" :options="cities" placeholder="Select city" show-hints>
          <template #options-groups="{ option }">
            <div class="d-flex align-items-center">
              <CIcon :icon="flags[option.code]" size="xl" class="me-3" />
              {{ option.label }}
            </div>
          </template>
        </CAutocomplete>
      </CCol>
    </CRow>
  </TestDocCard>
  <h2 id="external-data">External Data</h2>
  <h3 id="implementation-example">Implementation example</h3>
  <TestDocCard :code="example17Code" :pug-code="example17PugCode">
    <CAutocomplete
      cleaner
      highlight-options-on-search
      indicator
      label="Users"
      :loading="loading"
      :options="users"
      placeholder="Search users..."
      :search="{ external: true, global: true }"
      show-hints
      text="Please select your user."
      virtual-scroller
      @input="debouncedGetUsers"
      @show="getUsers"
    />
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import { cifPl, cifDe, cifUs, cifEs, cifGb } from '@coreui/icons'
import CAutocomplete from '@/coreui/components/CAutocomplete.vue'
import CRow from '@/coreui/components/CRow.vue'
import CCol from '@/coreui/components/CCol.vue'
import CIcon from '@/coreui/components/CIcon.vue'
import { useDebouncedCallback } from '@/coreui/composables/useDebouncedCallback.js'

// example 2
const options = [
  { label: 'Angular', value: 1 },
  { label: 'Bootstrap', value: 2 },
  { label: 'Next.js', value: 3 },
  { label: 'React.js', value: 4 },
  { label: 'Vue.js', value: 5 },
]

// example 3 (renamed: countries->countries3)
const selectedFramework = ref('Vue.js')
const selectedCountry = ref('us')

const frameworks = ['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']

const countries3 = [
  { value: 'pl', label: 'Poland' },
  { value: 'de', label: 'Germany' },
  { value: 'us', label: 'United States' },
  { value: 'es', label: 'Spain' },
  { value: 'gb', label: 'United Kingdom' },
]

// example 9
const selectedValue = ref(null)
const customValue = ref('')

const handleChange = (value) => {
  if (typeof value === 'string') {
    customValue.value = value
  }
}

// example 16 (renamed: countries->countries16)
const flags = {
  de: cifDe,
  es: cifEs,
  gb: cifGb,
  pl: cifPl,
  us: cifUs,
}

const countries16 = [
  { value: 'pl', label: 'Poland' },
  { value: 'de', label: 'Germany' },
  { value: 'us', label: 'United States' },
  { value: 'es', label: 'Spain' },
  { value: 'gb', label: 'United Kingdom' },
]

const cities = [
  {
    label: 'United States',
    code: 'us',
    options: [
      { value: 'au', label: 'Austin' },
      { value: 'ch', label: 'Chicago' },
      { value: 'la', label: 'Los Angeles' },
      { value: 'ny', label: 'New York' },
      { value: 'sa', label: 'San Jose' },
    ],
  },
  {
    label: 'United Kingdom',
    code: 'gb',
    options: [
      { value: 'li', label: 'Liverpool' },
      { value: 'lo', label: 'London' },
      { value: 'ma', label: 'Manchester' },
    ],
  },
]

// example 17
const loading = ref(false)
const users = ref([])

const getUsers = async (name = '') => {
  loading.value = true
  try {
    const response = await fetch(`https://apitest.coreui.io/demos/users?first_name=${name}`)
    const result = await response.json()

    users.value = result.records.map((record) => ({
      value: record.id,
      label: record.first_name,
    }))
  } catch (error) {
    console.error('Error fetching users:', error)
    users.value = [] // Optionally handle an error state
  } finally {
    loading.value = false
  }
}

// Using CoreUI's built-in debounced callback composable
const debouncedGetUsers = useDebouncedCallback((value) => {
  getUsers(value)
}, 300)

// ---- example code: generated verbatim from doc/autocomplete.md; do not edit by hand ----
const example1Code = `<template>
  <CAutocomplete
    cleaner
    highlight-options-on-search
    indicator
    label="Framework"
    :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
    placeholder="Search technologies..."
    search="global"
    search-no-results-label="No results found"
    show-hints
    text="Start typing to search option or provide value"
    value="Bootstrap"
  />
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example1PugCode = `<template lang="pug">
  CAutocomplete(
    cleaner
    highlight-options-on-search
    indicator
    label="Framework"
    :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
    placeholder="Search technologies..."
    search="global"
    search-no-results-label="No results found"
    show-hints
    text="Start typing to search option or provide value"
    value="Bootstrap"
  )
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example2Code = `<template>
  <CAutocomplete
    cleaner
    highlight-options-on-search
    indicator
    label="Framework"
    :options="options"
    placeholder="Search technologies..."
    search="global"
    search-no-results-label="No results found"
    show-hints
    text="Start typing to search option or provide value"
    :value="1"
  />
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'

const options = [
  { label: 'Angular', value: 1 },
  { label: 'Bootstrap', value: 2 },
  { label: 'Next.js', value: 3 },
  { label: 'React.js', value: 4 },
  { label: 'Vue.js', value: 5 },
]
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example2PugCode = `<template lang="pug">
  CAutocomplete(cleaner highlight-options-on-search indicator label="Framework" :options="options" placeholder="Search technologies..." search="global" search-no-results-label="No results found" show-hints text="Start typing to search option or provide value" :value="1")
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'

const options = [
  { label: 'Angular', value: 1 },
  { label: 'Bootstrap', value: 2 },
  { label: 'Next.js', value: 3 },
  { label: 'React.js', value: 4 },
  { label: 'Vue.js', value: 5 },
]
<\/script>`

const example3Code = `<template>
  <CRow>
    <CCol md="6">
      <CAutocomplete
        v-model="selectedFramework"
        label="Framework (v-model)"
        :options="frameworks"
        placeholder="Select framework..."
        text="Using v-model with string array"
      />
      <p class="mt-2">Selected: {{ selectedFramework || 'None' }}</p>
    </CCol>
    <CCol md="6">
      <CAutocomplete
        v-model="selectedCountry"
        label="Country (v-model)"
        :options="countries"
        placeholder="Select country..."
        text="Using v-model with object array"
      />
      <p class="mt-2">Selected value: {{ selectedCountry || 'None' }}</p>
    </CCol>
  </CRow>
</template>

<script setup>
import { ref } from 'vue'
import { CRow, CCol } from '@coreui/vue'
import { CAutocomplete } from '@coreui/vue-pro'

const selectedFramework = ref('Vue.js')
const selectedCountry = ref('us')

const frameworks = ['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']

const countries = [
  { value: 'pl', label: 'Poland' },
  { value: 'de', label: 'Germany' },
  { value: 'us', label: 'United States' },
  { value: 'es', label: 'Spain' },
  { value: 'gb', label: 'United Kingdom' },
]
<\/script>`

const example3PugCode = `<template lang="pug">
  CRow
    CCol(md="6")
      CAutocomplete(
        v-model="selectedFramework"
        label="Framework (v-model)"
        :options="frameworks"
        placeholder="Select framework..."
        text="Using v-model with string array"
      )
      p.mt-2 Selected: {{ selectedFramework || 'None' }}
    CCol(md="6")
      CAutocomplete(
        v-model="selectedCountry"
        label="Country (v-model)"
        :options="countries"
        placeholder="Select country..."
        text="Using v-model with object array"
      )
      p.mt-2 Selected value: {{ selectedCountry || 'None' }}
</template>

<script setup>
import { ref } from 'vue'
import { CRow, CCol } from '@coreui/vue'
import { CAutocomplete } from '@coreui/vue-pro'

const selectedFramework = ref('Vue.js')
const selectedCountry = ref('us')

const frameworks = ['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']

const countries = [
  { value: 'pl', label: 'Poland' },
  { value: 'de', label: 'Germany' },
  { value: 'us', label: 'United States' },
  { value: 'es', label: 'Spain' },
  { value: 'gb', label: 'United Kingdom' },
]
<\/script>`

const example4Code = `<template>
  <CAutocomplete
    :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
    placeholder="Search technologies..."
  />
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example4PugCode = `<template lang="pug">
  CAutocomplete(
    :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
    placeholder="Search technologies..."
  )
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example5Code = `<template>
  <CAutocomplete
    :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
    placeholder="Search technologies..."
    search="global"
    text="Click on component and start typing"
  />
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example5PugCode = `<template lang="pug">
  CAutocomplete(
    :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
    placeholder="Search technologies..."
    search="global"
    text="Click on component and start typing"
  )
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example6Code = `<template>
  <CAutocomplete
    allow-only-defined-options
    label="Framework"
    :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
    placeholder="Only predefined options allowed..."
    text="Try typing a custom value - it won't be selectable"
  />
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example6PugCode = `<template lang="pug">
  CAutocomplete(
    allow-only-defined-options
    label="Framework"
    :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
    placeholder="Only predefined options allowed..."
    text="Try typing a custom value - it won't be selectable"
  )
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example7Code = `<template>
  <CAutocomplete
    label="Fruit"
    :options="['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry']"
    placeholder="Type apple (lowercase) and click outside..."
    text="The component will auto-select Apple when you blur with an exact match"
  />
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example7PugCode = `<template lang="pug">
  CAutocomplete(
    label="Fruit"
    :options="['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry']"
    placeholder="Type apple (lowercase) and click outside..."
    text="The component will auto-select Apple when you blur with an exact match"
  )
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example8Code = `<template>
  <CAutocomplete
    allow-only-defined-options
    label="Fruit"
    :options="['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry']"
    placeholder="Try typing orange and blur..."
    text="In strict mode, invalid values are cleared on blur"
  />
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example8PugCode = `<template lang="pug">
  CAutocomplete(
    allow-only-defined-options
    label="Fruit"
    :options="['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry']"
    placeholder="Try typing orange and blur..."
    text="In strict mode, invalid values are cleared on blur"
  )
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example9Code = `<template>
  <CAutocomplete
    v-model="selectedValue"
    label="Fruit"
    :options="['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry']"
    placeholder="Type any value and blur..."
    text="Custom values are accepted when allowOnlyDefinedOptions is false"
    @change="handleChange"
  />
  <div v-if="customValue" class="mt-3">
    <strong>Custom value entered:</strong> {{ customValue }}
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { CAutocomplete } from '@coreui/vue-pro'

const selectedValue = ref(null)
const customValue = ref('')

const handleChange = (value) => {
  if (typeof value === 'string') {
    customValue.value = value
  }
}
<\/script>`

const example9PugCode = `<template lang="pug">
  CAutocomplete(
    v-model="selectedValue"
    label="Fruit"
    :options="['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry']"
    placeholder="Type any value and blur..."
    text="Custom values are accepted when allowOnlyDefinedOptions is false"
    @change="handleChange"
  )
  div.mt-3(v-if="customValue")
    strong Custom value entered:
    |  {{ customValue }}
</template>

<script setup>
import { ref } from 'vue'
import { CAutocomplete } from '@coreui/vue-pro'

const selectedValue = ref(null)
const customValue = ref('')

const handleChange = (value) => {
  if (typeof value === 'string') {
    customValue.value = value
  }
}
<\/script>`

const example10Code = `<template>
  <CAutocomplete
    label="Framework"
    :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
    placeholder="Type to see hints..."
    show-hints
    text="Start typing to see preview hints"
  />
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example10PugCode = `<template lang="pug">
  CAutocomplete(
    label="Framework"
    :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
    placeholder="Type to see hints..."
    show-hints
    text="Start typing to see preview hints"
  )
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example11Code = `<template>
  <CAutocomplete
    highlight-options-on-search
    label="Framework"
    :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
    placeholder="Type to see highlighted matches..."
    text="Search terms will be highlighted in the dropdown options"
  />
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example11PugCode = `<template lang="pug">
  CAutocomplete(
    highlight-options-on-search
    label="Framework"
    :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
    placeholder="Type to see highlighted matches..."
    text="Search terms will be highlighted in the dropdown options"
  )
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example12Code = `<template>
  <CRow>
    <CCol :md="6">
      <CAutocomplete
        invalid
        feedback-invalid="Please select a valid option"
        label="Invalid state"
        :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
        placeholder="Invalid autocomplete..."
      />
    </CCol>
    <CCol :md="6">
      <CAutocomplete
        valid
        feedback-valid="Looks good!"
        label="Valid state"
        :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
        placeholder="Valid autocomplete..."
        value="Vue.js"
      />
    </CCol>
  </CRow>
</template>

<script setup>
import { CRow, CCol } from '@coreui/vue'
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example12PugCode = `<template lang="pug">
  CRow
    CCol(:md="6")
      CAutocomplete(
        invalid
        feedback-invalid="Please select a valid option"
        label="Invalid state"
        :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
        placeholder="Invalid autocomplete..."
      )
    CCol(:md="6")
      CAutocomplete(
        valid
        feedback-valid="Looks good!"
        label="Valid state"
        :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
        placeholder="Valid autocomplete..."
        value="Vue.js"
      )
</template>

<script setup>
import { CRow, CCol } from '@coreui/vue'
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example13Code = `<template>
  <CAutocomplete
    disabled
    label="Framework"
    :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
    placeholder="Disabled autocomplete..."
    value="Vue.js"
  />
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example13PugCode = `<template lang="pug">
  CAutocomplete(
    disabled
    label="Framework"
    :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
    placeholder="Disabled autocomplete..."
    value="Vue.js"
  )
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example14Code = `<template>
  <CAutocomplete
    :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
    placeholder="Small size..."
    size="sm"
  />
  <CAutocomplete
    :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
    placeholder="Default size..."
  />
  <CAutocomplete
    :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
    placeholder="Large size..."
    size="lg"
  />
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example14PugCode = `<template lang="pug">
  CAutocomplete(
    :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
    placeholder="Small size..."
    size="sm"
  )
  CAutocomplete(
    :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
    placeholder="Default size..."
  )
  CAutocomplete(
    :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
    placeholder="Large size..."
    size="lg"
  )
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example15Code = `<template>
  <CAutocomplete
    cleaner
    :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
    placeholder="With cleaner button..."
  />
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example15PugCode = `<template lang="pug">
  CAutocomplete(
    cleaner
    :options="['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']"
    placeholder="With cleaner button..."
  )
</template>

<script setup>
import { CAutocomplete } from '@coreui/vue-pro'
<\/script>`

const example16Code = `<template>
  <CRow>
    <CCol md="6">
      <CAutocomplete label="Country" :options="countries" placeholder="Select country" show-hints>
        <template #options="{ option }">
          <div class="d-flex">
            <CIcon :icon="flags[option.value]" size="xl" class="me-3" />
            {{ option.label }}
          </div>
        </template>
      </CAutocomplete>
    </CCol>
    <CCol md="6">
      <CAutocomplete label="City" :options="cities" placeholder="Select city" show-hints>
        <template #options-groups="{ option }">
          <div class="d-flex align-items-center">
            <CIcon :icon="flags[option.code]" size="xl" class="me-3" />
            {{ option.label }}
          </div>
        </template>
      </CAutocomplete>
    </CCol>
  </CRow>
</template>

<script setup>
import { CRow, CCol } from '@coreui/vue'
import { CAutocomplete } from '@coreui/vue-pro'
import CIcon from '@coreui/icons-vue'
import { cifPl, cifDe, cifUs, cifEs, cifGb } from '@coreui/icons'

const flags = {
  de: cifDe,
  es: cifEs,
  gb: cifGb,
  pl: cifPl,
  us: cifUs,
}

const countries = [
  { value: 'pl', label: 'Poland' },
  { value: 'de', label: 'Germany' },
  { value: 'us', label: 'United States' },
  { value: 'es', label: 'Spain' },
  { value: 'gb', label: 'United Kingdom' },
]

const cities = [
  {
    label: 'United States',
    code: 'us',
    options: [
      { value: 'au', label: 'Austin' },
      { value: 'ch', label: 'Chicago' },
      { value: 'la', label: 'Los Angeles' },
      { value: 'ny', label: 'New York' },
      { value: 'sa', label: 'San Jose' },
    ],
  },
  {
    label: 'United Kingdom',
    code: 'gb',
    options: [
      { value: 'li', label: 'Liverpool' },
      { value: 'lo', label: 'London' },
      { value: 'ma', label: 'Manchester' },
    ],
  },
]
<\/script>`

const example16PugCode = `<template lang="pug">
  CRow
    CCol(md="6")
      CAutocomplete(
        label="Country"
        :options="countries"
        placeholder="Select country"
        show-hints
      )
        template(#options="{ option }")
          div.d-flex
            CIcon.me-3(:icon="flags[option.value]" size="xl")
            |  {{ option.label }}
    CCol(md="6")
      CAutocomplete(label="City" :options="cities" placeholder="Select city" show-hints)
        template(#options-groups="{ option }")
          div.d-flex.align-items-center
            CIcon.me-3(:icon="flags[option.code]" size="xl")
            |  {{ option.label }}
</template>

<script setup>
import { CRow, CCol } from '@coreui/vue'
import { CAutocomplete } from '@coreui/vue-pro'
import CIcon from '@coreui/icons-vue'
import { cifPl, cifDe, cifUs, cifEs, cifGb } from '@coreui/icons'

const flags = {
  de: cifDe,
  es: cifEs,
  gb: cifGb,
  pl: cifPl,
  us: cifUs,
}

const countries = [
  { value: 'pl', label: 'Poland' },
  { value: 'de', label: 'Germany' },
  { value: 'us', label: 'United States' },
  { value: 'es', label: 'Spain' },
  { value: 'gb', label: 'United Kingdom' },
]

const cities = [
  {
    label: 'United States',
    code: 'us',
    options: [
      { value: 'au', label: 'Austin' },
      { value: 'ch', label: 'Chicago' },
      { value: 'la', label: 'Los Angeles' },
      { value: 'ny', label: 'New York' },
      { value: 'sa', label: 'San Jose' },
    ],
  },
  {
    label: 'United Kingdom',
    code: 'gb',
    options: [
      { value: 'li', label: 'Liverpool' },
      { value: 'lo', label: 'London' },
      { value: 'ma', label: 'Manchester' },
    ],
  },
]
<\/script>`

const example17Code = `<template>
  <CAutocomplete
    cleaner
    highlight-options-on-search
    indicator
    label="Users"
    :loading="loading"
    :options="users"
    placeholder="Search users..."
    :search="{ external: true, global: true }"
    show-hints
    text="Please select your user."
    virtual-scroller
    @input="debouncedGetUsers"
    @show="getUsers"
  />
</template>

<script setup>
import { ref } from 'vue'
import { CAutocomplete, useDebouncedCallback } from '@coreui/vue-pro'

const loading = ref(false)
const users = ref([])

const getUsers = async (name = '') => {
  loading.value = true
  try {
    const response = await fetch(\`https://apitest.coreui.io/demos/users?first_name=\${name}\`)
    const result = await response.json()

    users.value = result.records.map((record) => ({
      value: record.id,
      label: record.first_name,
    }))
  } catch (error) {
    console.error('Error fetching users:', error)
    users.value = [] // Optionally handle an error state
  } finally {
    loading.value = false
  }
}

// Using CoreUI's built-in debounced callback composable
const debouncedGetUsers = useDebouncedCallback((value) => {
  getUsers(value)
}, 300)
<\/script>`

const example17PugCode = `<template lang="pug">
  CAutocomplete(
    cleaner
    highlight-options-on-search
    indicator
    label="Users"
    :loading="loading"
    :options="users"
    placeholder="Search users..."
    :search="{ external: true, global: true }"
    show-hints
    text="Please select your user."
    virtual-scroller
    @input="debouncedGetUsers"
    @show="getUsers"
  )
</template>

<script setup>
import { ref } from 'vue'
import { CAutocomplete, useDebouncedCallback } from '@coreui/vue-pro'

const loading = ref(false)
const users = ref([])

const getUsers = async (name = '') => {
  loading.value = true
  try {
    const response = await fetch(\`https://apitest.coreui.io/demos/users?first_name=\${name}\`)
    const result = await response.json()

    users.value = result.records.map((record) => ({
      value: record.id,
      label: record.first_name,
    }))
  } catch (error) {
    console.error('Error fetching users:', error)
    users.value = [] // Optionally handle an error state
  } finally {
    loading.value = false
  }
}

// Using CoreUI's built-in debounced callback composable
const debouncedGetUsers = useDebouncedCallback((value) => {
  getUsers(value)
}, 300)
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CAutocomplete',
    note: '最外層是 CFormControlWrapper（inheritAttrs: false）且未綁定 $attrs，因此 class、style 等額外屬性不會套用到任何元素；元件只讀取 aria-describedby 並轉傳給 CFormControlWrapper 的 describedby。label、text、feedback 類 props 由 CFormControlWrapper 渲染在輸入框前後，輸入框本身（input）才是 combobox。',
    props: [
      {
        name: 'allowOnlyDefinedOptions',
        type: 'boolean',
        default: 'false',
        desc: '只允許已定義的選項：輸入框失焦時若文字沒有恰好對應到單一（不分大小寫、未停用）的選項就清空並觸發 change(null)／update:modelValue(null)；按 Enter 時找不到選項也不會把輸入文字當成值；modelValue／value 為不在選項內的字串時不會被採用。'
      },
      {
        name: 'ariaCleanerLabel',
        type: 'string',
        default: "'Clear selection'",
        desc: '清除按鈕（cleaner）的 aria-label。'
      },
      {
        name: 'ariaIndicatorLabel',
        type: 'string',
        default: "'Toggle visibility of options menu'",
        desc: '展開／收合指示按鈕（indicator）的 aria-label。'
      },
      {
        name: 'cleaner',
        type: 'boolean',
        default: 'false',
        desc: '在輸入框右側顯示清除按鈕；只有「已選取選項」且未 disabled、未 readOnly 時才會出現，點擊後清空輸入並觸發 change(null)／update:modelValue(null)。'
      },
      {
        name: 'clearSearchOnSelect',
        type: 'boolean',
        default: 'true',
        desc: '選取選項後是否清空搜尋字串（會觸發一次 input 事件，值為空字串）；設為 false 時搜尋字串保留，選單的過濾結果不會重置。'
      },
      {
        name: 'container',
        type: 'string | HTMLElement',
        default: "'body'",
        desc: 'teleport 為 true 時，選單搬移到的目標（選擇器字串或元素）；teleport 為 false 時無作用。'
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        desc: '停用輸入框與選單：無法輸入、不會開啟選單、不顯示清除按鈕。'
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
        name: 'highlightOptionsOnSearch',
        type: 'boolean',
        default: 'false',
        desc: '選項中符合搜尋字串的部分以 <strong> 標示（以 innerHTML 渲染，文字已轉義）。啟用時選項內容由內建高亮取代，同時提供 options 具名 slot 的話該選項會是空的（程式碼在啟用時不渲染 slot）；options-groups slot 不受影響。'
      },
      {
        name: 'id',
        type: 'string',
        desc: '輸入框的 id，同時用於 label 的 for 與 aria 關聯；未提供時使用 useId() 產生（只在元件建立時取一次，之後改變不會更新）。'
      },
      {
        name: 'indicator',
        type: 'boolean',
        default: 'false',
        desc: '在輸入框右側顯示展開／收合按鈕；在沒有可用選項（過濾後為空且未設定 searchNoResultsLabel、也不是 external 搜尋）時按鈕會停用。'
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
        desc: '輸入框上方的標籤文字，for 指向輸入框 id。'
      },
      {
        name: 'loading',
        type: 'boolean',
        default: 'false',
        desc: '在選項清單上覆蓋載入中遮罩（CElementCover），常搭配 search="external" 非同步載入。'
      },
      {
        name: 'name',
        type: 'string',
        desc: '輸入框的 name 屬性（注意送出的是輸入框目前顯示的文字，不是選項的 value）。'
      },
      {
        name: 'options',
        type: '(string | { label: string, value?: string | number, disabled?: boolean, selected?: boolean } | { label: string, options: Option[], disabled?: boolean })[]',
        required: true,
        desc: '選項清單。字串選項同時是標籤與值；物件選項以 label 顯示、value 作為 v-model 的值，disabled 為 true 時無法選取，selected 為 true 時在沒有 modelValue／value 時作為初始選取；含 options 陣列的物件為群組（label 為群組標題，disabled 會傳遞給底下所有選項）。搜尋只比對 label（不分大小寫、包含即符合）。'
      },
      {
        name: 'optionsMaxHeight',
        type: 'number | string',
        default: "'auto'",
        desc: '選項清單的最大高度，直接設定為 style max-height 並使清單可捲動（overflow: scroll）；為 \'auto\' 時不限制。使用字串並帶單位（如 \'200px\'）最保險。'
      },
      {
        name: 'placeholder',
        type: 'string',
        desc: '輸入框的 placeholder。'
      },
      {
        name: 'readOnly',
        type: 'boolean',
        default: 'false',
        desc: '輸入框唯讀：不會開啟選單、無法選取選項、不顯示清除按鈕。'
      },
      {
        name: 'required',
        type: 'boolean',
        default: 'false',
        desc: '輸入框的 required 屬性。'
      },
      {
        name: 'resetSelectionOnOptionsChange',
        type: 'boolean',
        default: 'false',
        desc: 'options 的參考變動時重設選取：清空輸入、觸發 change(null) 與 update:modelValue(null)。'
      },
      {
        name: 'search',
        type: "'external' | 'global' | { external?: boolean, global?: boolean }",
        desc: "搜尋模式。'external'（或 external: true）不在元件內過濾 options，改由外部依 input 事件更新 options，且即使目前沒有選項也可展開選單；'global'（或 global: true）在頁面上按下字元、Backspace、Delete 時自動聚焦輸入框。未設定時只做內建過濾。"
      },
      {
        name: 'searchNoResultsLabel',
        type: 'boolean | string',
        default: 'false',
        desc: '搜尋無結果時顯示的文字；維持 false 時無結果會直接關閉選單並不顯示任何提示。'
      },
      {
        name: 'showHints',
        type: 'boolean',
        default: 'false',
        desc: '輸入時在輸入框後方以灰字顯示第一個「以搜尋字串開頭」且未停用的選項補全提示；按 Tab 會選取該提示並關閉選單。'
      },
      {
        name: 'size',
        type: "'sm' | 'lg'",
        desc: '元件尺寸，套用 autocomplete-{size} 樣式。'
      },
      {
        name: 'teleport',
        type: 'boolean',
        default: 'false',
        desc: '把選單 teleport 到 container 指定的位置，選單最小寬度會設為輸入群組寬度；適合避免被父層 overflow 裁切。'
      },
      {
        name: 'text',
        type: 'string',
        desc: '輸入框下方的說明文字。'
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
        type: 'string | number',
        desc: '非 v-model 的初始／受控值，作用同 modelValue（modelValue 為 null／undefined 時才採用）：先以選項的 value 比對，找不到再以 label 比對（不分大小寫）；仍找不到且未設定 allowOnlyDefinedOptions 時把字串直接當輸入內容。prop 變動時會重新同步，選取結果會觸發 change，但不會有 update:value。'
      },
      {
        name: 'virtualScroller',
        type: 'boolean',
        default: 'false',
        desc: '選單開啟且有選項時改用 CVirtualScroller 渲染清單，適合大量選項。'
      },
      {
        name: 'visible',
        type: 'boolean',
        default: 'false',
        desc: '控制選單顯示；prop 由 false 變 true 會嘗試開啟、變 false 會關閉（開啟仍受 disabled、readOnly 與是否有可顯示選項限制）。非 v-model，使用者操作造成的開關需監聽 show／hide 事件。'
      },
      {
        name: 'visibleItems',
        type: 'number',
        default: '10',
        desc: '啟用 virtualScroller 時，清單同時可見的選項數量。'
      }
    ],
    models: [
      {
        name: 'v-model',
        prop: 'modelValue',
        event: 'update:modelValue',
        desc: '目前選取的值（類型為 string | number）：選取物件選項時為其 value，字串選項時為該字串，輸入自訂文字並按 Enter 時為輸入的字串，清除或重設時為 null。傳入時的比對規則同 value prop。'
      }
    ],
    events: [
      {
        name: 'change',
        args: '(option: string | { label: string, value?: string | number, disabled?: boolean } | null)',
        desc: '選取結果改變時觸發：選取選項時為整個選項（字串或選項物件）；已有選取後再次輸入、按 Backspace／Delete、清除或重設時為 null；輸入框失焦且文字沒有對應到唯一選項（且未設定 allowOnlyDefinedOptions）時為輸入的字串。'
      },
      {
        name: 'input',
        args: '(value: string)',
        desc: '搜尋字串變動時觸發（使用者輸入，以及 clearSearchOnSelect 在選取後清空時的空字串）；搭配 search="external" 取得關鍵字以載入資料。'
      },
      {
        name: 'show',
        desc: '選單展開時觸發。'
      },
      {
        name: 'hide',
        desc: '選單關閉時觸發（包含選取、按 Esc、點擊元件外部、失焦自動選取等情況）。'
      }
    ],
    slots: [
      {
        name: 'options',
        desc: 'Scoped slot，slot props：{ option }（option 為該選項字串或選項物件），自訂單一選項的內容；highlightOptionsOnSearch 為 true 時此 slot 不會渲染。'
      },
      {
        name: 'options-groups',
        desc: 'Scoped slot，slot props：{ option }（option 為群組物件，含 label 與 options），自訂群組標題的內容。'
      }
    ]
  }
]

</script>
