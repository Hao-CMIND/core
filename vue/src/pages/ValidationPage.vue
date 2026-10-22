<template>
  <h2 id="example">Example</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CForm
      class="row g-3 needs-validation"
      novalidate
      :validated="validatedCustom01"
      @submit="handleSubmitCustom01"
    >
      <CCol md="4">
        <CFormInput
          id="validationCustom01"
          feedback-valid="Looks good!"
          label="First name"
          required
          value="Mark"
        />
      </CCol>
      <CCol md="4">
        <CFormInput
          id="validationCustom02"
          feedback-valid="Looks good!"
          label="Email"
          value="Otto"
          required
        />
      </CCol>
      <CCol md="4">
        <CFormLabel for="validationCustomUsername">Username</CFormLabel>
        <CInputGroup class="has-validation">
          <CInputGroupText id="inputGroupPrepend">@</CInputGroupText>
          <CFormInput
            id="validationCustomUsername"
            aria-describedby="inputGroupPrepend"
            feedback-invalid="Please choose a username."
            required
          />
        </CInputGroup>
      </CCol>
      <CCol md="6">
        <CFormInput
          id="validationCustom03"
          feedback-invalid="Please provide a valid city."
          label="City"
          required
        />
      </CCol>
      <CCol md="3">
        <CFormSelect
          id="validationCustom04"
          aria-describedby="validationCustom04Feedback"
          feedback-invalid="Please select a valid state."
          label="State"
          required
        >
          <option selected="" disabled="" value="">Choose...</option>
          <option>...</option>
        </CFormSelect>
      </CCol>
      <CCol md="3">
        <CFormInput
          id="validationCustom05"
          feedback-invalid="Please provide a valid zip."
          label="Zip"
          required
        />
      </CCol>
      <CCol xs="12">
        <CFormCheck
          id="invalidCheck"
          feedback-invalid="You must agree before submitting."
          label="Agree to terms and conditions"
          required
          type="checkbox"
        />
      </CCol>
      <CCol xs="12">
        <CButton color="primary" type="submit">Submit form</CButton>
      </CCol>
    </CForm>
  </TestDocCard>
  <h2 id="browser-defaults">Browser defaults</h2>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CForm class="row g-3" @submit.prevent>
      <CCol md="4">
        <CFormInput
          id="validationDefault01"
          feedback-valid="Looks good!"
          label="First name"
          required
          value="Mark"
        />
      </CCol>
      <CCol md="4">
        <CFormInput
          id="validationDefault02"
          feedback-valid="Looks good!"
          label="Email"
          value="Otto"
          required
        />
      </CCol>
      <CCol md="4">
        <CFormLabel for="validationDefaultUsername">Username</CFormLabel>
        <CInputGroup class="has-validation">
          <CInputGroupText id="inputGroupPrepend">@</CInputGroupText>
          <CFormInput
            id="validationDefaultUsername"
            aria-describedby="inputGroupPrepend"
            feedback-invalid="Please choose a username."
            required
          />
        </CInputGroup>
      </CCol>
      <CCol md="6">
        <CFormInput
          id="validationDefault03"
          feedback-invalid="Please provide a valid city."
          label="City"
          required
        />
      </CCol>
      <CCol md="3">
        <CFormSelect
          id="validationDefault04"
          aria-describedby="validationDefault04Feedback"
          feedback-invalid="Please select a valid state."
          label="State"
          required
        >
          <option selected="" disabled="" value="">Choose...</option>
          <option>...</option>
        </CFormSelect>
      </CCol>
      <CCol md="3">
        <CFormInput
          id="validationDefault05"
          feedback-invalid="Please provide a valid zip."
          label="Zip"
          required
        />
      </CCol>
      <CCol xs="12">
        <CFormCheck
          id="invalidCheck"
          feedback-invalid="You must agree before submitting."
          label="Agree to terms and conditions"
          required
          type="checkbox"
        />
      </CCol>
      <CCol xs="12">
        <CButton color="primary" type="submit">Submit form</CButton>
      </CCol>
    </CForm>
  </TestDocCard>
  <h2 id="custom-validation">Custom validation</h2>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CForm class="row g-3 needs-validation" @submit.prevent>
      <CCol md="4">
        <CFormInput
          id="validationServer01"
          feedback="Looks good!"
          label="Email"
          required
          valid
          value="name@surname.com"
        />
      </CCol>
      <CCol md="4">
        <CFormInput
          id="validationServer02"
          feedback="Looks good!"
          label="Repeat email"
          required
          valid
          value="name@surname.com"
        />
      </CCol>
      <CCol md="4">
        <CFormLabel for="validationServerUsername">Username</CFormLabel>
        <CInputGroup class="has-validation">
          <CInputGroupText id="inputGroupPrepend03">@</CInputGroupText>
          <CFormInput
            id="validationServerUsername"
            aria-describedby="inputGroupPrepend03"
            feedback="Please choose a username."
            invalid
            required
          />
        </CInputGroup>
      </CCol>
      <CCol md="6">
        <CFormInput
          id="validationServer03"
          feedback="Please provide a valid city."
          invalid
          label="City"
          required
        />
      </CCol>
      <CCol md="3">
        <CFormSelect
          id="validationServer04"
          feedback="Please provide a valid city."
          invalid
          label="State"
        >
          <option disabled>Choose...</option>
          <option>...</option>
        </CFormSelect>
      </CCol>
      <CCol md="3">
        <CFormInput
          id="validationServer05"
          feedback="Please provide a valid zip."
          invalid
          label="zip"
          required
        />
      </CCol>
      <CCol xs="12">
        <CFormCheck
          id="invalidCheck"
          feedback-invalid="You must agree before submitting."
          invalid
          label="Agree to terms and conditions"
          required
          type="checkbox"
        />
      </CCol>
      <CCol xs="12">
        <CButton color="primary" type="submit">Submit form</CButton>
      </CCol>
    </CForm>
  </TestDocCard>
  <h2 id="supported-elements">Supported elements</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CForm :validated="true">
      <div class="mb-3">
        <CFormTextarea
          id="validationTextarea"
          feedback-invalid="Please enter a message in the textarea."
          label="Textarea"
          placeholder="Required example textarea"
          required
        />
      </div>
      <CFormCheck
        id="validationFormCheck1"
        class="mb-3"
        label="Check this checkbox"
        feedback-invalid="Example invalid feedback text"
        required
      />
      <CFormCheck
        id="validationFormCheck2"
        type="radio"
        name="radio-stacked"
        label="Check this checkbox"
        required
      />
      <CFormCheck
        id="validationFormCheck3"
        class="mb-3"
        type="radio"
        name="radio-stacked"
        label="Or toggle this other radio"
        feedback-invalid="More example invalid feedback text"
        required
      />
      <div class="mb-3">
        <CFormSelect
          feedback-invalid="Example invalid select feedback"
          aria-label="select example"
          required
        >
          <option selected="" value="">Open this select menu</option>
          <option value="1">One</option>
          <option value="2">Two</option>
          <option value="3">Three</option>
        </CFormSelect>
      </div>
      <div class="mb-3">
        <CFormInput
          id="validationTextarea"
          type="file"
          feedback-invalid="Example invalid form file feedback"
          aria-label="file example"
          required
        />
      </div>
      <div class="mb-3">
        <CButton type="submit" color="primary" disabled>Submit form</CButton>
      </div>
    </CForm>
  </TestDocCard>
  <h2 id="tooltips">Tooltips</h2>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CForm
      class="row g-3 needs-validation"
      novalidate
      :validated="validatedTooltip01"
      @submit="handleSubmitTooltip01"
    >
      <CCol md="4" class="position-relative">
        <CFormInput
          id="validationTooltip01"
          feedback-valid="Looks good!"
          label="First name"
          required
          tooltip-feedback
          value="Mark"
        />
      </CCol>
      <CCol md="4" class="position-relative">
        <CFormInput
          id="validationTooltip02"
          feedback-valid="Looks good!"
          label="Last name"
          required
          tooltip-feedback
          value="Otto"
        />
      </CCol>
      <CCol md="4" class="position-relative">
        <CFormLabel for="validationTooltipUsername">Username</CFormLabel>
        <CInputGroup class="has-validation">
          <CInputGroupText id="inputGroupPrepend">@</CInputGroupText>
          <CFormInput
            id="validationTooltipUsername"
            aria-describedby="inputGroupPrependFeedback"
            feedback-invalid="Please choose a username."
            required
            tooltip-feedback
          />
        </CInputGroup>
      </CCol>
      <CCol md="6" class="position-relative">
        <CFormInput
          id="validationTooltip03"
          aria-describedby="validationTooltip03Feedback"
          feedback-invalid="Please provide a valid city."
          label="City"
          required
          tooltip-feedback
        />
      </CCol>
      <CCol md="3" class="position-relative">
        <CFormSelect
          id="validationTooltip04"
          aria-describedby="validationTooltip04Feedback"
          feedback-invalid="Please select a valid state."
          label="State"
          required
          tooltip-feedback
        >
          <option selected="" disabled="" value="">Choose...</option>
          <option>...</option>
        </CFormSelect>
      </CCol>
      <CCol md="3" class="position-relative">
        <CFormInput
          id="validationTooltip05"
          aria-describedby="validationTooltip05Feedback"
          feedback-invalid="Please provide a valid zip."
          label="Zip"
          required
          tooltip-feedback
        />
      </CCol>
      <CCol xs="12" class="position-relative">
        <CButton color="primary" type="submit">Submit form</CButton>
      </CCol>
    </CForm>
  </TestDocCard>
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import { ref } from 'vue'
import CForm from '@/coreui/components/CForm.vue'
import CCol from '@/coreui/components/CCol.vue'
import CFormInput from '@/coreui/components/CFormInput.vue'
import CFormLabel from '@/coreui/components/CFormLabel.vue'
import CInputGroup from '@/coreui/components/CInputGroup.vue'
import CInputGroupText from '@/coreui/components/CInputGroupText.vue'
import CFormSelect from '@/coreui/components/CFormSelect.vue'
import CFormCheck from '@/coreui/components/CFormCheck.vue'
import CButton from '@/coreui/components/CButton.vue'
import CFormTextarea from '@/coreui/components/CFormTextarea.vue'

