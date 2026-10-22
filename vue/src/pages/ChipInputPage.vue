<template>
  <h2 id="basic-example">Basic example</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CChipInput v-model="tags1" placeholder="Type and press Enter..." />
  </TestDocCard>
  <h2 id="with-label">With label</h2>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CChipInput id="skills-input" v-model="skills2" label="Skills" placeholder="Add skill..." />
  </TestDocCard>
  <h2 id="sizes">Sizes</h2>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <div>
      <div class="mb-3">
        <CChipInput
          id="skillsInputSm"
          v-model="smallTags"
          label="Small"
          size="sm"
          placeholder="Add a small chip"
        />
      </div>

      <div class="mb-3">
        <CChipInput
          id="skillsInputDefault"
          v-model="defaultTags"
          label="Default"
          placeholder="Add a default chip"
        />
      </div>

      <div>
        <CChipInput
          id="skillsInputLg"
          v-model="largeTags"
          label="Large"
          size="lg"
          placeholder="Add a large chip"
        />
      </div>
    </div>
  </TestDocCard>
  <h2 id="color-variants">Color variants</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <div>
      <CChipInput
        v-model="colorTags"
        :chip-class-name="(value) => `chip-${value}`"
        placeholder="Add color name (primary, secondary, etc.)"
      />
      <p class="mt-2 text-muted">
        <small>Try adding: primary, secondary, success, danger, warning, info</small>
      </p>
    </div>
  </TestDocCard>
  <h3 id="static-chip-class">Static chip class</h3>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CChipInput v-model="tags5" chip-class-name="chip-info" placeholder="Add tagged items..." />
  </TestDocCard>
  <h2 id="separator">Separator</h2>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <div>
      <CChipInput v-model="tags6" separator=";" placeholder="Type and use ; to separate..." />
      <p class="mt-2 text-muted">
        <small>Use semicolon (;) as separator</small>
      </p>
    </div>
  </TestDocCard>
  <h3 id="no-separator">No separator</h3>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <div>
      <CChipInput v-model="tags7" :separator="null" placeholder="Type and press Enter..." />
      <p class="mt-2 text-muted">
        <small>Separator disabled - use Enter key to create chips</small>
      </p>
    </div>
  </TestDocCard>
  <h2 id="maximum-chips">Maximum chips</h2>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <div>
      <CChipInput v-model="tags8" :max-chips="5" placeholder="Max 5 chips" />
      <p class="mt-2 text-muted">
        <small>{{ tags8.length }}/5 chips - {{ 5 - tags8.length }} remaining</small>
      </p>
    </div>
  </TestDocCard>
  <h2 id="create-on-blur">Create on blur</h2>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <div>
      <CChipInput v-model="tags9" :create-on-blur="false" placeholder="Must press Enter" />
      <p class="mt-2 text-muted">
        <small>Blurring won't create a chip - you must press Enter</small>
      </p>
    </div>
  </TestDocCard>
  <h2 id="disabled">Disabled</h2>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <CChipInput disabled :model-value="['Read', 'Only', 'Disabled']" />
  </TestDocCard>
  <h2 id="readonly">Readonly</h2>
  <TestDocCard :code="example11Code" :pug-code="example11PugCode">
    <CChipInput read-only :model-value="['Read', 'Only', 'Mode']" />
  </TestDocCard>
  <h2 id="selectable-chips">Selectable chips</h2>
  <TestDocCard :code="example12Code" :pug-code="example12PugCode">
    <div>
      <CChipInput
        v-model="items"
        selectable
        placeholder="Click chips to select them..."
        @select="handleSelect"
      />

      <p v-if="selectedItems.length" class="mt-3 text-muted small">
        Selected: {{ selectedItems.join(', ') }}
      </p>
      <p v-else class="mt-3 text-muted small">No chips selected</p>
    </div>
  </TestDocCard>
  <h2 id="form-integration">Form integration</h2>
  <TestDocCard :code="example13Code" :pug-code="example13PugCode">
    <CForm @submit.prevent="handleSubmit">
      <CChipInput v-model="tags13" name="tags" label="Tags" placeholder="Add tags..." />
      <CButton type="submit" color="primary" class="mt-2">Submit</CButton>
      <div v-if="submitted" class="mt-2 text-success">
        <small>Form submitted with tags: {{ submittedTags }}</small>
      </div>
    </CForm>
  </TestDocCard>
  <h2 id="events">Events</h2>
  <TestDocCard :code="example14Code" :pug-code="example14PugCode">
    <div>
      <CChipInput
        v-model="tags14"
        placeholder="Type to trigger events..."
        @add="onAdd"
        @remove="onRemove"
      />

      <div v-if="events.length" class="mt-3 p-3 bg-light rounded">
        <h6>Event Log:</h6>
        <ul class="list-unstyled small mb-0">
          <li v-for="(event, index) in events.slice(-5)" :key="index">
            <span class="badge bg-secondary me-2">{{ event.type }}</span>
            {{ event.value }}
          </li>
        </ul>
      </div>
    </div>
  </TestDocCard>
  <h2 id="usage-with-v-model">Usage with v-model</h2>
  <TestDocCard :code="example15Code" :pug-code="example15PugCode">
    <div>
      <CChipInput v-model="tags15" placeholder="Type and press Enter..." />
      <div class="mt-3 text-body-secondary">Current values: {{ tags15.join(', ') || '(empty)' }}</div>
    </div>
  </TestDocCard>
  <h3 id="default-values">Default values</h3>
  <TestDocCard :code="example16Code" :pug-code="example16PugCode">
    <div>
      <CChipInput
        :default-value="['HTML', 'CSS', 'JavaScript']"
        placeholder="Add more..."
        @change="handleChange"
      />
      <div class="mt-3 text-body-secondary">Last change: {{ lastChange || 'No changes yet' }}</div>
    </div>
  </TestDocCard>
  <h2 id="paste-support">Paste support</h2>
  <TestDocCard :code="example17Code" :pug-code="example17PugCode">
    <div>
      <CChipInput v-model="tags17" placeholder="Try pasting: apple,banana,cherry" />
      <p class="mt-2 text-muted">
        <small>Paste comma-separated values to create multiple chips at once</small>
      </p>
    </div>
  </TestDocCard>
  <h2 id="examples-with-real-world-scenarios">Examples with real-world scenarios</h2>
  <h3 id="email-recipients">Email recipients</h3>
  <TestDocCard :code="example18Code" :pug-code="example18PugCode">
    <CChipInput v-model="recipients" label="To:" placeholder="Add recipients..." separator=";" />
  </TestDocCard>
  <h3 id="skills-selector">Skills selector</h3>
  <TestDocCard :code="example19Code" :pug-code="example19PugCode">
    <CChipInput
      v-model="skills19"
      label="Your skills"
      :max-chips="10"
      placeholder="Add your skills..."
      :chip-class-name="'chip-primary'"
    />
  </TestDocCard>
  <h3 id="product-tags">Product tags</h3>
  <TestDocCard :code="example20Code" :pug-code="example20PugCode">
    <CChipInput
      v-model="tags20"
      label="Product tags"
      placeholder="Add tags..."
      size="sm"
      :chip-class-name="'chip-info'"
    />
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import CChipInput from '@/coreui/components/CChipInput.vue'
import CForm from '@/coreui/components/CForm.vue'
import CButton from '@/coreui/components/CButton.vue'

