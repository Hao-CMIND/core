<template>
  <h2 id="basic-example">Basic Example</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CForm>
      <div class="mb-3">
        <COneTimePassword id="basicOTP" v-model="value1" label="Enter OTP Code" name="otp">
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
        </COneTimePassword>
      </div>
      <div v-if="value1" class="text-body-secondary small">Current value: {{ value1 }}</div>
    </CForm>
  </TestDocCard>
  <h2 id="one-time-password-types">One-time password types</h2>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <div class="mb-3">
      <COneTimePassword label="Numeric OTP (default)" type="number">
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
    <div class="mb-3">
      <COneTimePassword label="Text OTP" type="text">
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
    <div>
      <COneTimePassword label="Masked OTP (hidden characters)" masked>
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
  </TestDocCard>
  <h2 id="placeholders">Placeholders</h2>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <div class="mb-3">
      <COneTimePassword label="Single character placeholder" placeholder="0">
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
    <div class="mb-3">
      <COneTimePassword label="Different placeholders per field" placeholder="123456">
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
    <div>
      <COneTimePassword label="Letter placeholders" type="text" placeholder="ABCDEF">
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
  </TestDocCard>
  <h2 id="pre-filled-values">Pre-filled values</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CForm>
      <div class="mb-3">
        <COneTimePassword
          id="prefilledOTPModel"
          v-model="value4"
          label="OTP with pre-filled value (v-model)"
          name="otp1"
        >
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
        </COneTimePassword>
      </div>
      <div class="mb-3">
        <COneTimePassword
          id="prefilledOTPValue"
          label="OTP with pre-filled value (value prop)"
          name="otp2"
          :value="valueWithProp"
          @change="handleChange"
        >
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
        </COneTimePassword>
      </div>
    </CForm>
  </TestDocCard>
  <h2 id="input-modes">Input modes</h2>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <div class="mb-3">
      <COneTimePassword label="Linear mode (sequential input)" :linear="true">
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
    <div>
      <COneTimePassword label="Non-linear mode (free navigation)" :linear="false">
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
  </TestDocCard>
  <h2 id="auto-submit">Auto-submit</h2>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <form @submit.prevent="handleSubmit">
      <COneTimePassword
        v-model="otpValue"
        label="Auto-submit OTP (fill all 6 digits)"
        :auto-submit="true"
        @complete="onComplete"
      >
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
      <div class="mt-2">
        <small v-if="submitted" class="text-success">Form submitted with code: {{ otpValue }}</small>
        <small v-else class="text-muted">Fill all fields to auto-submit</small>
      </div>
    </form>
  </TestDocCard>
  <h2 id="custom-layouts">Custom layouts</h2>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <div class="mb-3">
      <COneTimePassword label="6-digit OTP with separators">
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <div class="px-2 text-body-tertiary fw-bold">-</div>
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
    <div class="mb-3">
      <COneTimePassword label="9-digit OTP with separators">
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <div class="px-2 text-body-tertiary fw-bold">•</div>
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <div class="px-2 text-body-tertiary fw-bold">•</div>
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
    <div>
      <COneTimePassword label="4-digit PIN" masked>
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <div class="mb-3">
      <COneTimePassword label="Large OTP input" size="lg">
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
    <div class="mb-3">
      <COneTimePassword label="Default OTP input">
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
    <div>
      <COneTimePassword label="Small OTP input" size="sm">
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
  </TestDocCard>
  <h2 id="disabled-state">Disabled state</h2>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <COneTimePassword label="Disabled OTP" value="123456" disabled>
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
    </COneTimePassword>
  </TestDocCard>
  <h2 id="read-only-state">Read-only state</h2>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <COneTimePassword v-model="value10" readonly>
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
    </COneTimePassword>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import CForm from '@/coreui/components/CForm.vue'
import COneTimePassword from '@/coreui/components/COneTimePassword.vue'
import COneTimePasswordInput from '@/coreui/components/COneTimePasswordInput.vue'

// example 1 (renamed: value->value1)
const value1 = ref('')

// example 4 (renamed: value->value4)
const value4 = ref('123456')
const valueWithProp = ref('654321')

const handleChange = (newValue) => {
  valueWithProp.value = newValue
}

// example 6
const otpValue = ref('')
const submitted = ref(false)

