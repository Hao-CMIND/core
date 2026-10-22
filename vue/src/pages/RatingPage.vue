<template>
  <h2 id="how-to-use-vue-rating-component">How to use Vue Rating Component.</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CRating :value="3" />
  </TestDocCard>
  <h3 id="vmodel">vModel</h3>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CRating v-model="selected" />
    <div class="mt-3">Selected value: {{ selected }}</div>
  </TestDocCard>
  <h2 id="allow-clear">Allow clear</h2>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CRating allow-clear :value="3" />
  </TestDocCard>
  <h2 id="resettable">Resettable</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <div class="d-flex align-items-center">
      <CRating :value="currentValue4" @change="(value) => setCurrentValue4(value)" />
      <CButton class="ms-3" color="primary" @click="setCurrentValue4(null)">reset</CButton>
    </div>
  </TestDocCard>
  <h2 id="read-only">Read only</h2>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CRating read-only :value="3" />
  </TestDocCard>
  <h2 id="disabled">Disabled</h2>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CRating disabled :value="3" />
  </TestDocCard>
  <h2 id="tooltips">Tooltips</h2>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CRating tooltips :value="3" />
  </TestDocCard>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <CRating :tooltips="['Very bad', 'Bad', 'Meh', 'Good', 'Very good']" :value="3" />
  </TestDocCard>
  <h2 id="sizes">Sizes</h2>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <CRating size="sm" :value="3" />
    <CRating :value="3" />
    <CRating size="lg" :value="3" />
  </TestDocCard>
  <h2 id="precision">Precision</h2>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <CRating :precision="0.25" :value="3" />
  </TestDocCard>
  <h2 id="number-of-items">Number of items</h2>
  <TestDocCard :code="example11Code" :pug-code="example11PugCode">
    <CRating :item-count="20" :value="5" />
  </TestDocCard>
  <TestDocCard :code="example12Code" :pug-code="example12PugCode">
    <CRating :item-count="3" :value="1" />
  </TestDocCard>
  <h2 id="custom-icons">Custom icons</h2>
  <TestDocCard :code="example13Code" :pug-code="example13PugCode">
    <CRating :value="3">
      <template #activeIcon>
        <CIcon :icon="cisStar" custom-class-name=" " />
      </template>
      <template #icon>
        <CIcon :icon="cilStar" custom-class-name=" " />
      </template>
    </CRating>
  </TestDocCard>
  <TestDocCard :code="example14Code" :pug-code="example14PugCode">
    <CRating :value="3">
      <template #activeIcon>
        <CIcon :icon="cilHeart" custom-class-name="text-danger" />
      </template>
      <template #icon>
        <CIcon :icon="cilHeart" custom-class-name=" " />
      </template>
    </CRating>
  </TestDocCard>
  <TestDocCard :code="example15Code" :pug-code="example15PugCode">
    <CRating
      highlight-only-selected
      :tooltips="['Very bad', 'Bad', 'Meh', 'Good', 'Very good']"
      :value="3"
    >
      <template #icon="{ value }">
        <CIcon :icon="icons[value].icon" :custom-class-name="icons[value].customClassName" />
      </template>
      <template #activeIcon="{ value }">
        <CIcon
          :icon="activeIcons[value].icon"
          :custom-class-name="activeIcons[value].customClassName"
        />
      </template>
    </CRating>
  </TestDocCard>
  <h2 id="custom-feedback">Custom feedback</h2>
  <TestDocCard :code="example16Code" :pug-code="example16PugCode">
    <div class="d-flex align-items-center">
      <div class="text-body-secondary me-3">{{ currentValue16 }} / 5</div>
      <CRating
        class="d-inline-flex"
        :value="currentValue16"
        @change="(value) => setCurrentValue16(value)"
        @hover="(value) => setLabel(value ? labels[value] : labels[currentValue16])"
      />
      <CBadge v-if="label" class="ms-3" color="dark">{{ label }}</CBadge>
    </div>
  </TestDocCard>
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import { ref } from 'vue'
import CRating from '@/coreui/components/CRating.vue'
import CButton from '@/coreui/components/CButton.vue'
import CIcon from '@/coreui/components/CIcon.vue'
import CBadge from '@/coreui/components/CBadge.vue'
// @coreui/icons-pro is not installed: the free @coreui/icons package has the same icons
// (cilStar, cilHeart, cilMood*, cilMeh); only the solid cisStar is missing, so define it locally.
import {
  cilStar,
  cilHeart,
  cilMoodVeryBad,
  cilMoodBad,
  cilMeh,
  cilMoodGood,
  cilMoodVeryGood,
} from '@coreui/icons'
const cisStar = [
  '512 512',
  '<polygon fill="var(--ci-primary-color, currentColor)" points="256 36.196 327.975 181.999 488.804 205.372 372.402 318.828 399.873 479.004 256 403.364 112.127 479.004 139.598 318.828 23.196 205.372 184.025 181.999 256 36.196"/>',
]