// example 1 (renamed: tags->tags1)
const tags1 = ref(['Vue.js', 'TypeScript', 'CoreUI'])

// example 2 (renamed: skills->skills2)
const skills2 = ref(['Problem Solving', 'Teamwork', 'Communication'])

// example 3
const smallTags = ref(['Small chip'])
const defaultTags = ref(['Default chip'])
const largeTags = ref(['Large chip'])

// example 4
const colorTags = ref(['primary', 'secondary', 'success', 'danger'])

// example 5 (renamed: tags->tags5)
const tags5 = ref(['Tagged', 'Items'])

// example 6 (renamed: tags->tags6)
const tags6 = ref(['Item 1'])

// example 7 (renamed: tags->tags7)
const tags7 = ref(['Press Enter'])

// example 8 (renamed: tags->tags8)
const tags8 = ref(['One', 'Two', 'Three'])

// example 9 (renamed: tags->tags9)
const tags9 = ref(["Blur won't create"])

// example 12
const items = ref(['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'])
const selectedItems = ref([])

const handleSelect = (selected) => {
  selectedItems.value = selected
}

// example 13 (renamed: tags->tags13)
const tags13 = ref(['Tag1', 'Tag2'])
const submitted = ref(false)
const submittedTags = ref('')

const handleSubmit = () => {
  submitted.value = true
  submittedTags.value = tags13.value.join(', ')
  setTimeout(() => {
    submitted.value = false
  }, 3000)
}