const onComplete = (value) => {
  console.log('OTP completed:', value)
}

const handleSubmit = (event) => {
  event.preventDefault()
  submitted.value = true
  setTimeout(() => {
    submitted.value = false
  }, 3000)
}

// example 10 (renamed: value->value10)
const value10 = ref('1234')

// ---- example code: generated verbatim from doc/one-time-password-input.md; do not edit by hand ----
const example1Code = `<template>
  <CForm>
    <div class="mb-3">
      <COneTimePassword id="basicOTP" v-model="value" label="Enter OTP Code" name="otp">
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
    <div v-if="value" class="text-body-secondary small">Current value: {{ value }}</div>
  </CForm>
</template>

<script setup>
import { ref } from 'vue'
import { CForm } from '@coreui/vue'
import { COneTimePassword, COneTimePasswordInput } from '@coreui/vue-pro'

const value = ref('')
<\/script>`

const example1PugCode = `<template lang="pug">
  CForm
    div.mb-3
      COneTimePassword#basicOTP(v-model="value" label="Enter OTP Code" name="otp")
        COneTimePasswordInput
        COneTimePasswordInput
        COneTimePasswordInput
        COneTimePasswordInput
        COneTimePasswordInput
        COneTimePasswordInput
    div.text-body-secondary.small(v-if="value") Current value: {{ value }}
</template>

<script setup>
import { ref } from 'vue'
import { CForm } from '@coreui/vue'
import { COneTimePassword, COneTimePasswordInput } from '@coreui/vue-pro'

const value = ref('')
<\/script>`

const example2Code = `<template>
  <div class="mb-3">
    <COneTimePassword label="Numeric OTP (default)" type="number">
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
    </COneTimePassword>
  </div>
  <div class="mb-3">
    <COneTimePassword label="Text OTP" type="text">
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
    </COneTimePassword>
  </div>
  <div>
    <COneTimePassword label="Masked OTP (hidden characters)" masked>
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
    </COneTimePassword>
  </div>
</template>

<script setup>
import { COneTimePassword, COneTimePasswordInput } from '@coreui/vue-pro'
<\/script>`

const example2PugCode = `<template lang="pug">
  div.mb-3
    COneTimePassword(label="Numeric OTP (default)" type="number")
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
  div.mb-3
    COneTimePassword(label="Text OTP" type="text")
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
  div
    COneTimePassword(label="Masked OTP (hidden characters)" masked)
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
</template>

<script setup>
import { COneTimePassword, COneTimePasswordInput } from '@coreui/vue-pro'
<\/script>`

const example3Code = `<template>
  <div class="mb-3">
    <COneTimePassword label="Single character placeholder" placeholder="0">
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
    </COneTimePassword>
  </div>
  <div class="mb-3">
    <COneTimePassword label="Different placeholders per field" placeholder="123456">
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
    </COneTimePassword>
  </div>
  <div>
    <COneTimePassword label="Letter placeholders" type="text" placeholder="ABCDEF">
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
    </COneTimePassword>
  </div>
</template>

<script setup>
import { COneTimePassword, COneTimePasswordInput } from '@coreui/vue-pro'
<\/script>`

const example3PugCode = `<template lang="pug">
  div.mb-3
    COneTimePassword(label="Single character placeholder" placeholder="0")
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
  div.mb-3
    COneTimePassword(label="Different placeholders per field" placeholder="123456")
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
  div
    COneTimePassword(label="Letter placeholders" type="text" placeholder="ABCDEF")
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
</template>

<script setup>
import { COneTimePassword, COneTimePasswordInput } from '@coreui/vue-pro'
<\/script>`

