<template>
  <h2 id="example">Example</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <div>
      <CStepper
        ref="stepperRef1"
        :steps="steps1"
        @finish="finish1 = true"
        @reset="finish1 = false"
        @step-change="(step) => (currentStep1 = step)"
      >
        <template #step-1="{ formRef }">
          <form :ref="formRef" class="row g-3">
            <CCol :md="4">
              <CFormInput type="text" value="Łukasz" label="First name" />
            </CCol>
            <CCol :md="4">
              <CFormInput type="text" value="Holeczek" label="Last name" />
            </CCol>
            <CCol :md="4">
              <CFormLabel :for="`validationCustomUsername-${uid1}-01`">Username</CFormLabel>
              <CInputGroup>
                <CInputGroupText :id="`inputGroupPrependFeedback-${uid1}`">@</CInputGroupText>
                <CFormInput
                  :id="`validationCustomUsername-${uid1}-01`"
                  type="text"
                  :aria-describedby="`inputGroupPrependFeedback-${uid1}`"
                />
              </CInputGroup>
            </CCol>
          </form>
        </template>

        <template #step-2="{ formRef }">
          <form :ref="formRef" class="row g-3">
            <CCol :md="6">
              <CFormInput type="text" label="City" />
            </CCol>
            <CCol :md="3">
              <CFormSelect label="State">
                <option disabled>Choose...</option>
                <option>...</option>
              </CFormSelect>
            </CCol>
            <CCol :md="3">
              <CFormInput type="text" label="Zip" />
            </CCol>
          </form>
        </template>

        <template #step-3="{ formRef }">
          <form :ref="formRef" class="row g-3">
            <CCol :md="6">
              <CFormInput type="email" label="Email" />
            </CCol>
            <CCol :md="6">
              <CPasswordInput label="Password" />
            </CCol>
            <CCol :xs="12">
              <CFormCheck type="checkbox" label="Agree to terms and conditions" />
            </CCol>
          </form>
        </template>
      </CStepper>
      <div v-if="finish1">All steps are complete—you're finished.</div>

      <div class="d-flex gap-2 mt-4">
        <CButton v-if="!finish1 && currentStep1 > 1" color="secondary" @click="stepperRef1?.prev()">
          Previous
        </CButton>
        <CButton
          v-if="!finish1 && currentStep1 < steps1.length"
          color="primary"
          @click="stepperRef1?.next()"
        >
          Next
        </CButton>
        <CButton
          v-if="!finish1 && currentStep1 === steps1.length"
          color="primary"
          @click="stepperRef1?.finish()"
        >
          Finish
        </CButton>
        <CButton v-if="finish1" color="danger" @click="stepperRef1?.reset()"> Reset </CButton>
      </div>
    </div>
  </TestDocCard>
  <h2 id="vertical-indicator-layout">Vertical indicator layout</h2>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CStepper :steps="['Step 1', 'Step 2', 'Step 3']" step-button-layout="vertical" />
  </TestDocCard>
  <h2 id="vertical-layout">Vertical layout</h2>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <div>
      <CStepper
        ref="stepperRef3"
        :steps="steps3"
        layout="vertical"
        @finish="finish3 = true"
        @reset="finish3 = false"
        @step-change="(step) => (currentStep3 = step)"
      >
        <template #step-1="{ formRef }">
          <form :ref="formRef" class="row g-3 py-3" novalidate>
            <CCol :md="4">
              <CFormInput type="text" value="Łukasz" label="First name" />
            </CCol>
            <CCol :md="4">
              <CFormInput type="text" value="Holeczek" label="Last name" />
            </CCol>
            <CCol :md="4">
              <CFormLabel :for="`validationCustomUsername-${uid3}-01`">Username</CFormLabel>
              <CInputGroup>
                <CInputGroupText :id="`inputGroupPrependFeedback-${uid3}`">@</CInputGroupText>
                <CFormInput
                  :id="`validationCustomUsername-${uid3}-01`"
                  type="text"
                  :aria-describedby="`inputGroupPrependFeedback-${uid3}`"
                />
              </CInputGroup>
            </CCol>
          </form>
        </template>

        <template #step-2="{ formRef }">
          <form :ref="formRef" class="row g-3 py-3" novalidate>
            <CCol :md="6">
              <CFormInput type="text" label="City" />
            </CCol>
            <CCol :md="3">
              <CFormSelect label="State">
                <option disabled>Choose...</option>
                <option>...</option>
              </CFormSelect>
            </CCol>
            <CCol :md="3">
              <CFormInput type="text" label="Zip" />
            </CCol>
          </form>
        </template>

        <template #step-3="{ formRef }">
          <form :ref="formRef" class="row g-3 pt-3" novalidate>
            <CCol :md="6">
              <CFormInput type="email" label="Email" />
            </CCol>
            <CCol :md="6">
              <CPasswordInput label="Password" />
            </CCol>
            <CCol :xs="12">
              <CFormCheck type="checkbox" label="Agree to terms and conditions" />
            </CCol>
          </form>
        </template>
      </CStepper>
      <div v-if="finish3">All steps are complete—you're finished.</div>

      <div class="d-flex gap-2 mt-4">
        <CButton v-if="!finish3 && currentStep3 > 1" color="secondary" @click="stepperRef3?.prev()">
          Previous
        </CButton>
        <CButton
          v-if="!finish3 && currentStep3 < steps3.length"
          color="primary"
          @click="stepperRef3?.next()"
        >
          Next
        </CButton>
        <CButton
          v-if="!finish3 && currentStep3 === steps3.length"
          color="primary"
          @click="stepperRef3?.finish()"
        >
          Finish
        </CButton>
        <CButton v-if="finish3" color="danger" @click="stepperRef3?.reset()"> Reset </CButton>
      </div>
    </div>
  </TestDocCard>
  <h2 id="linear-stepper-form-wizard">Linear stepper (Form Wizard)</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CStepper :steps="['Step 1', 'Step 2', 'Step 3']" />
  </TestDocCard>
  <h2 id="non-linear-stepper">Non-linear stepper</h2>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CStepper :linear="false" :steps="['Step 1', 'Step 2', 'Step 3']" />
  </TestDocCard>
  <h2 id="form-validation">Form validation</h2>
  <h3 id="native-browser-validation">Native browser validation</h3>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <div>
      <CStepper
        ref="stepperRef6"
        :steps="steps6"
        @finish="finish6 = true"
        @reset="finish6 = false"
        @step-change="(step) => (currentStep6 = step)"
      >
        <template #step-1="{ formRef }">
          <form :ref="formRef" class="row g-3">
            <CCol :md="4">
              <CFormInput type="text" value="Łukasz" label="First name" required />
            </CCol>
            <CCol :md="4">
              <CFormInput type="text" value="Holeczek" label="Last name" required />
            </CCol>
            <CCol :md="4">
              <CFormLabel :for="`validationCustomUsername-${uid6}-01`">Username</CFormLabel>
              <CInputGroup>
                <CInputGroupText :id="`inputGroupPrependFeedback-${uid6}`">@</CInputGroupText>
                <CFormInput
                  :id="`validationCustomUsername-${uid6}-01`"
                  type="text"
                  :aria-describedby="`inputGroupPrependFeedback-${uid6}`"
                  required
                />
              </CInputGroup>
            </CCol>
          </form>
        </template>

        <template #step-2="{ formRef }">
          <form :ref="formRef" class="row g-3">
            <CCol :md="6">
              <CFormInput type="text" label="City" />
            </CCol>
            <CCol :md="3">
              <CFormSelect label="State">
                <option disabled>Choose...</option>
                <option>...</option>
              </CFormSelect>
            </CCol>
            <CCol :md="3">
              <CFormInput type="text" label="Zip" />
            </CCol>
          </form>
        </template>

        <template #step-3="{ formRef }">
          <form :ref="formRef" class="row g-3">
            <CCol :md="6">
              <CFormInput type="email" label="Email" required />
            </CCol>
            <CCol :md="6">
              <CPasswordInput label="Password" required />
            </CCol>
            <CCol :xs="12">
              <CFormCheck type="checkbox" label="Agree to terms and conditions" required />
            </CCol>
          </form>
        </template>
      </CStepper>
      <div v-if="finish6">All steps are complete—you're finished.</div>

      <div class="d-flex gap-2 mt-4">
        <CButton v-if="!finish6 && currentStep6 > 1" color="secondary" @click="stepperRef6?.prev()">
          Previous
        </CButton>
        <CButton
          v-if="!finish6 && currentStep6 < steps6.length"
          color="primary"
          @click="stepperRef6?.next()"
        >
          Next
        </CButton>
        <CButton
          v-if="!finish6 && currentStep6 === steps6.length"
          color="primary"
          @click="stepperRef6?.finish()"
        >
          Finish
        </CButton>
        <CButton v-if="finish6" color="danger" @click="stepperRef6?.reset()"> Reset </CButton>
      </div>
    </div>
  </TestDocCard>
  <h3 id="custom-validation">Custom validation</h3>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <div>
      <CStepper
        ref="stepperRef7"
        :steps="steps7"
        @finish="finish7 = true"
        @reset="finish7 = false"
        @step-change="(step) => (currentStep7 = step)"
        @step-validation-complete="({ stepNumber }) => (validationState = stepNumber)"
      >
        <template #step-1="{ formRef }">
          <form
            :ref="formRef"
            class="row g-3"
            :class="{ 'was-validated': validationState === 1 }"
            novalidate
          >
            <CCol :md="4">
              <CFormInput type="text" value="Łukasz" label="First name" required />
            </CCol>
            <CCol :md="4">
              <CFormInput type="text" value="Holeczek" label="Last name" required />
            </CCol>
            <CCol :md="4">
              <CFormLabel :for="`validationCustomUsername-${uid7}-01`">Username</CFormLabel>
              <CInputGroup>
                <CInputGroupText :id="`inputGroupPrependFeedback-${uid7}`">@</CInputGroupText>
                <CFormInput
                  :id="`validationCustomUsername-${uid7}-01`"
                  type="text"
                  :aria-describedby="`inputGroupPrependFeedback-${uid7}`"
                  required
                />
              </CInputGroup>
            </CCol>
          </form>
        </template>

        <template #step-2="{ formRef }">
          <form
            :ref="formRef"
            class="row g-3"
            :class="{ 'was-validated': validationState === 2 }"
            novalidate
          >
            <CCol :md="6">
              <CFormInput type="text" label="City" />
            </CCol>
            <CCol :md="3">
              <CFormSelect label="State">
                <option disabled>Choose...</option>
                <option>...</option>
              </CFormSelect>
            </CCol>
            <CCol :md="3">
              <CFormInput type="text" label="Zip" />
            </CCol>
          </form>
        </template>

        <template #step-3="{ formRef }">
          <form
            :ref="formRef"
            class="row g-3"
            :class="{ 'was-validated': validationState === 3 }"
            novalidate
          >
            <CCol :md="6">
              <CFormInput type="email" label="Email" required />
            </CCol>
            <CCol :md="6">
              <CPasswordInput label="Password" required />
            </CCol>
            <CCol :xs="12">
              <CFormCheck type="checkbox" label="Agree to terms and conditions" required />
            </CCol>
          </form>
        </template>
      </CStepper>
      <div v-if="finish7">All steps are complete—you're finished.</div>

      <div class="d-flex gap-2 mt-4">
        <CButton v-if="!finish7 && currentStep7 > 1" color="secondary" @click="stepperRef7?.prev()">
          Previous
        </CButton>
        <CButton
          v-if="!finish7 && currentStep7 < steps7.length"
          color="primary"
          @click="stepperRef7?.next()"
        >
          Next
        </CButton>
        <CButton
          v-if="!finish7 && currentStep7 === steps7.length"
          color="primary"
          @click="stepperRef7?.finish()"
        >
          Finish
        </CButton>
        <CButton v-if="finish7" color="danger" @click="stepperRef7?.reset()"> Reset </CButton>
      </div>
    </div>
  </TestDocCard>
  <h3 id="disable-validation">Disable validation</h3>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <div>
      <CStepper
        ref="stepperRef8"
        :steps="steps8"
        :validation="false"
        @finish="finish8 = true"
        @reset="finish8 = false"
        @step-change="(step) => (currentStep8 = step)"
      >
        <template #step-1="{ formRef }">
          <form :ref="formRef" class="row g-3">
            <CCol :md="4">
              <CFormInput type="text" value="Łukasz" label="First name" required />
            </CCol>
            <CCol :md="4">
              <CFormInput type="text" value="Holeczek" label="Last name" required />
            </CCol>
            <CCol :md="4">
              <CFormLabel :for="`validationCustomUsername-${uid8}-01`">Username</CFormLabel>
              <CInputGroup>
                <CInputGroupText :id="`inputGroupPrependFeedback-${uid8}`">@</CInputGroupText>
                <CFormInput
                  :id="`validationCustomUsername-${uid8}-01`"
                  type="text"
                  :aria-describedby="`inputGroupPrependFeedback-${uid8}`"
                  required
                />
              </CInputGroup>
            </CCol>
          </form>
        </template>

        <template #step-2="{ formRef }">
          <form :ref="formRef" class="row g-3">
            <CCol :md="6">
              <CFormInput type="text" label="City" />
            </CCol>
            <CCol :md="3">
              <CFormSelect label="State">
                <option disabled>Choose...</option>
                <option>...</option>
              </CFormSelect>
            </CCol>
            <CCol :md="3">
              <CFormInput type="text" label="Zip" />
            </CCol>
          </form>
        </template>

        <template #step-3="{ formRef }">
          <form :ref="formRef" class="row g-3">
            <CCol :md="6">
              <CFormInput type="email" label="Email" required />
            </CCol>
            <CCol :md="6">
              <CPasswordInput label="Password" required />
            </CCol>
            <CCol :xs="12">
              <CFormCheck type="checkbox" label="Agree to terms and conditions" required />
            </CCol>
          </form>
        </template>
      </CStepper>
      <div v-if="finish8">All steps are complete—you're finished.</div>

      <div class="d-flex gap-2 mt-4">
        <CButton v-if="!finish8 && currentStep8 > 1" color="secondary" @click="stepperRef8?.prev()">
          Previous
        </CButton>
        <CButton
          v-if="!finish8 && currentStep8 < steps8.length"
          color="primary"
          @click="stepperRef8?.next()"
        >
          Next
        </CButton>
        <CButton
          v-if="!finish8 && currentStep8 === steps8.length"
          color="primary"
          @click="stepperRef8?.finish()"
        >
          Finish
        </CButton>
        <CButton v-if="finish8" color="danger" @click="stepperRef8?.reset()"> Reset </CButton>
      </div>
    </div>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref, useId } from 'vue'