// example 2
const selected = ref(2)

// example 4 (renamed: currentValue->currentValue4, setCurrentValue->setCurrentValue4)
const currentValue4 = ref(3)
const setCurrentValue4 = (value) => {
  currentValue4.value = value
}

// example 15
const icons = {
  1: { icon: cilMoodVeryBad, customClassName: ' ' },
  2: { icon: cilMoodBad, customClassName: ' ' },
  3: { icon: cilMeh, customClassName: ' ' },
  4: { icon: cilMoodGood, customClassName: ' ' },
  5: { icon: cilMoodVeryGood, customClassName: ' ' },
}
const activeIcons = {
  1: { icon: cilMoodVeryBad, customClassName: 'text-danger-emphasis' },
  2: { icon: cilMoodBad, customClassName: 'text-danger' },
  3: { icon: cilMeh, customClassName: 'text-warning' },
  4: { icon: cilMoodGood, customClassName: 'text-success' },
  5: { icon: cilMoodVeryGood, customClassName: 'text-success-emphasis' },
}

// example 16 (renamed: currentValue->currentValue16, setCurrentValue->setCurrentValue16)
const currentValue16 = ref(3)
const setCurrentValue16 = (value) => {
  currentValue16.value = value
}
const labels = {
  1: 'Very bad',
  2: 'Bad',
  3: 'Meh',
  4: 'Good',
  5: 'Very good',
}
const label = ref(labels[3])
const setLabel = (_label) => {
  label.value = _label
}

// ---- example code: generated verbatim from doc/rating.md; do not edit by hand ----
const example1Code = `<template>
  <CRating :value="3" />
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
<\/script>`

const example1PugCode = `<template lang="pug">
  CRating(:value="3")
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
<\/script>`

const example2Code = `<template>
  <CRating v-model="selected" />
  <div class="mt-3">Selected value: {{ selected }}</div>
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
import { ref } from 'vue'
const selected = ref(2)
<\/script>`

const example2PugCode = `<template lang="pug">
  CRating(v-model="selected")
  div.mt-3 Selected value: {{ selected }}
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
import { ref } from 'vue'
const selected = ref(2)
<\/script>`

const example3Code = `<template>
  <CRating allow-clear :value="3" />
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
<\/script>`

const example3PugCode = `<template lang="pug">
  CRating(allow-clear :value="3")
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
<\/script>`

const example4Code = `<template>
  <div class="d-flex align-items-center">
    <CRating :value="currentValue" @change="(value) => setCurrentValue(value)" />
    <CButton class="ms-3" color="primary" @click="setCurrentValue(null)">reset</CButton>
  </div>
</template>

<script setup>
import { CButton } from '@coreui/vue'
import { CRating } from '@coreui/vue-pro'
import { ref } from 'vue'
const currentValue = ref(3)
const setCurrentValue = (value) => {
  currentValue.value = value
}
<\/script>`

const example4PugCode = `<template lang="pug">
  div.d-flex.align-items-center
    CRating(:value="currentValue" @change="(value) => setCurrentValue(value)")
    CButton.ms-3(color="primary" @click="setCurrentValue(null)") reset
</template>

<script setup>
import { CButton } from '@coreui/vue'
import { CRating } from '@coreui/vue-pro'
import { ref } from 'vue'
const currentValue = ref(3)
const setCurrentValue = (value) => {
  currentValue.value = value
}
<\/script>`

const example5Code = `<template>
  <CRating read-only :value="3" />
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
<\/script>`