const example4Code = `<template>
  <CForm>
    <div class="mb-3">
      <COneTimePassword
        id="prefilledOTPModel"
        v-model="value"
        label="OTP with pre-filled value (v-model)"
        name="otp1"
      >
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
    <div class="mb-3">
      <COneTimePassword
        id="prefilledOTPValue"
        label="OTP with pre-filled value (value prop)"
        name="otp2"
        :value="valueWithProp"
        @change="handleChange"
      >
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
  </CForm>
</template>

<script setup>
import { ref } from 'vue'
import { CForm } from '@coreui/vue'
import { COneTimePassword, COneTimePasswordInput } from '@coreui/vue-pro'

const value = ref('123456')
const valueWithProp = ref('654321')

const handleChange = (newValue) => {
  valueWithProp.value = newValue
}
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example4PugCode = `<template lang="pug">
  CForm
    div.mb-3
      COneTimePassword#prefilledOTPModel(v-model="value" label="OTP with pre-filled value (v-model)" name="otp1")
        COneTimePasswordInput
        COneTimePasswordInput
        COneTimePasswordInput
        COneTimePasswordInput
        COneTimePasswordInput
        COneTimePasswordInput
    div.mb-3
      COneTimePassword#prefilledOTPValue(label="OTP with pre-filled value (value prop)" name="otp2" :value="valueWithProp" @change="handleChange")
        COneTimePasswordInput
        COneTimePasswordInput
        COneTimePasswordInput
        COneTimePasswordInput
        COneTimePasswordInput
        COneTimePasswordInput
</template>

<script setup>
import { ref } from 'vue'
import { CForm } from '@coreui/vue'
import { COneTimePassword, COneTimePasswordInput } from '@coreui/vue-pro'

const value = ref('123456')
const valueWithProp = ref('654321')

const handleChange = (newValue) => {
  valueWithProp.value = newValue
}
<\/script>`

const example5Code = `<template>
  <div class="mb-3">
    <COneTimePassword label="Linear mode (sequential input)" :linear="true">
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
    </COneTimePassword>
  </div>
  <div>
    <COneTimePassword label="Non-linear mode (free navigation)" :linear="false">
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
    </COneTimePassword>
  </div>
</template>

<script setup>
import { COneTimePassword, COneTimePasswordInput } from '@coreui/vue-pro'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example5PugCode = `<template lang="pug">
  div.mb-3
    COneTimePassword(label="Linear mode (sequential input)" :linear="true")
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
  div
    COneTimePassword(label="Non-linear mode (free navigation)" :linear="false")
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
</template>

<script setup>
import { COneTimePassword, COneTimePasswordInput } from '@coreui/vue-pro'
<\/script>`

const example6Code = `<template>
  <form @submit.prevent="handleSubmit">
    <COneTimePassword
      v-model="otpValue"
      label="Auto-submit OTP (fill all 6 digits)"
      :auto-submit="true"
      @complete="onComplete"
    >
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
    </COneTimePassword>
    <div class="mt-2">
      <small v-if="submitted" class="text-success">Form submitted with code: {{ otpValue }}</small>
      <small v-else class="text-muted">Fill all fields to auto-submit</small>
    </div>
  </form>
</template>

<script setup>
import { ref } from 'vue'
import { COneTimePassword, COneTimePasswordInput } from '@coreui/vue-pro'

const otpValue = ref('')
const submitted = ref(false)

const onComplete = (value) => {
  console.log('OTP completed:', value)
}

const handleSubmit = (event) => {
  event.preventDefault()
  submitted.value = true
  setTimeout(() => {
    submitted.value = false
  }, 3000)
}
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example6PugCode = `<template lang="pug">
  form(@submit.prevent="handleSubmit")
    COneTimePassword(v-model="otpValue" label="Auto-submit OTP (fill all 6 digits)" :auto-submit="true" @complete="onComplete")
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
    div.mt-2
      small.text-success(v-if="submitted")
        | Form submitted with code: 
        | {{ otpValue }}
      small.text-muted(v-else) Fill all fields to auto-submit
</template>

<script setup>
import { ref } from 'vue'
import { COneTimePassword, COneTimePasswordInput } from '@coreui/vue-pro'

const otpValue = ref('')
const submitted = ref(false)

const onComplete = (value) => {
  console.log('OTP completed:', value)
}

const handleSubmit = (event) => {
  event.preventDefault()
  submitted.value = true
  setTimeout(() => {
    submitted.value = false
  }, 3000)
}
<\/script>`

const example7Code = `<template>
  <div class="mb-3">
    <COneTimePassword label="6-digit OTP with separators">
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <div class="px-2 text-body-tertiary fw-bold">-</div>
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
    </COneTimePassword>
  </div>
  <div class="mb-3">
    <COneTimePassword label="9-digit OTP with separators">
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <div class="px-2 text-body-tertiary fw-bold">•</div>
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <div class="px-2 text-body-tertiary fw-bold">•</div>
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
    </COneTimePassword>
  </div>
  <div>
    <COneTimePassword label="4-digit PIN" masked>
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
    </COneTimePassword>
  </div>