import CButton from '@/coreui/components/CButton.vue'
import CCol from '@/coreui/components/CCol.vue'
import CFormCheck from '@/coreui/components/CFormCheck.vue'
import CFormInput from '@/coreui/components/CFormInput.vue'
import CFormLabel from '@/coreui/components/CFormLabel.vue'
import CFormSelect from '@/coreui/components/CFormSelect.vue'
import CInputGroup from '@/coreui/components/CInputGroup.vue'
import CInputGroupText from '@/coreui/components/CInputGroupText.vue'
import CPasswordInput from '@/coreui/components/CPasswordInput.vue'
import CStepper from '@/coreui/components/CStepper.vue'

// example 1 (renamed: stepperRef->stepperRef1, currentStep->currentStep1, finish->finish1, uid->uid1, steps->steps1)
const stepperRef1 = ref()
const currentStep1 = ref(1)
const finish1 = ref(false)
const uid1 = useId()

const steps1 = ['Step 1', 'Step 2', 'Step 3']

// example 3 (renamed: stepperRef->stepperRef3, currentStep->currentStep3, finish->finish3, uid->uid3, steps->steps3)
const stepperRef3 = ref()
const currentStep3 = ref(1)
const finish3 = ref(false)
const uid3 = useId()

const steps3 = ['Step 1', 'Step 2', 'Step 3']