// example 14 (renamed: tags->tags14)
const tags14 = ref(['Demo', 'Events'])
const events = ref([])

const onAdd = (value) => {
  events.value.push({ type: 'add', value })
}

const onRemove = (value) => {
  events.value.push({ type: 'remove', value })
}

// example 15 (renamed: tags->tags15)
const tags15 = ref(['Vue', 'React', 'Angular'])

// example 16
const lastChange = ref('')

const handleChange = (values) => {
  lastChange.value = values.join(', ')
}

// example 17 (renamed: tags->tags17)
const tags17 = ref([])

// example 18
const recipients = ref(['user@example.com'])

// example 19 (renamed: skills->skills19)
const skills19 = ref(['JavaScript', 'Vue.js', 'TypeScript'])

// example 20 (renamed: tags->tags20)
const tags20 = ref(['electronics', 'gadgets', 'tech'])

// ---- example code: generated verbatim from doc/chip-input.md; do not edit by hand ----
const example1Code = `<template>
  <CChipInput v-model="tags" placeholder="Type and press Enter..." />
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const tags = ref(['Vue.js', 'TypeScript', 'CoreUI'])
<\/script>`

const example1PugCode = `<template lang="pug">
  CChipInput(v-model="tags" placeholder="Type and press Enter...")
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const tags = ref(['Vue.js', 'TypeScript', 'CoreUI'])
<\/script>`

const example2Code = `<template>
  <CChipInput id="skills-input" v-model="skills" label="Skills" placeholder="Add skill..." />
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const skills = ref(['Problem Solving', 'Teamwork', 'Communication'])
<\/script>`

const example2PugCode = `<template lang="pug">
  CChipInput#skills-input(v-model="skills" label="Skills" placeholder="Add skill...")
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const skills = ref(['Problem Solving', 'Teamwork', 'Communication'])
<\/script>`

const example3Code = `<template>
  <div>
    <div class="mb-3">
      <CChipInput
        id="skillsInputSm"
        v-model="smallTags"
        label="Small"
        size="sm"
        placeholder="Add a small chip"
      />
    </div>

    <div class="mb-3">
      <CChipInput
        id="skillsInputDefault"
        v-model="defaultTags"
        label="Default"
        placeholder="Add a default chip"
      />
    </div>

    <div>
      <CChipInput
        id="skillsInputLg"
        v-model="largeTags"
        label="Large"
        size="lg"
        placeholder="Add a large chip"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const smallTags = ref(['Small chip'])
const defaultTags = ref(['Default chip'])
const largeTags = ref(['Large chip'])
<\/script>`

const example3PugCode = `<template lang="pug">
  div
    div.mb-3
      CChipInput#skillsInputSm(
        v-model="smallTags"
        label="Small"
        size="sm"
        placeholder="Add a small chip"
      )
    div.mb-3
      CChipInput#skillsInputDefault(
        v-model="defaultTags"
        label="Default"
        placeholder="Add a default chip"
      )
    div
      CChipInput#skillsInputLg(
        v-model="largeTags"
        label="Large"
        size="lg"
        placeholder="Add a large chip"
      )
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const smallTags = ref(['Small chip'])
const defaultTags = ref(['Default chip'])
const largeTags = ref(['Large chip'])
<\/script>`

const example4Code = `<template>
  <div>
    <CChipInput
      v-model="colorTags"
      :chip-class-name="(value) => \`chip-\${value}\`"
      placeholder="Add color name (primary, secondary, etc.)"
    />
    <p class="mt-2 text-muted">
      <small>Try adding: primary, secondary, success, danger, warning, info</small>
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const colorTags = ref(['primary', 'secondary', 'success', 'danger'])
<\/script>`