// example 1
const validatedCustom01 = ref()
const handleSubmitCustom01 = (event) => {
  const form = event.currentTarget
  if (form.checkValidity() === false) {
    event.preventDefault()
    event.stopPropagation()
  }
  validatedCustom01.value = true
  // live demo only: never really submit (a valid submit would reload the app)
  event.preventDefault()
}

// example 5
const validatedTooltip01 = ref()
const handleSubmitTooltip01 = (event) => {
  const form = event.currentTarget
  if (form.checkValidity() === false) {
    event.preventDefault()
    event.stopPropagation()
  }

  validatedTooltip01.value = true
  // live demo only: never really submit (a valid submit would reload the app)
  event.preventDefault()
}

// ---- example code: generated verbatim from doc/validation.md; do not edit by hand ----
const example1Code = `<template>
  <CForm
    class="row g-3 needs-validation"
    novalidate
    :validated="validatedCustom01"
    @submit="handleSubmitCustom01"
  >
    <CCol md="4">
      <CFormInput
        id="validationCustom01"
        feedback-valid="Looks good!"
        label="First name"
        required
        value="Mark"
      />
    </CCol>
    <CCol md="4">
      <CFormInput
        id="validationCustom02"
        feedback-valid="Looks good!"
        label="Email"
        value="Otto"
        required
      />
    </CCol>
    <CCol md="4">
      <CFormLabel for="validationCustomUsername">Username</CFormLabel>
      <CInputGroup class="has-validation">
        <CInputGroupText id="inputGroupPrepend">@</CInputGroupText>
        <CFormInput
          id="validationCustomUsername"
          aria-describedby="inputGroupPrepend"
          feedback-invalid="Please choose a username."
          required
        />
      </CInputGroup>
    </CCol>
    <CCol md="6">
      <CFormInput
        id="validationCustom03"
        feedback-invalid="Please provide a valid city."
        label="City"
        required
      />
    </CCol>
    <CCol md="3">
      <CFormSelect
        id="validationCustom04"
        aria-describedby="validationCustom04Feedback"
        feedback-invalid="Please select a valid state."
        label="State"
        required
      >
        <option selected="" disabled="" value="">Choose...</option>
        <option>...</option>
      </CFormSelect>
    </CCol>
    <CCol md="3">
      <CFormInput
        id="validationCustom05"
        feedback-invalid="Please provide a valid zip."
        label="Zip"
        required
      />
    </CCol>
    <CCol xs="12">
      <CFormCheck
        id="invalidCheck"
        feedback-invalid="You must agree before submitting."
        label="Agree to terms and conditions"
        required
        type="checkbox"
      />
    </CCol>
    <CCol xs="12">
      <CButton color="primary" type="submit">Submit form</CButton>
    </CCol>
  </CForm>
</template>

<script setup>
import {
  CForm,
  CCol,
  CFormInput,
  CFormLabel,
  CInputGroup,
  CInputGroupText,
  CFormSelect,
  CFormCheck,
  CButton,
} from '@coreui/vue'
import { ref } from 'vue'
const validatedCustom01 = ref()
const handleSubmitCustom01 = (event) => {
  const form = event.currentTarget
  if (form.checkValidity() === false) {
    event.preventDefault()
    event.stopPropagation()
  }
  validatedCustom01.value = true
}
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example1PugCode = `<template lang="pug">
  CForm.row.g-3.needs-validation(novalidate :validated="validatedCustom01" @submit="handleSubmitCustom01")
    CCol(md="4")
      CFormInput#validationCustom01(feedback-valid="Looks good!" label="First name" required value="Mark")
    CCol(md="4")
      CFormInput#validationCustom02(feedback-valid="Looks good!" label="Email" value="Otto" required)
    CCol(md="4")
      CFormLabel(for="validationCustomUsername") Username
      CInputGroup.has-validation
        CInputGroupText#inputGroupPrepend @
        CFormInput#validationCustomUsername(aria-describedby="inputGroupPrepend" feedback-invalid="Please choose a username." required)
    CCol(md="6")
      CFormInput#validationCustom03(feedback-invalid="Please provide a valid city." label="City" required)
    CCol(md="3")
      CFormSelect#validationCustom04(aria-describedby="validationCustom04Feedback" feedback-invalid="Please select a valid state." label="State" required)
        option(selected="" disabled="" value="") Choose...
        option ...
    CCol(md="3")
      CFormInput#validationCustom05(feedback-invalid="Please provide a valid zip." label="Zip" required)
    CCol(xs="12")
      CFormCheck#invalidCheck(feedback-invalid="You must agree before submitting." label="Agree to terms and conditions" required type="checkbox")
    CCol(xs="12")
      CButton(color="primary" type="submit") Submit form
