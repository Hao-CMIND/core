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
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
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

</script>