const example4PugCode = `<template lang="pug">
  div
    CChipInput(
      v-model="colorTags"
      :chip-class-name="(value) => \`chip-\${value}\`"
      placeholder="Add color name (primary, secondary, etc.)"
    )
    p.mt-2.text-muted
      small Try adding: primary, secondary, success, danger, warning, info
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const colorTags = ref(['primary', 'secondary', 'success', 'danger'])
<\/script>`

const example5Code = `<template>
  <CChipInput v-model="tags" chip-class-name="chip-info" placeholder="Add tagged items..." />
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const tags = ref(['Tagged', 'Items'])
<\/script>`

const example5PugCode = `<template lang="pug">
  CChipInput(v-model="tags" chip-class-name="chip-info" placeholder="Add tagged items...")
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const tags = ref(['Tagged', 'Items'])
<\/script>`

const example6Code = `<template>
  <div>
    <CChipInput v-model="tags" separator=";" placeholder="Type and use ; to separate..." />
    <p class="mt-2 text-muted">
      <small>Use semicolon (;) as separator</small>
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const tags = ref(['Item 1'])
<\/script>`

const example6PugCode = `<template lang="pug">
  div
    CChipInput(v-model="tags" separator=";" placeholder="Type and use ; to separate...")
    p.mt-2.text-muted
      small Use semicolon (;) as separator
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const tags = ref(['Item 1'])
<\/script>`

const example7Code = `<template>
  <div>
    <CChipInput v-model="tags" :separator="null" placeholder="Type and press Enter..." />
    <p class="mt-2 text-muted">
      <small>Separator disabled - use Enter key to create chips</small>
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const tags = ref(['Press Enter'])
<\/script>`

const example7PugCode = `<template lang="pug">
  div
    CChipInput(v-model="tags" :separator="null" placeholder="Type and press Enter...")
    p.mt-2.text-muted
      small Separator disabled - use Enter key to create chips
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const tags = ref(['Press Enter'])
<\/script>`

const example8Code = `<template>
  <div>
    <CChipInput v-model="tags" :max-chips="5" placeholder="Max 5 chips" />
    <p class="mt-2 text-muted">
      <small>{{ tags.length }}/5 chips - {{ 5 - tags.length }} remaining</small>
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const tags = ref(['One', 'Two', 'Three'])
<\/script>`

const example8PugCode = `<template lang="pug">
  div
    CChipInput(v-model="tags" :max-chips="5" placeholder="Max 5 chips")
    p.mt-2.text-muted
      small {{ tags.length }}/5 chips - {{ 5 - tags.length }} remaining
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const tags = ref(['One', 'Two', 'Three'])
<\/script>`

const example9Code = `<template>
  <div>
    <CChipInput v-model="tags" :create-on-blur="false" placeholder="Must press Enter" />
    <p class="mt-2 text-muted">
      <small>Blurring won't create a chip - you must press Enter</small>
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const tags = ref(["Blur won't create"])
<\/script>`

const example9PugCode = `<template lang="pug">
  div
    CChipInput(v-model="tags" :create-on-blur="false" placeholder="Must press Enter")
    p.mt-2.text-muted
      small Blurring won't create a chip - you must press Enter
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const tags = ref(["Blur won't create"])
<\/script>`

const example10Code = `<template>
  <CChipInput disabled :model-value="['Read', 'Only', 'Disabled']" />
</template>

<script setup>
import { CChipInput } from '@coreui/vue'
<\/script>`

const example10PugCode = `<template lang="pug">
  CChipInput(disabled :model-value="['Read', 'Only', 'Disabled']")
</template>

<script setup>
import { CChipInput } from '@coreui/vue'
<\/script>`

const example11Code = `<template>
  <CChipInput read-only :model-value="['Read', 'Only', 'Mode']" />
</template>

<script setup>
import { CChipInput } from '@coreui/vue'
<\/script>`

const example11PugCode = `<template lang="pug">
  CChipInput(read-only :model-value="['Read', 'Only', 'Mode']")
</template>

<script setup>
import { CChipInput } from '@coreui/vue'
<\/script>`