</template>

<script setup>
import {
  CForm,
  CCol,
  CFormInput,
  CFormLabel,
  CInputGroup,
  CInputGroupText,
  CFormSelect,
  CFormCheck,
  CButton,
} from '@coreui/vue'
import { ref } from 'vue'
const validatedCustom01 = ref()
const handleSubmitCustom01 = (event) => {
  const form = event.currentTarget
  if (form.checkValidity() === false) {
    event.preventDefault()
    event.stopPropagation()
  }
  validatedCustom01.value = true
}
<\/script>`

const example2Code = `<template>
  <CForm class="row g-3">
    <CCol md="4">
      <CFormInput
        id="validationDefault01"
        feedback-valid="Looks good!"
        label="First name"
        required
        value="Mark"
      />
    </CCol>
    <CCol md="4">
      <CFormInput
        id="validationDefault02"
        feedback-valid="Looks good!"
        label="Email"
        value="Otto"
        required
      />
    </CCol>
    <CCol md="4">
      <CFormLabel for="validationDefaultUsername">Username</CFormLabel>
      <CInputGroup class="has-validation">
        <CInputGroupText id="inputGroupPrepend">@</CInputGroupText>
        <CFormInput
          id="validationDefaultUsername"
          aria-describedby="inputGroupPrepend"
          feedback-invalid="Please choose a username."
          required
        />
      </CInputGroup>
    </CCol>
    <CCol md="6">
      <CFormInput
        id="validationDefault03"
        feedback-invalid="Please provide a valid city."
        label="City"
        required
      />
    </CCol>
    <CCol md="3">
      <CFormSelect
        id="validationDefault04"
        aria-describedby="validationDefault04Feedback"
        feedback-invalid="Please select a valid state."
        label="State"
        required
      >
        <option selected="" disabled="" value="">Choose...</option>
        <option>...</option>
      </CFormSelect>
    </CCol>
    <CCol md="3">
      <CFormInput
        id="validationDefault05"
        feedback-invalid="Please provide a valid zip."
        label="Zip"
        required
      />
    </CCol>
    <CCol xs="12">
      <CFormCheck
        id="invalidCheck"
        feedback-invalid="You must agree before submitting."
        label="Agree to terms and conditions"
        required
        type="checkbox"
      />
    </CCol>
    <CCol xs="12">
      <CButton color="primary" type="submit">Submit form</CButton>
    </CCol>
  </CForm>