const example5PugCode = `<template lang="pug">
  CRating(read-only :value="3")
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
<\/script>`

const example6Code = `<template>
  <CRating disabled :value="3" />
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
<\/script>`

const example6PugCode = `<template lang="pug">
  CRating(disabled :value="3")
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
<\/script>`

const example7Code = `<template>
  <CRating tooltips :value="3" />
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
<\/script>`

const example7PugCode = `<template lang="pug">
  CRating(tooltips :value="3")
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
<\/script>`

const example8Code = `<template>
  <CRating :tooltips="['Very bad', 'Bad', 'Meh', 'Good', 'Very good']" :value="3" />
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
<\/script>`

const example8PugCode = `<template lang="pug">
  CRating(:tooltips="['Very bad', 'Bad', 'Meh', 'Good', 'Very good']" :value="3")
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
<\/script>`

const example9Code = `<template>
  <CRating size="sm" :value="3" />
  <CRating :value="3" />
  <CRating size="lg" :value="3" />
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
<\/script>`

const example9PugCode = `<template lang="pug">
  CRating(size="sm" :value="3")
  CRating(:value="3")
  CRating(size="lg" :value="3")
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
<\/script>`

const example10Code = `<template>
  <CRating :precision="0.25" :value="3" />
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
<\/script>`

const example10PugCode = `<template lang="pug">
  CRating(:precision="0.25" :value="3")
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
<\/script>`

const example11Code = `<template>
  <CRating :item-count="20" :value="5" />
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
<\/script>`

const example11PugCode = `<template lang="pug">
  CRating(:item-count="20" :value="5")
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
<\/script>`

const example12Code = `<template>
  <CRating :item-count="3" :value="1" />
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
<\/script>`

const example12PugCode = `<template lang="pug">
  CRating(:item-count="3" :value="1")
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
<\/script>`

const example13Code = `<template>
  <CRating :value="3">
    <template #activeIcon>
      <CIcon :icon="cisStar" custom-class-name=" " />
    </template>
    <template #icon>
      <CIcon :icon="cilStar" custom-class-name=" " />
    </template>
  </CRating>
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
import { CIcon } from '@coreui/icons-vue'
import { cilStar, cisStar } from '@coreui/icons-pro'
<\/script>`

const example13PugCode = `<template lang="pug">
  CRating(:value="3")
    template(#activeIcon)
      CIcon(:icon="cisStar" custom-class-name=" ")
    template(#icon)
      CIcon(:icon="cilStar" custom-class-name=" ")
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
import { CIcon } from '@coreui/icons-vue'
import { cilStar, cisStar } from '@coreui/icons-pro'
<\/script>`

const example14Code = `<template>
  <CRating :value="3">
    <template #activeIcon>
      <CIcon :icon="cilHeart" custom-class-name="text-danger" />
    </template>
    <template #icon>
      <CIcon :icon="cilHeart" custom-class-name=" " />
    </template>
  </CRating>
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
import { CIcon } from '@coreui/icons-vue'
import { cilHeart } from '@coreui/icons-pro'
<\/script>`

const example14PugCode = `<template lang="pug">
  CRating(:value="3")
    template(#activeIcon)
      CIcon(:icon="cilHeart" custom-class-name="text-danger")
    template(#icon)
      CIcon(:icon="cilHeart" custom-class-name=" ")
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
import { CIcon } from '@coreui/icons-vue'
import { cilHeart } from '@coreui/icons-pro'
<\/script>`

const example15Code = `<template>
  <CRating
    highlight-only-selected
    :tooltips="['Very bad', 'Bad', 'Meh', 'Good', 'Very good']"
    :value="3"
  >
    <template #icon="{ value }">
      <CIcon :icon="icons[value].icon" :custom-class-name="icons[value].customClassName" />
    </template>
    <template #activeIcon="{ value }">
      <CIcon
        :icon="activeIcons[value].icon"
        :custom-class-name="activeIcons[value].customClassName"
      />
    </template>
  </CRating>
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
import { CIcon } from '@coreui/icons-vue'
import { cilMoodVeryBad, cilMoodBad, cilMoodGood, cilMoodVeryGood, cilMeh } from '@coreui/icons-pro'
const icons = {
  1: { icon: cilMoodVeryBad, customClassName: ' ' },
  2: { icon: cilMoodBad, customClassName: ' ' },
  3: { icon: cilMeh, customClassName: ' ' },
  4: { icon: cilMoodGood, customClassName: ' ' },
  5: { icon: cilMoodVeryGood, customClassName: ' ' },
}
const activeIcons = {
  1: { icon: cilMoodVeryBad, customClassName: 'text-danger-emphasis' },
  2: { icon: cilMoodBad, customClassName: 'text-danger' },
  3: { icon: cilMeh, customClassName: 'text-warning' },
  4: { icon: cilMoodGood, customClassName: 'text-success' },
  5: { icon: cilMoodVeryGood, customClassName: 'text-success-emphasis' },
}
<\/script>`