const example12Code = `<template>
  <div>
    <CChipInput
      v-model="items"
      selectable
      placeholder="Click chips to select them..."
      @select="handleSelect"
    />

    <p v-if="selectedItems.length" class="mt-3 text-muted small">
      Selected: {{ selectedItems.join(', ') }}
    </p>
    <p v-else class="mt-3 text-muted small">No chips selected</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const items = ref(['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'])
const selectedItems = ref([])

const handleSelect = (selected) => {
  selectedItems.value = selected
}
<\/script>`

const example12PugCode = `<template lang="pug">
  div
    CChipInput(
      v-model="items"
      selectable
      placeholder="Click chips to select them..."
      @select="handleSelect"
    )
    p.mt-3.text-muted.small(v-if="selectedItems.length") Selected: {{ selectedItems.join(', ') }}
    p.mt-3.text-muted.small(v-else) No chips selected
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const items = ref(['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'])
const selectedItems = ref([])

const handleSelect = (selected) => {
  selectedItems.value = selected
}
<\/script>`

const example13Code = `<template>
  <CForm @submit.prevent="handleSubmit">
    <CChipInput v-model="tags" name="tags" label="Tags" placeholder="Add tags..." />
    <CButton type="submit" color="primary" class="mt-2">Submit</CButton>
    <div v-if="submitted" class="mt-2 text-success">
      <small>Form submitted with tags: {{ submittedTags }}</small>
    </div>
  </CForm>
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput, CForm, CButton } from '@coreui/vue'

const tags = ref(['Tag1', 'Tag2'])
const submitted = ref(false)
const submittedTags = ref('')

const handleSubmit = () => {
  submitted.value = true
  submittedTags.value = tags.value.join(', ')
  setTimeout(() => {
    submitted.value = false
  }, 3000)
}
<\/script>`

const example13PugCode = `<template lang="pug">
  CForm(@submit.prevent="handleSubmit")
    CChipInput(v-model="tags" name="tags" label="Tags" placeholder="Add tags...")
    CButton.mt-2(type="submit" color="primary") Submit
    div.mt-2.text-success(v-if="submitted")
      small Form submitted with tags: {{ submittedTags }}
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput, CForm, CButton } from '@coreui/vue'

const tags = ref(['Tag1', 'Tag2'])
const submitted = ref(false)
const submittedTags = ref('')

const handleSubmit = () => {
  submitted.value = true
  submittedTags.value = tags.value.join(', ')
  setTimeout(() => {
    submitted.value = false
  }, 3000)
}
<\/script>`

const example14Code = `<template>
  <div>
    <CChipInput
      v-model="tags"
      placeholder="Type to trigger events..."
      @add="onAdd"
      @remove="onRemove"
    />

    <div v-if="events.length" class="mt-3 p-3 bg-light rounded">
      <h6>Event Log:</h6>
      <ul class="list-unstyled small mb-0">
        <li v-for="(event, index) in events.slice(-5)" :key="index">
          <span class="badge bg-secondary me-2">{{ event.type }}</span>
          {{ event.value }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const tags = ref(['Demo', 'Events'])
const events = ref([])

const onAdd = (value) => {
  events.value.push({ type: 'add', value })
}

const onRemove = (value) => {
  events.value.push({ type: 'remove', value })
}
<\/script>`

const example14PugCode = `<template lang="pug">
  div
    CChipInput(
      v-model="tags"
      placeholder="Type to trigger events..."
      @add="onAdd"
      @remove="onRemove"
    )
    div.mt-3.p-3.bg-light.rounded(v-if="events.length")
      h6 Event Log:
      ul.list-unstyled.small.mb-0
        li(v-for="(event, index) in events.slice(-5)" :key="index")
          span.badge.bg-secondary.me-2 {{ event.type }}
          |  {{ event.value }}
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const tags = ref(['Demo', 'Events'])
const events = ref([])

const onAdd = (value) => {
  events.value.push({ type: 'add', value })
}

const onRemove = (value) => {
  events.value.push({ type: 'remove', value })
}
<\/script>`

const example15Code = `<template>
  <div>
    <CChipInput v-model="tags" placeholder="Type and press Enter..." />
    <div class="mt-3 text-body-secondary">Current values: {{ tags.join(', ') || '(empty)' }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const tags = ref(['Vue', 'React', 'Angular'])
<\/script>`