</template>

<script setup>
import { COneTimePassword, COneTimePasswordInput } from '@coreui/vue-pro'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example7PugCode = `<template lang="pug">
  div.mb-3
    COneTimePassword(label="6-digit OTP with separators")
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      div.px-2.text-body-tertiary.fw-bold -
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
  div.mb-3
    COneTimePassword(label="9-digit OTP with separators")
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      div.px-2.text-body-tertiary.fw-bold •
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      div.px-2.text-body-tertiary.fw-bold •
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
  div
    COneTimePassword(label="4-digit PIN" masked)
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
</template>

<script setup>
import { COneTimePassword, COneTimePasswordInput } from '@coreui/vue-pro'
<\/script>`

const example8Code = `<template>
  <div class="mb-3">
    <COneTimePassword label="Large OTP input" size="lg">
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
    </COneTimePassword>
  </div>
  <div class="mb-3">
    <COneTimePassword label="Default OTP input">
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
    </COneTimePassword>
  </div>
  <div>
    <COneTimePassword label="Small OTP input" size="sm">
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
    </COneTimePassword>
  </div>
</template>

<script setup>
import { COneTimePassword, COneTimePasswordInput } from '@coreui/vue-pro'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example8PugCode = `<template lang="pug">
  div.mb-3
    COneTimePassword(label="Large OTP input" size="lg")
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
  div.mb-3
    COneTimePassword(label="Default OTP input")
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
  div
    COneTimePassword(label="Small OTP input" size="sm")
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
      COneTimePasswordInput
</template>

<script setup>
import { COneTimePassword, COneTimePasswordInput } from '@coreui/vue-pro'
<\/script>`

const example9Code = `<template>
  <COneTimePassword label="Disabled OTP" value="123456" disabled>
    <COneTimePasswordInput />
    <COneTimePasswordInput />
    <COneTimePasswordInput />
    <COneTimePasswordInput />
    <COneTimePasswordInput />
    <COneTimePasswordInput />
  </COneTimePassword>
</template>

<script setup>
import { COneTimePassword, COneTimePasswordInput } from '@coreui/vue-pro'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example9PugCode = `<template lang="pug">
  COneTimePassword(label="Disabled OTP" value="123456" disabled)
    COneTimePasswordInput
    COneTimePasswordInput
    COneTimePasswordInput
    COneTimePasswordInput
    COneTimePasswordInput
    COneTimePasswordInput
</template>

<script setup>
import { COneTimePassword, COneTimePasswordInput } from '@coreui/vue-pro'
<\/script>`

const example10Code = `<template>
  <COneTimePassword v-model="value" readonly>
    <COneTimePasswordInput />
    <COneTimePasswordInput />
    <COneTimePasswordInput />
    <COneTimePasswordInput />
  </COneTimePassword>
</template>

<script setup>
import { ref } from 'vue'
import { COneTimePassword, COneTimePasswordInput } from '@coreui/vue-pro'

const value = ref('1234')
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example10PugCode = `<template lang="pug">
  COneTimePassword(v-model="value" readonly)
    COneTimePasswordInput
    COneTimePasswordInput
    COneTimePasswordInput
    COneTimePasswordInput
</template>

<script setup>
import { ref } from 'vue'
import { COneTimePassword, COneTimePasswordInput } from '@coreui/vue-pro'