// example 6 (renamed: stepperRef->stepperRef6, currentStep->currentStep6, finish->finish6, uid->uid6, steps->steps6)
const stepperRef6 = ref()
const currentStep6 = ref(1)
const finish6 = ref(false)
const uid6 = useId()

const steps6 = ['Step 1', 'Step 2', 'Step 3']

// example 7 (renamed: stepperRef->stepperRef7, currentStep->currentStep7, finish->finish7, uid->uid7, steps->steps7)
const stepperRef7 = ref()
const currentStep7 = ref(1)
const validationState = ref(0)
const finish7 = ref(false)
const uid7 = useId()

const steps7 = ['Step 1', 'Step 2', 'Step 3']

// example 8 (renamed: stepperRef->stepperRef8, currentStep->currentStep8, finish->finish8, uid->uid8, steps->steps8)
const stepperRef8 = ref()
const currentStep8 = ref(1)
const finish8 = ref(false)
const uid8 = useId()

const steps8 = ['Step 1', 'Step 2', 'Step 3']

// ---- example code: generated verbatim from doc/stepper.md; do not edit by hand ----
const example1Code = `<script setup>
import { ref, useId } from 'vue'
import {
  CButton,
  CCol,
  CFormCheck,
  CFormInput,
  CFormLabel,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
  CPasswordInput,
  CStepper,
} from '@coreui/vue-pro'

const stepperRef = ref()
const currentStep = ref(1)
const finish = ref(false)
const uid = useId()

const steps = ['Step 1', 'Step 2', 'Step 3']
<\/script>

<template>
  <div>
    <CStepper
      ref="stepperRef"
      :steps="steps"
      @finish="finish = true"
      @reset="finish = false"
      @step-change="(step) => (currentStep = step)"
    >
      <template #step-1="{ formRef }">
        <form :ref="formRef" class="row g-3">
          <CCol :md="4">
            <CFormInput type="text" value="Łukasz" label="First name" />
          </CCol>
          <CCol :md="4">
            <CFormInput type="text" value="Holeczek" label="Last name" />
          </CCol>
          <CCol :md="4">
            <CFormLabel :for="\`validationCustomUsername-\${uid}-01\`">Username</CFormLabel>
            <CInputGroup>
              <CInputGroupText :id="\`inputGroupPrependFeedback-\${uid}\`">@</CInputGroupText>
              <CFormInput
                :id="\`validationCustomUsername-\${uid}-01\`"
                type="text"
                :aria-describedby="\`inputGroupPrependFeedback-\${uid}\`"
              />
            </CInputGroup>
          </CCol>
        </form>
      </template>

      <template #step-2="{ formRef }">
        <form :ref="formRef" class="row g-3">
          <CCol :md="6">
            <CFormInput type="text" label="City" />
          </CCol>
          <CCol :md="3">
            <CFormSelect label="State">
              <option disabled>Choose...</option>
              <option>...</option>
            </CFormSelect>
          </CCol>
          <CCol :md="3">
            <CFormInput type="text" label="Zip" />
          </CCol>
        </form>
      </template>

      <template #step-3="{ formRef }">
        <form :ref="formRef" class="row g-3">
          <CCol :md="6">
            <CFormInput type="email" label="Email" />
          </CCol>
          <CCol :md="6">
            <CPasswordInput label="Password" />
          </CCol>
          <CCol :xs="12">
            <CFormCheck type="checkbox" label="Agree to terms and conditions" />
          </CCol>
        </form>
      </template>
    </CStepper>
    <div v-if="finish">All steps are complete—you're finished.</div>

    <div class="d-flex gap-2 mt-4">
      <CButton v-if="!finish && currentStep > 1" color="secondary" @click="stepperRef?.prev()">
        Previous
      </CButton>
      <CButton
        v-if="!finish && currentStep < steps.length"
        color="primary"
        @click="stepperRef?.next()"
      >
        Next
      </CButton>
      <CButton
        v-if="!finish && currentStep === steps.length"
        color="primary"
        @click="stepperRef?.finish()"
      >
        Finish
      </CButton>
      <CButton v-if="finish" color="danger" @click="stepperRef?.reset()"> Reset </CButton>
    </div>
  </div>
</template>`