</template>

<script setup>
import {
  CForm,
  CCol,
  CFormInput,
  CFormLabel,
  CInputGroup,
  CInputGroupText,
  CFormSelect,
  CFormCheck,
  CButton,
} from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example2PugCode = `<template lang="pug">
  CForm.row.g-3
    CCol(md="4")
      CFormInput#validationDefault01(feedback-valid="Looks good!" label="First name" required value="Mark")
    CCol(md="4")
      CFormInput#validationDefault02(feedback-valid="Looks good!" label="Email" value="Otto" required)
    CCol(md="4")
      CFormLabel(for="validationDefaultUsername") Username
      CInputGroup.has-validation
        CInputGroupText#inputGroupPrepend @
        CFormInput#validationDefaultUsername(aria-describedby="inputGroupPrepend" feedback-invalid="Please choose a username." required)
    CCol(md="6")
      CFormInput#validationDefault03(feedback-invalid="Please provide a valid city." label="City" required)
    CCol(md="3")
      CFormSelect#validationDefault04(aria-describedby="validationDefault04Feedback" feedback-invalid="Please select a valid state." label="State" required)
        option(selected="" disabled="" value="") Choose...
        option ...
    CCol(md="3")
      CFormInput#validationDefault05(feedback-invalid="Please provide a valid zip." label="Zip" required)
    CCol(xs="12")
      CFormCheck#invalidCheck(feedback-invalid="You must agree before submitting." label="Agree to terms and conditions" required type="checkbox")
    CCol(xs="12")
      CButton(color="primary" type="submit") Submit form
</template>

<script setup>
import {
  CForm,
  CCol,
  CFormInput,
  CFormLabel,
  CInputGroup,
  CInputGroupText,
  CFormSelect,
  CFormCheck,
  CButton,
} from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <CForm class="row g-3 needs-validation">
    <CCol md="4">
      <CFormInput
        id="validationServer01"
        feedback="Looks good!"
        label="Email"
        required
        valid
        value="name@surname.com"
      />
    </CCol>
    <CCol md="4">
      <CFormInput
        id="validationServer02"
        feedback="Looks good!"
        label="Repeat email"
        required
        valid
        value="name@surname.com"
      />
    </CCol>
    <CCol md="4">
      <CFormLabel for="validationServerUsername">Username</CFormLabel>
      <CInputGroup class="has-validation">
        <CInputGroupText id="inputGroupPrepend03">@</CInputGroupText>
        <CFormInput
          id="validationServerUsername"
          aria-describedby="inputGroupPrepend03"
          feedback="Please choose a username."
          invalid
          required
        />
      </CInputGroup>
    </CCol>
    <CCol md="6">
      <CFormInput
        id="validationServer03"
        feedback="Please provide a valid city."
        invalid
        label="City"
        required
      />
    </CCol>
    <CCol md="3">
      <CFormSelect
        id="validationServer04"
        feedback="Please provide a valid city."
        invalid
        label="State"
      >
        <option disabled>Choose...</option>
        <option>...</option>
      </CFormSelect>
    </CCol>
    <CCol md="3">
      <CFormInput
        id="validationServer05"
        feedback="Please provide a valid zip."
        invalid
        label="zip"
        required
      />
    </CCol>
    <CCol xs="12">
      <CFormCheck
        id="invalidCheck"
        feedback-invalid="You must agree before submitting."
        invalid
        label="Agree to terms and conditions"
        required
        type="checkbox"
      />
    </CCol>
    <CCol xs="12">
      <CButton color="primary" type="submit">Submit form</CButton>
    </CCol>
  </CForm>
</template>

<script setup>
import {
  CForm,
  CCol,
  CFormInput,
  CFormLabel,
  CInputGroup,
  CInputGroupText,
  CFormSelect,
  CFormCheck,
  CButton,
} from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example3PugCode = `<template lang="pug">
  CForm.row.g-3.needs-validation
    CCol(md="4")
      CFormInput#validationServer01(feedback="Looks good!" label="Email" required valid value="name@surname.com")
    CCol(md="4")
      CFormInput#validationServer02(feedback="Looks good!" label="Repeat email" required valid value="name@surname.com")
    CCol(md="4")
      CFormLabel(for="validationServerUsername") Username
      CInputGroup.has-validation
        CInputGroupText#inputGroupPrepend03 @
        CFormInput#validationServerUsername(aria-describedby="inputGroupPrepend03" feedback="Please choose a username." invalid required)
    CCol(md="6")
      CFormInput#validationServer03(feedback="Please provide a valid city." invalid label="City" required)
    CCol(md="3")
      CFormSelect#validationServer04(feedback="Please provide a valid city." invalid label="State")
        option(disabled) Choose...
        option ...
    CCol(md="3")
      CFormInput#validationServer05(feedback="Please provide a valid zip." invalid label="zip" required)
    CCol(xs="12")
      CFormCheck#invalidCheck(feedback-invalid="You must agree before submitting." invalid label="Agree to terms and conditions" required type="checkbox")
    CCol(xs="12")
      CButton(color="primary" type="submit") Submit form