const value = ref('1234')
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'COneTimePassword',
    note: 'inheritAttrs: false：額外的屬性（含 class、style、aria-describedby 等）會套用到內部的 div.form-otp 容器，而非單一 input。需在 default slot 內放置多個 COneTimePasswordInput（本身沒有自訂 props，屬性直接落在 input 上），每個對應一個字元輸入框；COneTimePassword 會統一設定這些輸入框的 id、name、placeholder、disabled、readonly、required、aria-label 等（子元件自行設定的值優先或與之合併）。label、text、feedback 相關 props 由內部的 CFormControlWrapper 處理。',
    props: [
      {
        name: 'ariaLabel',
        type: '(index: number, count: number) => string',
        default: '(index, count) => `Digit ${index + 1} of ${count}`',
        desc: '產生每個輸入框的 aria-label；index 從 0 起算，count 為輸入框總數。'
      },
      { name: 'autoSubmit', type: 'boolean', default: 'false', desc: '輸入完成（長度等於輸入框數量）後，自動對所屬的 form 呼叫 requestSubmit()。' },
      { name: 'defaultValue', type: 'string | number', desc: '輸入框數量確定時使用的預設值；modelValue 與 value 都未提供時才會採用。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用所有輸入框與內部的隱藏 input。' },
      { name: 'feedback', type: 'string', desc: '一般回饋訊息；需 valid 或 invalid 為 true 才會顯示。' },
      { name: 'feedbackInvalid', type: 'string', desc: '驗證失敗時顯示的回饋訊息（不需設定 invalid 即會渲染）。' },
      { name: 'feedbackValid', type: 'string', desc: '驗證成功時顯示的回饋訊息（不需設定 valid 即會渲染）。' },
      { name: 'floatingClassName', type: 'string', desc: '使用 floatingLabel 時，套用在外層 CFormFloating 的 class。' },
      { name: 'floatingLabel', type: 'string', desc: '浮動標籤文字；設定後改以 CFormFloating 包覆，並以此文字作為標籤（有 label 時優先顯示 label）。' },
      { name: 'id', type: 'string', desc: '用於標籤的 for、隱藏 input 的 id，以及各輸入框 id（"id-索引"，子元件自行設定 id 時優先）。' },
      { name: 'invalid', type: 'boolean', desc: '標示為驗證失敗，輸入框套用 is-invalid，並讓 feedback 以失敗樣式顯示。' },
      { name: 'label', type: 'string', desc: '輸入框組上方的標籤文字。' },
      { name: 'linear', type: 'boolean', default: 'true', desc: '線性輸入：焦點落在空白輸入框時會跳到第一個空白輸入框，且目前輸入框為空時 ArrowRight 不會移動焦點。' },
      { name: 'masked', type: 'boolean', default: 'false', desc: '遮蔽輸入內容，輸入框的 type 改為 password。' },
      { name: 'modelValue', type: 'string | number', desc: '目前的值，搭配 v-model 使用；內容會依字元切分填入各輸入框。' },
      { name: 'name', type: 'string', desc: '隱藏 input 的 name（提交表單時送出完整值），各輸入框的 name 為 "name-索引"（子元件自行設定 name 時優先）。' },
      { name: 'placeholder', type: 'string', desc: '輸入框的 placeholder；字串長度大於 1 時依索引取對應字元分配給各輸入框，否則全部使用同一個。' },
      { name: 'readonly', type: 'boolean', default: 'false', desc: '輸入框唯讀。' },
      { name: 'required', type: 'boolean', default: 'false', desc: '將所有輸入框標示為必填。' },
      { name: 'size', type: "'sm' | 'lg'", desc: '尺寸，套用 form-otp-sm / form-otp-lg。' },
      { name: 'text', type: 'string', desc: '輸入框組下方的說明文字。' },
      { name: 'tooltipFeedback', type: 'boolean', desc: '回饋訊息改用 tooltip 樣式顯示。' },
      {
        name: 'type',
        type: "'number' | 'text'",
        default: "'number'",
        desc: "輸入類型：'number' 僅接受數字（貼上時會濾除非數字字元，並設定 inputmode 為 numeric），'text' 接受任意單一字元。"
      },
      { name: 'valid', type: 'boolean', desc: '標示為驗證成功，輸入框套用 is-valid，並讓 feedback 以成功樣式顯示。' },
      { name: 'value', type: 'string | number', desc: '初始值（不使用 v-model 時）；prop 改變時會同步更新各輸入框，modelValue 有值時以 modelValue 為準。' }
    ],
    models: [
      { name: 'v-model', prop: 'modelValue', event: 'update:modelValue', desc: '雙向綁定目前輸入的完整字串（各輸入框內容依序串接，可能不滿位數）。' }
    ],
    events: [
      { name: 'change', args: '(value: string)', desc: '任一輸入框內容改變（輸入、刪除、貼上）時觸發，回傳目前完整字串；與 update:modelValue 同時觸發。' },
      { name: 'complete', args: '(value: string)', desc: '字串長度達到輸入框總數（全部填滿）時觸發，在 change 之後觸發。' }
    ]
  }
]

</script>