const example1PugCode = `<script setup>
import { ref, useId } from 'vue'
import {
  CButton,
  CCol,
  CFormCheck,
  CFormInput,
  CFormLabel,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
  CPasswordInput,
  CStepper,
} from '@coreui/vue-pro'

const stepperRef = ref()
const currentStep = ref(1)
const finish = ref(false)
const uid = useId()

const steps = ['Step 1', 'Step 2', 'Step 3']
<\/script>

<template lang="pug">
  div
    CStepper(
      ref="stepperRef"
      :steps="steps"
      @finish="finish = true"
      @reset="finish = false"
      @step-change="(step) => (currentStep = step)"
    )
      template(#step-1="{ formRef }")
        form.row.g-3(:ref="formRef")
          CCol(:md="4")
            CFormInput(type="text" value="Łukasz" label="First name")
          CCol(:md="4")
            CFormInput(type="text" value="Holeczek" label="Last name")
          CCol(:md="4")
            CFormLabel(:for="\`validationCustomUsername-\${uid}-01\`") Username
            CInputGroup
              CInputGroupText(:id="\`inputGroupPrependFeedback-\${uid}\`")
                | @
              CFormInput(
                :id="\`validationCustomUsername-\${uid}-01\`"
                type="text"
                :aria-describedby="\`inputGroupPrependFeedback-\${uid}\`"
              )
      template(#step-2="{ formRef }")
        form.row.g-3(:ref="formRef")
          CCol(:md="6")
            CFormInput(type="text" label="City")
          CCol(:md="3")
            CFormSelect(label="State")
              option(disabled) Choose...
              option
                | ...
          CCol(:md="3")
            CFormInput(type="text" label="Zip")
      template(#step-3="{ formRef }")
        form.row.g-3(:ref="formRef")
          CCol(:md="6")
            CFormInput(type="email" label="Email")
          CCol(:md="6")
            CPasswordInput(label="Password")
          CCol(:xs="12")
            CFormCheck(type="checkbox" label="Agree to terms and conditions")
    div(v-if="finish") All steps are complete—you're finished.
    div.d-flex.gap-2.mt-4
      CButton(v-if="!finish && currentStep > 1" color="secondary" @click="stepperRef?.prev()") Previous
      CButton(
        v-if="!finish && currentStep < steps.length"
        color="primary"
        @click="stepperRef?.next()"
      )
        | Next
      CButton(
        v-if="!finish && currentStep === steps.length"
        color="primary"
        @click="stepperRef?.finish()"
      )
        | Finish
      CButton(v-if="finish" color="danger" @click="stepperRef?.reset()") Reset
</template>`

const example2Code = `<template>
  <CStepper :steps="['Step 1', 'Step 2', 'Step 3']" step-button-layout="vertical" />
</template>

<script setup>
import { CStepper } from '@coreui/vue-pro'
<\/script>`

const example2PugCode = `<template lang="pug">
  CStepper(:steps="['Step 1', 'Step 2', 'Step 3']" step-button-layout="vertical")
</template>

<script setup>
import { CStepper } from '@coreui/vue-pro'
<\/script>`

const example3Code = `<script setup>
import { ref, useId } from 'vue'
import {
  CButton,
  CCol,
  CFormCheck,
  CFormInput,
  CFormLabel,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
  CPasswordInput,
  CStepper,
} from '@coreui/vue-pro'

const stepperRef = ref()
const currentStep = ref(1)
const finish = ref(false)
const uid = useId()

const steps = ['Step 1', 'Step 2', 'Step 3']
<\/script>

<template>
  <div>
    <CStepper
      ref="stepperRef"
      :steps="steps"
      layout="vertical"
      @finish="finish = true"
      @reset="finish = false"
      @step-change="(step) => (currentStep = step)"
    >
      <template #step-1="{ formRef }">
        <form :ref="formRef" class="row g-3 py-3" novalidate>
          <CCol :md="4">
            <CFormInput type="text" value="Łukasz" label="First name" />
          </CCol>
          <CCol :md="4">
            <CFormInput type="text" value="Holeczek" label="Last name" />
          </CCol>
          <CCol :md="4">
            <CFormLabel :for="\`validationCustomUsername-\${uid}-01\`">Username</CFormLabel>
            <CInputGroup>
              <CInputGroupText :id="\`inputGroupPrependFeedback-\${uid}\`">@</CInputGroupText>
              <CFormInput
                :id="\`validationCustomUsername-\${uid}-01\`"
                type="text"
                :aria-describedby="\`inputGroupPrependFeedback-\${uid}\`"
              />
            </CInputGroup>
          </CCol>
        </form>
      </template>

      <template #step-2="{ formRef }">
        <form :ref="formRef" class="row g-3 py-3" novalidate>
          <CCol :md="6">
            <CFormInput type="text" label="City" />
          </CCol>
          <CCol :md="3">
            <CFormSelect label="State">
              <option disabled>Choose...</option>
              <option>...</option>
            </CFormSelect>
          </CCol>
          <CCol :md="3">
            <CFormInput type="text" label="Zip" />
          </CCol>
        </form>
      </template>

      <template #step-3="{ formRef }">
        <form :ref="formRef" class="row g-3 pt-3" novalidate>
          <CCol :md="6">
            <CFormInput type="email" label="Email" />
          </CCol>
          <CCol :md="6">
            <CPasswordInput label="Password" />
          </CCol>
          <CCol :xs="12">
            <CFormCheck type="checkbox" label="Agree to terms and conditions" />
          </CCol>
        </form>
      </template>
    </CStepper>
    <div v-if="finish">All steps are complete—you're finished.</div>

    <div class="d-flex gap-2 mt-4">
      <CButton v-if="!finish && currentStep > 1" color="secondary" @click="stepperRef?.prev()">
        Previous
      </CButton>
      <CButton
        v-if="!finish && currentStep < steps.length"
        color="primary"
        @click="stepperRef?.next()"
      >
        Next
      </CButton>
      <CButton
        v-if="!finish && currentStep === steps.length"
        color="primary"
        @click="stepperRef?.finish()"
      >
        Finish
      </CButton>
      <CButton v-if="finish" color="danger" @click="stepperRef?.reset()"> Reset </CButton>
    </div>
  </div>
</template>`