</template>

<script setup>
import {
  CForm,
  CCol,
  CFormInput,
  CFormLabel,
  CInputGroup,
  CInputGroupText,
  CFormSelect,
  CFormCheck,
  CButton,
} from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CForm :validated="true">
    <div class="mb-3">
      <CFormTextarea
        id="validationTextarea"
        feedback-invalid="Please enter a message in the textarea."
        label="Textarea"
        placeholder="Required example textarea"
        required
      />
    </div>
    <CFormCheck
      id="validationFormCheck1"
      class="mb-3"
      label="Check this checkbox"
      feedback-invalid="Example invalid feedback text"
      required
    />
    <CFormCheck
      id="validationFormCheck2"
      type="radio"
      name="radio-stacked"
      label="Check this checkbox"
      required
    />
    <CFormCheck
      id="validationFormCheck3"
      class="mb-3"
      type="radio"
      name="radio-stacked"
      label="Or toggle this other radio"
      feedback-invalid="More example invalid feedback text"
      required
    />
    <div class="mb-3">
      <CFormSelect
        feedback-invalid="Example invalid select feedback"
        aria-label="select example"
        required
      >
        <option selected="" value="">Open this select menu</option>
        <option value="1">One</option>
        <option value="2">Two</option>
        <option value="3">Three</option>
      </CFormSelect>
    </div>
    <div class="mb-3">
      <CFormInput
        id="validationTextarea"
        type="file"
        feedback-invalid="Example invalid form file feedback"
        aria-label="file example"
        required
      />
    </div>
    <div class="mb-3">
      <CButton type="submit" color="primary" disabled>Submit form</CButton>
    </div>
  </CForm>