const example15PugCode = `<template lang="pug">
  div
    CChipInput(v-model="tags" placeholder="Type and press Enter...")
    div.mt-3.text-body-secondary Current values: {{ tags.join(', ') || '(empty)' }}
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const tags = ref(['Vue', 'React', 'Angular'])
<\/script>`

const example16Code = `<template>
  <div>
    <CChipInput
      :default-value="['HTML', 'CSS', 'JavaScript']"
      placeholder="Add more..."
      @change="handleChange"
    />
    <div class="mt-3 text-body-secondary">Last change: {{ lastChange || 'No changes yet' }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const lastChange = ref('')

const handleChange = (values) => {
  lastChange.value = values.join(', ')
}
<\/script>`

const example16PugCode = `<template lang="pug">
  div
    CChipInput(
      :default-value="['HTML', 'CSS', 'JavaScript']"
      placeholder="Add more..."
      @change="handleChange"
    )
    div.mt-3.text-body-secondary Last change: {{ lastChange || 'No changes yet' }}
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const lastChange = ref('')

const handleChange = (values) => {
  lastChange.value = values.join(', ')
}
<\/script>`

const example17Code = `<template>
  <div>
    <CChipInput v-model="tags" placeholder="Try pasting: apple,banana,cherry" />
    <p class="mt-2 text-muted">
      <small>Paste comma-separated values to create multiple chips at once</small>
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const tags = ref([])
<\/script>`

const example17PugCode = `<template lang="pug">
  div
    CChipInput(v-model="tags" placeholder="Try pasting: apple,banana,cherry")
    p.mt-2.text-muted
      small Paste comma-separated values to create multiple chips at once
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const tags = ref([])
<\/script>`

const example18Code = `<template>
  <CChipInput v-model="recipients" label="To:" placeholder="Add recipients..." separator=";" />
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const recipients = ref(['user@example.com'])
<\/script>`

const example18PugCode = `<template lang="pug">
  CChipInput(v-model="recipients" label="To:" placeholder="Add recipients..." separator=";")
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const recipients = ref(['user@example.com'])
<\/script>`

const example19Code = `<template>
  <CChipInput
    v-model="skills"
    label="Your skills"
    :max-chips="10"
    placeholder="Add your skills..."
    :chip-class-name="'chip-primary'"
  />
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const skills = ref(['JavaScript', 'Vue.js', 'TypeScript'])
<\/script>`

const example19PugCode = `<template lang="pug">
  CChipInput(
    v-model="skills"
    label="Your skills"
    :max-chips="10"
    placeholder="Add your skills..."
    :chip-class-name="'chip-primary'"
  )
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const skills = ref(['JavaScript', 'Vue.js', 'TypeScript'])
<\/script>`

const example20Code = `<template>
  <CChipInput
    v-model="tags"
    label="Product tags"
    placeholder="Add tags..."
    size="sm"
    :chip-class-name="'chip-info'"
  />
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const tags = ref(['electronics', 'gadgets', 'tech'])
<\/script>`