const example3PugCode = `<script setup>
import { ref, useId } from 'vue'
import {
  CButton,
  CCol,
  CFormCheck,
  CFormInput,
  CFormLabel,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
  CPasswordInput,
  CStepper,
} from '@coreui/vue-pro'

const stepperRef = ref()
const currentStep = ref(1)
const finish = ref(false)
const uid = useId()

const steps = ['Step 1', 'Step 2', 'Step 3']
<\/script>

<template lang="pug">
  div
    CStepper(
      ref="stepperRef"
      :steps="steps"
      layout="vertical"
      @finish="finish = true"
      @reset="finish = false"
      @step-change="(step) => (currentStep = step)"
    )
      template(#step-1="{ formRef }")
        form.row.g-3.py-3(:ref="formRef" novalidate)
          CCol(:md="4")
            CFormInput(type="text" value="Łukasz" label="First name")
          CCol(:md="4")
            CFormInput(type="text" value="Holeczek" label="Last name")
          CCol(:md="4")
            CFormLabel(:for="\`validationCustomUsername-\${uid}-01\`") Username
            CInputGroup
              CInputGroupText(:id="\`inputGroupPrependFeedback-\${uid}\`")
                | @
              CFormInput(
                :id="\`validationCustomUsername-\${uid}-01\`"
                type="text"
                :aria-describedby="\`inputGroupPrependFeedback-\${uid}\`"
              )
      template(#step-2="{ formRef }")
        form.row.g-3.py-3(:ref="formRef" novalidate)
          CCol(:md="6")
            CFormInput(type="text" label="City")
          CCol(:md="3")
            CFormSelect(label="State")
              option(disabled) Choose...
              option
                | ...
          CCol(:md="3")
            CFormInput(type="text" label="Zip")
      template(#step-3="{ formRef }")
        form.row.g-3.pt-3(:ref="formRef" novalidate)
          CCol(:md="6")
            CFormInput(type="email" label="Email")
          CCol(:md="6")
            CPasswordInput(label="Password")
          CCol(:xs="12")
            CFormCheck(type="checkbox" label="Agree to terms and conditions")
    div(v-if="finish") All steps are complete—you're finished.
    div.d-flex.gap-2.mt-4
      CButton(v-if="!finish && currentStep > 1" color="secondary" @click="stepperRef?.prev()") Previous
      CButton(
        v-if="!finish && currentStep < steps.length"
        color="primary"
        @click="stepperRef?.next()"
      )
        | Next
      CButton(
        v-if="!finish && currentStep === steps.length"
        color="primary"
        @click="stepperRef?.finish()"
      )
        | Finish
      CButton(v-if="finish" color="danger" @click="stepperRef?.reset()") Reset
</template>`

const example4Code = `<template>
  <CStepper :steps="['Step 1', 'Step 2', 'Step 3']" />
</template>

<script setup>
import { CStepper } from '@coreui/vue-pro'
<\/script>`

const example4PugCode = `<template lang="pug">
  CStepper(:steps="['Step 1', 'Step 2', 'Step 3']")
</template>

<script setup>
import { CStepper } from '@coreui/vue-pro'
<\/script>`

const example5Code = `<template>
  <CStepper :linear="false" :steps="['Step 1', 'Step 2', 'Step 3']" />
</template>

<script setup>
import { CStepper } from '@coreui/vue-pro'
<\/script>`

const example5PugCode = `<template lang="pug">
  CStepper(:linear="false" :steps="['Step 1', 'Step 2', 'Step 3']")
</template>

<script setup>
import { CStepper } from '@coreui/vue-pro'
<\/script>`

const example6Code = `<script setup>
import { ref, useId } from 'vue'
import {
  CButton,
  CCol,
  CFormCheck,
  CFormInput,
  CFormLabel,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
  CPasswordInput,
  CStepper,
} from '@coreui/vue-pro'

const stepperRef = ref()
const currentStep = ref(1)
const finish = ref(false)
const uid = useId()

const steps = ['Step 1', 'Step 2', 'Step 3']
<\/script>

<template>
  <div>
    <CStepper
      ref="stepperRef"
      :steps="steps"
      @finish="finish = true"
      @reset="finish = false"
      @step-change="(step) => (currentStep = step)"
    >
      <template #step-1="{ formRef }">
        <form :ref="formRef" class="row g-3">
          <CCol :md="4">
            <CFormInput type="text" value="Łukasz" label="First name" required />
          </CCol>
          <CCol :md="4">
            <CFormInput type="text" value="Holeczek" label="Last name" required />
          </CCol>
          <CCol :md="4">
            <CFormLabel :for="\`validationCustomUsername-\${uid}-01\`">Username</CFormLabel>
            <CInputGroup>
              <CInputGroupText :id="\`inputGroupPrependFeedback-\${uid}\`">@</CInputGroupText>
              <CFormInput
                :id="\`validationCustomUsername-\${uid}-01\`"
                type="text"
                :aria-describedby="\`inputGroupPrependFeedback-\${uid}\`"
                required
              />
            </CInputGroup>
          </CCol>
        </form>
      </template>

      <template #step-2="{ formRef }">
        <form :ref="formRef" class="row g-3">
          <CCol :md="6">
            <CFormInput type="text" label="City" />
          </CCol>
          <CCol :md="3">
            <CFormSelect label="State">
              <option disabled>Choose...</option>
              <option>...</option>
            </CFormSelect>
          </CCol>
          <CCol :md="3">
            <CFormInput type="text" label="Zip" />
          </CCol>
        </form>
      </template>

      <template #step-3="{ formRef }">
        <form :ref="formRef" class="row g-3">
          <CCol :md="6">
            <CFormInput type="email" label="Email" required />
          </CCol>
          <CCol :md="6">
            <CPasswordInput label="Password" required />
          </CCol>
          <CCol :xs="12">
            <CFormCheck type="checkbox" label="Agree to terms and conditions" required />
          </CCol>
        </form>
      </template>
    </CStepper>
    <div v-if="finish">All steps are complete—you're finished.</div>

    <div class="d-flex gap-2 mt-4">
      <CButton v-if="!finish && currentStep > 1" color="secondary" @click="stepperRef?.prev()">
        Previous
      </CButton>
      <CButton
        v-if="!finish && currentStep < steps.length"
        color="primary"
        @click="stepperRef?.next()"
      >
        Next
      </CButton>
      <CButton
        v-if="!finish && currentStep === steps.length"
        color="primary"
        @click="stepperRef?.finish()"
      >
        Finish
      </CButton>
      <CButton v-if="finish" color="danger" @click="stepperRef?.reset()"> Reset </CButton>
    </div>
  </div>
</template>`