</template>

<script setup>
import { CForm, CFormTextarea, CFormCheck, CFormSelect, CFormInput, CButton } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example4PugCode = `<template lang="pug">
  CForm(:validated="true")
    div.mb-3
      CFormTextarea#validationTextarea(feedback-invalid="Please enter a message in the textarea." label="Textarea" placeholder="Required example textarea" required)
    CFormCheck#validationFormCheck1.mb-3(label="Check this checkbox" feedback-invalid="Example invalid feedback text" required)
    CFormCheck#validationFormCheck2(type="radio" name="radio-stacked" label="Check this checkbox" required)
    CFormCheck#validationFormCheck3.mb-3(type="radio" name="radio-stacked" label="Or toggle this other radio" feedback-invalid="More example invalid feedback text" required)
    div.mb-3
      CFormSelect(feedback-invalid="Example invalid select feedback" aria-label="select example" required)
        option(selected="" value="") Open this select menu
        option(value="1") One
        option(value="2") Two
        option(value="3") Three
    div.mb-3
      CFormInput#validationTextarea(type="file" feedback-invalid="Example invalid form file feedback" aria-label="file example" required)
    div.mb-3
      CButton(type="submit" color="primary" disabled) Submit form
</template>

<script setup>
import { CForm, CFormTextarea, CFormCheck, CFormSelect, CFormInput, CButton } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CForm
    class="row g-3 needs-validation"
    novalidate
    :validated="validatedTooltip01"
    @submit="handleSubmitTooltip01"
  >
    <CCol md="4" class="position-relative">
      <CFormInput
        id="validationTooltip01"
        feedback-valid="Looks good!"
        label="First name"
        required
        tooltip-feedback
        value="Mark"
      />
    </CCol>
    <CCol md="4" class="position-relative">
      <CFormInput
        id="validationTooltip02"
        feedback-valid="Looks good!"
        label="Last name"
        required
        tooltip-feedback
        value="Otto"
      />
    </CCol>
    <CCol md="4" class="position-relative">
      <CFormLabel for="validationTooltipUsername">Username</CFormLabel>
      <CInputGroup class="has-validation">
        <CInputGroupText id="inputGroupPrepend">@</CInputGroupText>
        <CFormInput
          id="validationTooltipUsername"
          aria-describedby="inputGroupPrependFeedback"
          feedback-invalid="Please choose a username."
          required
          tooltip-feedback
        />
      </CInputGroup>
    </CCol>
    <CCol md="6" class="position-relative">
      <CFormInput
        id="validationTooltip03"
        aria-describedby="validationTooltip03Feedback"
        feedback-invalid="Please provide a valid city."
        label="City"
        required
        tooltip-feedback
      />
    </CCol>
    <CCol md="3" class="position-relative">
      <CFormSelect
        id="validationTooltip04"
        aria-describedby="validationTooltip04Feedback"
        feedback-invalid="Please select a valid state."
        label="State"
        required
        tooltip-feedback
      >
        <option selected="" disabled="" value="">Choose...</option>
        <option>...</option>
      </CFormSelect>
    </CCol>
    <CCol md="3" class="position-relative">
      <CFormInput
        id="validationTooltip05"
        aria-describedby="validationTooltip05Feedback"
        feedback-invalid="Please provide a valid zip."
        label="Zip"
        required
        tooltip-feedback
      />
    </CCol>
    <CCol xs="12" class="position-relative">
      <CButton color="primary" type="submit">Submit form</CButton>
    </CCol>
  </CForm>
</template>

<script setup>
import {
  CForm,
  CCol,
  CFormInput,
  CFormLabel,
  CInputGroup,
  CInputGroupText,
  CFormSelect,
  CButton,
} from '@coreui/vue'
import { ref } from 'vue'
const validatedTooltip01 = ref()
const handleSubmitTooltip01 = (event) => {
  const form = event.currentTarget
  if (form.checkValidity() === false) {
    event.preventDefault()
    event.stopPropagation()
  }

  validatedTooltip01.value = true
}
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example5PugCode = `<template lang="pug">
  CForm.row.g-3.needs-validation(novalidate :validated="validatedTooltip01" @submit="handleSubmitTooltip01")
    CCol.position-relative(md="4")
      CFormInput#validationTooltip01(feedback-valid="Looks good!" label="First name" required tooltip-feedback value="Mark")
    CCol.position-relative(md="4")
      CFormInput#validationTooltip02(feedback-valid="Looks good!" label="Last name" required tooltip-feedback value="Otto")
    CCol.position-relative(md="4")
      CFormLabel(for="validationTooltipUsername") Username
      CInputGroup.has-validation
        CInputGroupText#inputGroupPrepend @
        CFormInput#validationTooltipUsername(aria-describedby="inputGroupPrependFeedback" feedback-invalid="Please choose a username." required tooltip-feedback)
    CCol.position-relative(md="6")
      CFormInput#validationTooltip03(aria-describedby="validationTooltip03Feedback" feedback-invalid="Please provide a valid city." label="City" required tooltip-feedback)
    CCol.position-relative(md="3")
      CFormSelect#validationTooltip04(aria-describedby="validationTooltip04Feedback" feedback-invalid="Please select a valid state." label="State" required tooltip-feedback)
        option(selected="" disabled="" value="") Choose...
        option ...
    CCol.position-relative(md="3")
      CFormInput#validationTooltip05(aria-describedby="validationTooltip05Feedback" feedback-invalid="Please provide a valid zip." label="Zip" required tooltip-feedback)
    CCol.position-relative(xs="12")
      CButton(color="primary" type="submit") Submit form
</template>

<script setup>
import {
  CForm,
  CCol,
  CFormInput,
  CFormLabel,
  CInputGroup,
  CInputGroupText,
  CFormSelect,
  CButton,
} from '@coreui/vue'
import { ref } from 'vue'
const validatedTooltip01 = ref()
const handleSubmitTooltip01 = (event) => {
  const form = event.currentTarget
  if (form.checkValidity() === false) {
    event.preventDefault()
    event.stopPropagation()
  }

  validatedTooltip01.value = true
}
<\/script>`

</script>
