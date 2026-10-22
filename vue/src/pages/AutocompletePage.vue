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
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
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

</script>