const example6PugCode = `<script setup>
import { ref, useId } from 'vue'
import {
  CButton,
  CCol,
  CFormCheck,
  CFormInput,
  CFormLabel,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
  CPasswordInput,
  CStepper,
} from '@coreui/vue-pro'

const stepperRef = ref()
const currentStep = ref(1)
const finish = ref(false)
const uid = useId()

const steps = ['Step 1', 'Step 2', 'Step 3']
<\/script>

<template lang="pug">
  div
    CStepper(
      ref="stepperRef"
      :steps="steps"
      @finish="finish = true"
      @reset="finish = false"
      @step-change="(step) => (currentStep = step)"
    )
      template(#step-1="{ formRef }")
        form.row.g-3(:ref="formRef")
          CCol(:md="4")
            CFormInput(type="text" value="Łukasz" label="First name" required)
          CCol(:md="4")
            CFormInput(type="text" value="Holeczek" label="Last name" required)
          CCol(:md="4")
            CFormLabel(:for="\`validationCustomUsername-\${uid}-01\`") Username
            CInputGroup
              CInputGroupText(:id="\`inputGroupPrependFeedback-\${uid}\`")
                | @
              CFormInput(
                :id="\`validationCustomUsername-\${uid}-01\`"
                type="text"
                :aria-describedby="\`inputGroupPrependFeedback-\${uid}\`"
                required
              )
      template(#step-2="{ formRef }")
        form.row.g-3(:ref="formRef")
          CCol(:md="6")
            CFormInput(type="text" label="City")
          CCol(:md="3")
            CFormSelect(label="State")
              option(disabled) Choose...
              option
                | ...
          CCol(:md="3")
            CFormInput(type="text" label="Zip")
      template(#step-3="{ formRef }")
        form.row.g-3(:ref="formRef")
          CCol(:md="6")
            CFormInput(type="email" label="Email" required)
          CCol(:md="6")
            CPasswordInput(label="Password" required)
          CCol(:xs="12")
            CFormCheck(type="checkbox" label="Agree to terms and conditions" required)
    div(v-if="finish") All steps are complete—you're finished.
    div.d-flex.gap-2.mt-4
      CButton(v-if="!finish && currentStep > 1" color="secondary" @click="stepperRef?.prev()") Previous
      CButton(
        v-if="!finish && currentStep < steps.length"
        color="primary"
        @click="stepperRef?.next()"
      )
        | Next
      CButton(
        v-if="!finish && currentStep === steps.length"
        color="primary"
        @click="stepperRef?.finish()"
      )
        | Finish
      CButton(v-if="finish" color="danger" @click="stepperRef?.reset()") Reset
</template>`

const example7Code = `<script setup>
import { ref, useId } from 'vue'
import {
  CButton,
  CCol,
  CFormCheck,
  CFormInput,
  CFormLabel,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
  CPasswordInput,
  CStepper,
} from '@coreui/vue-pro'

const stepperRef = ref()
const currentStep = ref(1)
const validationState = ref(0)
const finish = ref(false)
const uid = useId()

const steps = ['Step 1', 'Step 2', 'Step 3']
<\/script>

<template>
  <div>
    <CStepper
      ref="stepperRef"
      :steps="steps"
      @finish="finish = true"
      @reset="finish = false"
      @step-change="(step) => (currentStep = step)"
      @step-validation-complete="({ stepNumber }) => (validationState = stepNumber)"
    >
      <template #step-1="{ formRef }">
        <form
          :ref="formRef"
          class="row g-3"
          :class="{ 'was-validated': validationState === 1 }"
          novalidate
        >
          <CCol :md="4">
            <CFormInput type="text" value="Łukasz" label="First name" required />
          </CCol>
          <CCol :md="4">
            <CFormInput type="text" value="Holeczek" label="Last name" required />
          </CCol>
          <CCol :md="4">
            <CFormLabel :for="\`validationCustomUsername-\${uid}-01\`">Username</CFormLabel>
            <CInputGroup>
              <CInputGroupText :id="\`inputGroupPrependFeedback-\${uid}\`">@</CInputGroupText>
              <CFormInput
                :id="\`validationCustomUsername-\${uid}-01\`"
                type="text"
                :aria-describedby="\`inputGroupPrependFeedback-\${uid}\`"
                required
              />
            </CInputGroup>
          </CCol>
        </form>
      </template>

      <template #step-2="{ formRef }">
        <form
          :ref="formRef"
          class="row g-3"
          :class="{ 'was-validated': validationState === 2 }"
          novalidate
        >
          <CCol :md="6">
            <CFormInput type="text" label="City" />
          </CCol>
          <CCol :md="3">
            <CFormSelect label="State">
              <option disabled>Choose...</option>
              <option>...</option>
            </CFormSelect>
          </CCol>
          <CCol :md="3">
            <CFormInput type="text" label="Zip" />
          </CCol>
        </form>
      </template>

      <template #step-3="{ formRef }">
        <form
          :ref="formRef"
          class="row g-3"
          :class="{ 'was-validated': validationState === 3 }"
          novalidate
        >
          <CCol :md="6">
            <CFormInput type="email" label="Email" required />
          </CCol>
          <CCol :md="6">
            <CPasswordInput label="Password" required />
          </CCol>
          <CCol :xs="12">
            <CFormCheck type="checkbox" label="Agree to terms and conditions" required />
          </CCol>
        </form>
      </template>
    </CStepper>
    <div v-if="finish">All steps are complete—you're finished.</div>

    <div class="d-flex gap-2 mt-4">
      <CButton v-if="!finish && currentStep > 1" color="secondary" @click="stepperRef?.prev()">
        Previous
      </CButton>
      <CButton
        v-if="!finish && currentStep < steps.length"
        color="primary"
        @click="stepperRef?.next()"
      >
        Next
      </CButton>
      <CButton
        v-if="!finish && currentStep === steps.length"
        color="primary"
        @click="stepperRef?.finish()"
      >
        Finish
      </CButton>
      <CButton v-if="finish" color="danger" @click="stepperRef?.reset()"> Reset </CButton>
    </div>
  </div>
</template>`