const example15PugCode = `<template lang="pug">
  CRating(
    highlight-only-selected
    :tooltips="['Very bad', 'Bad', 'Meh', 'Good', 'Very good']"
    :value="3"
  )
    template(#icon="{ value }")
      CIcon(:icon="icons[value].icon" :custom-class-name="icons[value].customClassName")
    template(#activeIcon="{ value }")
      CIcon(
        :icon="activeIcons[value].icon"
        :custom-class-name="activeIcons[value].customClassName"
      )
</template>

<script setup>
import { CRating } from '@coreui/vue-pro'
import { CIcon } from '@coreui/icons-vue'
import { cilMoodVeryBad, cilMoodBad, cilMoodGood, cilMoodVeryGood, cilMeh } from '@coreui/icons-pro'
const icons = {
  1: { icon: cilMoodVeryBad, customClassName: ' ' },
  2: { icon: cilMoodBad, customClassName: ' ' },
  3: { icon: cilMeh, customClassName: ' ' },
  4: { icon: cilMoodGood, customClassName: ' ' },
  5: { icon: cilMoodVeryGood, customClassName: ' ' },
}
const activeIcons = {
  1: { icon: cilMoodVeryBad, customClassName: 'text-danger-emphasis' },
  2: { icon: cilMoodBad, customClassName: 'text-danger' },
  3: { icon: cilMeh, customClassName: 'text-warning' },
  4: { icon: cilMoodGood, customClassName: 'text-success' },
  5: { icon: cilMoodVeryGood, customClassName: 'text-success-emphasis' },
}
<\/script>`

const example16Code = `<template>
  <div class="d-flex align-items-center">
    <div class="text-body-secondary me-3">{{ currentValue }} / 5</div>
    <CRating
      class="d-inline-flex"
      :value="currentValue"
      @change="(value) => setCurrentValue(value)"
      @hover="(value) => setLabel(value ? labels[value] : labels[currentValue])"
    />
    <CBadge v-if="label" class="ms-3" color="dark">{{ label }}</CBadge>
  </div>
</template>

<script setup>
import { CBadge } from '@coreui/vue'
import { CRating } from '@coreui/vue-pro'
import { ref } from 'vue'
const currentValue = ref(3)
const setCurrentValue = (value) => {
  currentValue.value = value
}
const labels = {
  1: 'Very bad',
  2: 'Bad',
  3: 'Meh',
  4: 'Good',
  5: 'Very good',
}
const label = ref(labels[3])
const setLabel = (_label) => {
  label.value = _label
}
<\/script>`

const example16PugCode = `<template lang="pug">
  div.d-flex.align-items-center
    div.text-body-secondary.me-3 {{ currentValue }} / 5
    CRating.d-inline-flex(
      :value="currentValue"
      @change="(value) => setCurrentValue(value)"
      @hover="(value) => setLabel(value ? labels[value] : labels[currentValue])"
    )
    CBadge.ms-3(v-if="label" color="dark") {{ label }}
</template>

<script setup>
import { CBadge } from '@coreui/vue'
import { CRating } from '@coreui/vue-pro'
import { ref } from 'vue'
const currentValue = ref(3)
const setCurrentValue = (value) => {
  currentValue.value = value
}
const labels = {
  1: 'Very bad',
  2: 'Bad',
  3: 'Meh',
  4: 'Good',
  5: 'Very good',
}
const label = ref(labels[3])
const setLabel = (_label) => {
  label.value = _label
}
<\/script>`

</script>