const example20PugCode = `<template lang="pug">
  CChipInput(
    v-model="tags"
    label="Product tags"
    placeholder="Add tags..."
    size="sm"
    :chip-class-name="'chip-info'"
  )
</template>

<script setup>
import { ref } from 'vue'
import { CChipInput } from '@coreui/vue'

const tags = ref(['electronics', 'gadgets', 'tech'])
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CChipInput',
    note: '未宣告 inheritAttrs: false，其餘屬性（含 class）會落在根元素 div.chip-input 上。label 為元件自己渲染的 label（不是 CFormControlWrapper），沒有 text、feedback 等 props。',
    props: [
      {
        name: 'chipClassName',
        type: 'string | ((value: string) => string | undefined)',
        desc: '套用在每個 chip 的 class；傳入函式時以該 chip 的值呼叫，回傳字串才會套用。'
      },
      {
        name: 'createOnBlur',
        type: 'boolean',
        default: 'true',
        desc: '輸入框失焦時，把目前輸入的文字新增為 chip；若焦點是移到某個 chip 上則不新增。'
      },
      {
        name: 'defaultValue',
        type: 'string[]',
        default: '[]',
        desc: '未受控（未使用 modelValue）時的初始 chips，僅在元件建立時讀取；為空陣列時改由 default slot 內容（子元素的 value prop 或文字）取得初始 chips。'
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        desc: '停用整個元件：輸入框停用、無法新增或移除 chip，chip 也套用停用樣式。'
      },
      {
        name: 'filter',
        type: 'boolean',
        default: 'false',
        desc: '讓 chip 使用篩選樣式（可選取並於選取時顯示勾選圖示）。'
      },
      { name: 'id', type: 'string', desc: '輸入框的 id，同時作為 label 的 for。' },
      { name: 'label', type: 'string | VNode', desc: '顯示在最前面的標籤（label.chip-input-label）；未設定則不渲染。' },
      {
        name: 'maxChips',
        type: 'number | null',
        default: 'null',
        desc: 'chips 數量上限；達到後不再新增（貼上或以分隔符輸入多筆時只取剩餘額度的前幾筆）。null 表示不限。'
      },
      {
        name: 'modelValue',
        type: 'string[]',
        desc: '目前的 chips；設定後元件為受控，需自行處理 update:modelValue 更新。重複與空白項目會被去除並 trim。'
      },
      {
        name: 'name',
        type: 'string',
        desc: '隱藏 input 的 name；未設定時使用自動產生的 id。該隱藏 input 的 value 固定以半形逗號串接所有 chips（不受 separator 影響）。'
      },
      { name: 'placeholder', type: 'string', default: "''", desc: '輸入框的 placeholder，並影響輸入框寬度（size）。' },
      {
        name: 'readOnly',
        type: 'boolean',
        default: 'false',
        desc: '唯讀：輸入框為 readonly，無法新增或移除 chip（chip 不顯示移除按鈕）。'
      },
      {
        name: 'removable',
        type: 'boolean',
        default: 'true',
        desc: '讓 chip 顯示移除按鈕；停用或唯讀時不顯示。'
      },
      { name: 'selectable', type: 'boolean', default: 'false', desc: '讓 chip 可被點擊或以鍵盤切換選取。' },
      {
        name: 'selectionMode',
        type: "'multiple' | 'single'",
        default: "'multiple'",
        desc: '選取模式；single 時一次只保留一個選取的 chip。選取結果以 select 事件回報（元件內部不受控）。'
      },
      {
        name: 'separator',
        type: 'string',
        default: "','",
        desc: '分隔字元；輸入或貼上包含此字元的文字時，會切分並一次新增多個 chips。設為空字串則停用切分。'
      },
      { name: 'size', type: "'sm' | 'lg'", desc: '套用 chip-input-sm／chip-input-lg 尺寸樣式（chip 本身不會跟著縮放）。' }
    ],
    models: [
      {
        name: 'v-model',
        prop: 'modelValue',
        event: 'update:modelValue',
        desc: 'chips 陣列（string[]）；新增或移除 chip 時回傳更新後的完整陣列。'
      }
    ],
    events: [
      { name: 'add', args: '(value: string)', desc: '新增一個 chip 時觸發；一次新增多筆（分隔符、貼上）時每筆各觸發一次，先於 update:modelValue。' },
      { name: 'change', args: '(chips: string[])', desc: 'chips 改變（新增或移除）時觸發，參數為更新後的完整陣列，與 update:modelValue 同時觸發。' },
      {
        name: 'input',
        args: '(value: string)',
        desc: '輸入框文字改變時觸發；以分隔符新增 chip 後會回傳分隔符之後剩餘的文字，貼上新增後回傳空字串。'
      },
      { name: 'remove', args: '(value: string)', desc: '移除一個 chip 時觸發，參數為被移除 chip 的值。' },
      {
        name: 'select',
        args: '(selected: string[])',
        desc: '選取的 chips 改變時觸發，參數為目前選取的 chip 值陣列；移除 chip 時也會觸發一次。'
      }
    ],
    exposed: [
      { name: 'rootRef', type: 'HTMLElement | undefined', desc: '根元素 div.chip-input 的 DOM 元素。' },
      { name: 'inputRef', type: 'HTMLInputElement | undefined', desc: '文字輸入框的 DOM 元素，可用來呼叫 focus()。' }
    ]
  }
]

</script>