const example7PugCode = `<script setup>
import { ref, useId } from 'vue'
import {
  CButton,
  CCol,
  CFormCheck,
  CFormInput,
  CFormLabel,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
  CPasswordInput,
  CStepper,
} from '@coreui/vue-pro'

const stepperRef = ref()
const currentStep = ref(1)
const validationState = ref(0)
const finish = ref(false)
const uid = useId()

const steps = ['Step 1', 'Step 2', 'Step 3']
<\/script>

<template lang="pug">
  div
    CStepper(
      ref="stepperRef"
      :steps="steps"
      @finish="finish = true"
      @reset="finish = false"
      @step-change="(step) => (currentStep = step)"
      @step-validation-complete="({ stepNumber }) => (validationState = stepNumber)"
    )
      template(#step-1="{ formRef }")
        form.row.g-3(
          :ref="formRef"
          :class="{ 'was-validated': validationState === 1 }"
          novalidate
        )
          CCol(:md="4")
            CFormInput(type="text" value="Łukasz" label="First name" required)
          CCol(:md="4")
            CFormInput(type="text" value="Holeczek" label="Last name" required)
          CCol(:md="4")
            CFormLabel(:for="\`validationCustomUsername-\${uid}-01\`") Username
            CInputGroup
              CInputGroupText(:id="\`inputGroupPrependFeedback-\${uid}\`")
                | @
              CFormInput(
                :id="\`validationCustomUsername-\${uid}-01\`"
                type="text"
                :aria-describedby="\`inputGroupPrependFeedback-\${uid}\`"
                required
              )
      template(#step-2="{ formRef }")
        form.row.g-3(
          :ref="formRef"
          :class="{ 'was-validated': validationState === 2 }"
          novalidate
        )
          CCol(:md="6")
            CFormInput(type="text" label="City")
          CCol(:md="3")
            CFormSelect(label="State")
              option(disabled) Choose...
              option
                | ...
          CCol(:md="3")
            CFormInput(type="text" label="Zip")
      template(#step-3="{ formRef }")
        form.row.g-3(
          :ref="formRef"
          :class="{ 'was-validated': validationState === 3 }"
          novalidate
        )
          CCol(:md="6")
            CFormInput(type="email" label="Email" required)
          CCol(:md="6")
            CPasswordInput(label="Password" required)
          CCol(:xs="12")
            CFormCheck(type="checkbox" label="Agree to terms and conditions" required)
    div(v-if="finish") All steps are complete—you're finished.
    div.d-flex.gap-2.mt-4
      CButton(v-if="!finish && currentStep > 1" color="secondary" @click="stepperRef?.prev()") Previous
      CButton(
        v-if="!finish && currentStep < steps.length"
        color="primary"
        @click="stepperRef?.next()"
      )
        | Next
      CButton(
        v-if="!finish && currentStep === steps.length"
        color="primary"
        @click="stepperRef?.finish()"
      )
        | Finish
      CButton(v-if="finish" color="danger" @click="stepperRef?.reset()") Reset
</template>`

const example8Code = `<script setup>
import { ref, useId } from 'vue'
import {
  CButton,
  CCol,
  CFormCheck,
  CFormInput,
  CFormLabel,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
  CPasswordInput,
  CStepper,
} from '@coreui/vue-pro'

const stepperRef = ref()
const currentStep = ref(1)
const finish = ref(false)
const uid = useId()

const steps = ['Step 1', 'Step 2', 'Step 3']
<\/script>

<template>
  <div>
    <CStepper
      ref="stepperRef"
      :steps="steps"
      :validation="false"
      @finish="finish = true"
      @reset="finish = false"
      @step-change="(step) => (currentStep = step)"
    >
      <template #step-1="{ formRef }">
        <form :ref="formRef" class="row g-3">
          <CCol :md="4">
            <CFormInput type="text" value="Łukasz" label="First name" required />
          </CCol>
          <CCol :md="4">
            <CFormInput type="text" value="Holeczek" label="Last name" required />
          </CCol>
          <CCol :md="4">
            <CFormLabel :for="\`validationCustomUsername-\${uid}-01\`">Username</CFormLabel>
            <CInputGroup>
              <CInputGroupText :id="\`inputGroupPrependFeedback-\${uid}\`">@</CInputGroupText>
              <CFormInput
                :id="\`validationCustomUsername-\${uid}-01\`"
                type="text"
                :aria-describedby="\`inputGroupPrependFeedback-\${uid}\`"
                required
              />
            </CInputGroup>
          </CCol>
        </form>
      </template>

      <template #step-2="{ formRef }">
        <form :ref="formRef" class="row g-3">
          <CCol :md="6">
            <CFormInput type="text" label="City" />
          </CCol>
          <CCol :md="3">
            <CFormSelect label="State">
              <option disabled>Choose...</option>
              <option>...</option>
            </CFormSelect>
          </CCol>
          <CCol :md="3">
            <CFormInput type="text" label="Zip" />
          </CCol>
        </form>
      </template>

      <template #step-3="{ formRef }">
        <form :ref="formRef" class="row g-3">
          <CCol :md="6">
            <CFormInput type="email" label="Email" required />
          </CCol>
          <CCol :md="6">
            <CPasswordInput label="Password" required />
          </CCol>
          <CCol :xs="12">
            <CFormCheck type="checkbox" label="Agree to terms and conditions" required />
          </CCol>
        </form>
      </template>
    </CStepper>
    <div v-if="finish">All steps are complete—you're finished.</div>

    <div class="d-flex gap-2 mt-4">
      <CButton v-if="!finish && currentStep > 1" color="secondary" @click="stepperRef?.prev()">
        Previous
      </CButton>
      <CButton
        v-if="!finish && currentStep < steps.length"
        color="primary"
        @click="stepperRef?.next()"
      >
        Next
      </CButton>
      <CButton
        v-if="!finish && currentStep === steps.length"
        color="primary"
        @click="stepperRef?.finish()"
      >
        Finish
      </CButton>
      <CButton v-if="finish" color="danger" @click="stepperRef?.reset()"> Reset </CButton>
    </div>
  </div>
</template>`

const example8PugCode = `<script setup>
import { ref, useId } from 'vue'
import {
  CButton,
  CCol,
  CFormCheck,
  CFormInput,
  CFormLabel,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
  CPasswordInput,
  CStepper,
} from '@coreui/vue-pro'

const stepperRef = ref()
const currentStep = ref(1)
const finish = ref(false)
const uid = useId()

const steps = ['Step 1', 'Step 2', 'Step 3']
<\/script>

<template lang="pug">
  div
    CStepper(
      ref="stepperRef"
      :steps="steps"
      :validation="false"
      @finish="finish = true"
      @reset="finish = false"
      @step-change="(step) => (currentStep = step)"
    )
      template(#step-1="{ formRef }")
        form.row.g-3(:ref="formRef")
          CCol(:md="4")
            CFormInput(type="text" value="Łukasz" label="First name" required)
          CCol(:md="4")
            CFormInput(type="text" value="Holeczek" label="Last name" required)
          CCol(:md="4")
            CFormLabel(:for="\`validationCustomUsername-\${uid}-01\`") Username
            CInputGroup
              CInputGroupText(:id="\`inputGroupPrependFeedback-\${uid}\`")
                | @
              CFormInput(
                :id="\`validationCustomUsername-\${uid}-01\`"
                type="text"
                :aria-describedby="\`inputGroupPrependFeedback-\${uid}\`"
                required
              )
      template(#step-2="{ formRef }")
        form.row.g-3(:ref="formRef")
          CCol(:md="6")
            CFormInput(type="text" label="City")
          CCol(:md="3")
            CFormSelect(label="State")
              option(disabled) Choose...
              option
                | ...
          CCol(:md="3")
            CFormInput(type="text" label="Zip")
      template(#step-3="{ formRef }")
        form.row.g-3(:ref="formRef")
          CCol(:md="6")
            CFormInput(type="email" label="Email" required)
          CCol(:md="6")
            CPasswordInput(label="Password" required)
          CCol(:xs="12")
            CFormCheck(type="checkbox" label="Agree to terms and conditions" required)
    div(v-if="finish") All steps are complete—you're finished.
    div.d-flex.gap-2.mt-4
      CButton(v-if="!finish && currentStep > 1" color="secondary" @click="stepperRef?.prev()") Previous
      CButton(
        v-if="!finish && currentStep < steps.length"
        color="primary"
        @click="stepperRef?.next()"
      )
        | Next
      CButton(
        v-if="!finish && currentStep === steps.length"
        color="primary"
        @click="stepperRef?.finish()"
      )
        | Finish
      CButton(v-if="finish" color="danger" @click="stepperRef?.reset()") Reset
</template>`

// ---- API ----
const apiItems = [
  {
    name: 'CStepper',
    note: 'inheritAttrs: false：額外的屬性（含 class、style）會套用到最外層的 div.stepper。',
    props: [
      {
        name: 'activeStepNumber',
        type: 'number',
        default: '1',
        desc: '初始的作用中步驟（從 1 起算，未使用 v-model 時有效）；呼叫 reset() 時也會回到此步驟。'
      },
      { name: 'id', type: 'string', desc: '用於產生各步驟按鈕與面板的 id（step-{id}-{n}、panel-{id}-{n}）；未提供時使用 "stepper"。' },
      { name: 'layout', type: "'horizontal' | 'vertical'", default: "'horizontal'", desc: "排列方式；設為 'vertical' 時每個步驟的內容會顯示在該步驟下方（以 CCollapse 展開），其他值皆視為水平。" },
      {
        name: 'linear',
        type: 'boolean',
        default: 'true',
        desc: '線性流程：只能前進到下一步，後面更遠的步驟按鈕會停用；往後點擊步驟按鈕時會先驗證目前步驟。設為 false 則可直接點選任一步驟。'
      },
      { name: 'modelValue', type: 'number', desc: '目前的步驟編號（從 1 起算），搭配 v-model 使用；有傳入時元件進入受控模式，步驟變動才會回寫 update:modelValue。' },
      {
        name: 'steps',
        type: '(string | { label: string, indicator?: string | number })[]',
        required: true,
        desc: '步驟清單。每一項可為字串（作為標籤），或物件：label 為標籤文字、indicator 為步驟圓圈內顯示的內容（未提供時顯示步驟編號）。'
      },
      { name: 'stepButtonLayout', type: 'string', default: "'horizontal'", desc: "步驟按鈕內指示器與標籤的排列方式，直接作為每個步驟 li 的 class（例如 'horizontal'、'vertical'）。" },
      {
        name: 'validation',
        type: 'boolean',
        default: 'true',
        desc: '前進到下一步或完成時，是否驗證目前步驟的 form（以 formRef 註冊）；驗證失敗會阻擋並觸發瀏覽器的原生驗證提示（form 有 novalidate 時只阻擋不提示）。設為 false 則略過驗證。'
      }
    ],
    models: [
      { name: 'v-model', prop: 'modelValue', event: 'update:modelValue', desc: '雙向綁定目前的步驟編號；僅在有傳入 modelValue（受控模式）時才會回寫。' }
    ],
    events: [
      { name: 'finish', desc: '在最後一個步驟呼叫 finish() 且驗證通過後觸發，之後所有步驟會變為已完成。' },
      { name: 'reset', desc: '呼叫 reset() 後觸發，隨後會再觸發 stepChange。' },
      { name: 'stepChange', args: '(step: number)', desc: '步驟切換後觸發，回傳新的步驟編號；reset() 時回傳 activeStepNumber。' },
      {
        name: 'stepValidationComplete',
        args: '(result: { stepNumber: number, isValid: boolean })',
        desc: '離開步驟前驗證完成時觸發（需啟用 validation 且該步驟已透過 formRef 註冊 form），回傳步驟編號與是否通過。'
      }
    ],
    slots: [
      {
        name: 'step-{n}',
        desc: '第 n 個步驟的內容（n 從 1 起算，例如 step-1、step-2）。scoped slot，slot props：{ formRef: (el) => void }，把它綁定到步驟內的 form（<form :ref="formRef">）後，該步驟才會參與驗證與 reset 時的表單重置。'
      }
    ],
    exposed: [
      { name: 'next', type: '() => void', desc: '前進到下一步（需通過目前步驟的驗證）；已在最後一步時沒有作用，需改呼叫 finish()。' },
      { name: 'prev', type: '() => void', desc: '回到上一步，不做驗證；已在第一步時沒有作用。' },
      { name: 'finish', type: '() => void', desc: '在最後一步且驗證通過時完成流程並觸發 finish；不在最後一步時沒有作用。' },
      { name: 'reset', type: '() => void', desc: '重置所有已註冊的 form、回到 activeStepNumber 並取消完成狀態，觸發 reset 與 stepChange，並將焦點移到該步驟按鈕。' }
    ]
  }
]

</script>
