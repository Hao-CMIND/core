<template>
  <h2 id="form-grid">Form grid</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CRow>
      <CCol xs>
        <CFormInput placeholder="First name" aria-label="First name" />
      </CCol>
      <CCol xs>
        <CFormInput placeholder="Last name" aria-label="Last name" />
      </CCol>
    </CRow>
  </TestDocCard>
  <h2 id="gutters">Gutters</h2>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CRow class="g-3">
      <CCol xs>
        <CFormInput placeholder="First name" aria-label="First name" />
      </CCol>
      <CCol xs>
        <CFormInput placeholder="Last name" aria-label="Last name" />
      </CCol>
    </CRow>
  </TestDocCard>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CForm class="row g-3">
      <CCol md="6">
        <CFormLabel for="inputEmail4">Email</CFormLabel>
        <CFormInput id="inputEmail4" type="email" />
      </CCol>
      <CCol md="6">
        <CFormLabel for="inputPassword4">Password</CFormLabel>
        <CFormInput id="inputPassword4" type="password" />
      </CCol>
      <CCol xs="12">
        <CFormLabel for="inputAddress">Address</CFormLabel>
        <CFormInput id="inputAddress" placeholder="1234 Main St" />
      </CCol>
      <CCol xs="12">
        <CFormLabel for="inputAddress2">Address 2</CFormLabel>
        <CFormInput id="inputAddress2" placeholder="Apartment, studio, or floor" />
      </CCol>
      <CCol md="6">
        <CFormLabel for="inputCity">City</CFormLabel>
        <CFormInput id="inputCity" />
      </CCol>
      <CCol md="4">
        <CFormLabel for="inputState">State</CFormLabel>
        <CFormSelect id="inputState">
          <option>Choose...</option>
          <option>...</option>
        </CFormSelect>
      </CCol>
      <CCol md="2">
        <CFormLabel for="inputZip">Zip</CFormLabel>
        <CFormInput id="inputZip" />
      </CCol>
      <CCol xs="12">
        <CFormCheck id="gridCheck" type="checkbox" label="Check me out" />
      </CCol>
      <CCol xs="12">
        <CButton color="primary" type="submit">Sign in</CButton>
      </CCol>
    </CForm>
  </TestDocCard>
  <h2 id="horizontal-form">Horizontal form</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CForm>
      <CRow class="mb-3">
        <CFormLabel for="inputEmail3" class="col-sm-2 col-form-label">Email</CFormLabel>
        <CCol sm="10">
          <CFormInput id="inputEmail3" type="email" />
        </CCol>
      </CRow>
      <CRow class="mb-3">
        <CFormLabel for="inputPassword3" class="col-sm-2 col-form-label">Password</CFormLabel>
        <CCol sm="10">
          <CFormInput id="inputPassword3" type="password" />
        </CCol>
      </CRow>
      <fieldset class="row mb-3">
        <legend class="col-form-label col-sm-2 pt-0">Radios</legend>
        <CCol sm="10">
          <CFormCheck
            id="gridRadios1"
            type="radio"
            name="gridRadios"
            value="option1"
            label="First radio"
            checked
          />
          <CFormCheck
            id="gridRadios2"
            type="radio"
            name="gridRadios"
            value="option2"
            label="Second radio"
          />
          <CFormCheck
            id="gridRadios3"
            type="radio"
            name="gridRadios"
            value="option3"
            label="Third disabled radio"
            disabled
          />
        </CCol>
      </fieldset>
      <CRow class="mb-3">
        <div class="col-sm-10 offset-sm-2">
          <CFormCheck id="gridCheck1" type="checkbox" label="Example checkbox" />
        </div>
      </CRow>
      <CButton color="primary" type="submit">Sign in</CButton>
    </CForm>
  </TestDocCard>
  <h3 id="horizontal-form-label-sizing">Horizontal form label sizing</h3>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CRow class="mb-3">
      <CFormLabel for="colFormLabelSm" class="col-sm-2 col-form-label col-form-label-sm"
        >Email</CFormLabel
      >
      <CCol sm="10">
        <CFormInput
          id="colFormLabelSm"
          type="email"
          class="form-control form-control-sm"
          placeholder="col-form-label-sm"
        />
      </CCol>
    </CRow>
    <CRow class="mb-3">
      <CFormLabel for="colFormLabel" class="col-sm-2 col-form-label">Email</CFormLabel>
      <CCol sm="10">
        <CFormInput id="colFormLabel" type="email" placeholder="col-form-label" />
      </CCol>
    </CRow>
    <CRow>
      <CFormLabel for="colFormLabelLg" class="col-sm-2 col-form-label col-form-label-lg"
        >Email</CFormLabel
      >
      <CCol sm="10">
        <CFormInput
          id="colFormLabelLg"
          type="email"
          class="form-control form-control-lg"
          placeholder="col-form-label-lg"
        />
      </CCol>
    </CRow>
  </TestDocCard>
  <h2 id="column-sizing">Column sizing</h2>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CRow class="g-3">
      <CCol sm="7">
        <CFormInput placeholder="City" aria-label="City" />
      </CCol>
      <CCol sm>
        <CFormInput placeholder="State" aria-label="State" />
      </CCol>
      <CCol sm>
        <CFormInput placeholder="Zip" aria-label="Zip" />
      </CCol>
    </CRow>
  </TestDocCard>
  <h2 id="auto-sizing">Auto-sizing</h2>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CForm class="row gy-2 gx-3 align-items-center">
      <CCol xs="auto">
        <CFormLabel class="visually-hidden" for="autoSizingInput">Name</CFormLabel>
        <CFormInput id="autoSizingInput" placeholder="Jane Doe" />
      </CCol>
      <CCol xs="auto">
        <CFormLabel class="visually-hidden" for="autoSizingInputGroup">Username</CFormLabel>
        <CInputGroup>
          <CInputGroupText>@</CInputGroupText>
          <CFormInput id="autoSizingInputGroup" placeholder="Username" />
        </CInputGroup>
      </CCol>
      <CCol xs="auto">
        <CFormLabel class="visually-hidden" for="autoSizingSelect">Preference</CFormLabel>
        <CFormSelect id="autoSizingSelect">
          <option>Choose...</option>
          <option value="1">One</option>
          <option value="2">Two</option>
          <option value="3">Three</option>
        </CFormSelect>
      </CCol>
      <CCol xs="auto">
        <CFormCheck id="autoSizingCheck" type="checkbox" label="Remember me" />
      </CCol>
      <CCol xs="auto">
        <CButton color="primary" type="submit">Submit</CButton>
      </CCol>
    </CForm>
  </TestDocCard>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <CForm class="row gx-3 gy-2 align-items-center">
      <CCol sm="3">
        <CFormLabel class="visually-hidden" for="specificSizeInputName">Name</CFormLabel>
        <CFormInput id="specificSizeInputName" placeholder="Jane Doe" />
      </CCol>
      <CCol sm="3">
        <CFormLabel class="visually-hidden" for="specificSizeInputGroupUsername">Username</CFormLabel>
        <CInputGroup>
          <CInputGroupText>@</CInputGroupText>
          <CFormInput id="specificSizeInputGroupUsername" placeholder="Username" />
        </CInputGroup>
      </CCol>
      <CCol sm="3">
        <CFormLabel class="visually-hidden" for="specificSizeSelect">Preference</CFormLabel>
        <CFormSelect id="specificSizeSelect">
          <option>Choose...</option>
          <option value="1">One</option>
          <option value="2">Two</option>
          <option value="3">Three</option>
        </CFormSelect>
      </CCol>
      <CCol xs="auto">
        <CFormCheck id="autoSizingCheck2" type="checkbox" label="Remember me" />
      </CCol>
      <CCol xs="auto">
        <CButton color="primary" type="submit">Submit</CButton>
      </CCol>
    </CForm>
  </TestDocCard>
  <h2 id="inline-forms">Inline forms</h2>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <CForm class="row row-cols-lg-auto g-3 align-items-center">
      <CCol xs="12">
        <CFormLabel class="visually-hidden" for="inlineFormInputGroupUsername">Username</CFormLabel>
        <CInputGroup>
          <CInputGroupText>@</CInputGroupText>
          <CFormInput id="inlineFormInputGroupUsername" placeholder="Username" />
        </CInputGroup>
      </CCol>
      <CCol xs="12">
        <CFormLabel class="visually-hidden" for="inlineFormSelectPref">Preference</CFormLabel>
        <CFormSelect id="inlineFormSelectPref">
          <option>Choose...</option>
          <option value="1">One</option>
          <option value="2">Two</option>
          <option value="3">Three</option>
        </CFormSelect>
      </CCol>
      <CCol xs="12">
        <CFormCheck id="inlineFormCheck" type="checkbox" label="Remember me" />
      </CCol>
      <CCol xs="12">
        <CButton color="primary" type="submit">Submit</CButton>
      </CCol>
    </CForm>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CRow from '@/coreui/components/CRow.vue'
import CCol from '@/coreui/components/CCol.vue'
import CFormInput from '@/coreui/components/CFormInput.vue'
import CForm from '@/coreui/components/CForm.vue'
import CFormLabel from '@/coreui/components/CFormLabel.vue'
import CFormSelect from '@/coreui/components/CFormSelect.vue'
import CFormCheck from '@/coreui/components/CFormCheck.vue'
import CButton from '@/coreui/components/CButton.vue'
import CInputGroup from '@/coreui/components/CInputGroup.vue'
import CInputGroupText from '@/coreui/components/CInputGroupText.vue'

// ---- example code: generated verbatim from doc/layout.md; do not edit by hand ----
const example1Code = `<template>
  <CRow>
    <CCol xs>
      <CFormInput placeholder="First name" aria-label="First name" />
    </CCol>
    <CCol xs>
      <CFormInput placeholder="Last name" aria-label="Last name" />
    </CCol>
  </CRow>
</template>

<script setup>
import { CRow, CCol, CFormInput } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CRow
    CCol(xs)
      CFormInput(placeholder="First name" aria-label="First name")
    CCol(xs)
      CFormInput(placeholder="Last name" aria-label="Last name")
</template>

<script setup>
import { CRow, CCol, CFormInput } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CRow class="g-3">
    <CCol xs>
      <CFormInput placeholder="First name" aria-label="First name" />
    </CCol>
    <CCol xs>
      <CFormInput placeholder="Last name" aria-label="Last name" />
    </CCol>
  </CRow>
</template>

<script setup>
import { CRow, CCol, CFormInput } from '@coreui/vue'
<\/script>`

const example2PugCode = `<template lang="pug">
  CRow.g-3
    CCol(xs)
      CFormInput(placeholder="First name" aria-label="First name")
    CCol(xs)
      CFormInput(placeholder="Last name" aria-label="Last name")
</template>

<script setup>
import { CRow, CCol, CFormInput } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <CForm class="row g-3">
    <CCol md="6">
      <CFormLabel for="inputEmail4">Email</CFormLabel>
      <CFormInput id="inputEmail4" type="email" />
    </CCol>
    <CCol md="6">
      <CFormLabel for="inputPassword4">Password</CFormLabel>
      <CFormInput id="inputPassword4" type="password" />
    </CCol>
    <CCol xs="12">
      <CFormLabel for="inputAddress">Address</CFormLabel>
      <CFormInput id="inputAddress" placeholder="1234 Main St" />
    </CCol>
    <CCol xs="12">
      <CFormLabel for="inputAddress2">Address 2</CFormLabel>
      <CFormInput id="inputAddress2" placeholder="Apartment, studio, or floor" />
    </CCol>
    <CCol md="6">
      <CFormLabel for="inputCity">City</CFormLabel>
      <CFormInput id="inputCity" />
    </CCol>
    <CCol md="4">
      <CFormLabel for="inputState">State</CFormLabel>
      <CFormSelect id="inputState">
        <option>Choose...</option>
        <option>...</option>
      </CFormSelect>
    </CCol>
    <CCol md="2">
      <CFormLabel for="inputZip">Zip</CFormLabel>
      <CFormInput id="inputZip" />
    </CCol>
    <CCol xs="12">
      <CFormCheck id="gridCheck" type="checkbox" label="Check me out" />
    </CCol>
    <CCol xs="12">
      <CButton color="primary" type="submit">Sign in</CButton>
    </CCol>
  </CForm>
</template>

<script setup>
import { CForm, CCol, CFormLabel, CFormInput, CFormSelect, CFormCheck, CButton } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example3PugCode = `<template lang="pug">
  CForm.row.g-3
    CCol(md="6")
      CFormLabel(for="inputEmail4") Email
      CFormInput#inputEmail4(type="email")
    CCol(md="6")
      CFormLabel(for="inputPassword4") Password
      CFormInput#inputPassword4(type="password")
    CCol(xs="12")
      CFormLabel(for="inputAddress") Address
      CFormInput#inputAddress(placeholder="1234 Main St")
    CCol(xs="12")
      CFormLabel(for="inputAddress2") Address 2
      CFormInput#inputAddress2(placeholder="Apartment, studio, or floor")
    CCol(md="6")
      CFormLabel(for="inputCity") City
      CFormInput#inputCity
    CCol(md="4")
      CFormLabel(for="inputState") State
      CFormSelect#inputState
        option Choose...
        option ...
    CCol(md="2")
      CFormLabel(for="inputZip") Zip
      CFormInput#inputZip
    CCol(xs="12")
      CFormCheck#gridCheck(type="checkbox" label="Check me out")
    CCol(xs="12")
      CButton(color="primary" type="submit") Sign in
</template>

<script setup>
import { CForm, CCol, CFormLabel, CFormInput, CFormSelect, CFormCheck, CButton } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CForm>
    <CRow class="mb-3">
      <CFormLabel for="inputEmail3" class="col-sm-2 col-form-label">Email</CFormLabel>
      <CCol sm="10">
        <CFormInput id="inputEmail3" type="email" />
      </CCol>
    </CRow>
    <CRow class="mb-3">
      <CFormLabel for="inputPassword3" class="col-sm-2 col-form-label">Password</CFormLabel>
      <CCol sm="10">
        <CFormInput id="inputPassword3" type="password" />
      </CCol>
    </CRow>
    <fieldset class="row mb-3">
      <legend class="col-form-label col-sm-2 pt-0">Radios</legend>
      <CCol sm="10">
        <CFormCheck
          id="gridRadios1"
          type="radio"
          name="gridRadios"
          value="option1"
          label="First radio"
          checked
        />
        <CFormCheck
          id="gridRadios2"
          type="radio"
          name="gridRadios"
          value="option2"
          label="Second radio"
        />
        <CFormCheck
          id="gridRadios3"
          type="radio"
          name="gridRadios"
          value="option3"
          label="Third disabled radio"
          disabled
        />
      </CCol>
    </fieldset>
    <CRow class="mb-3">
      <div class="col-sm-10 offset-sm-2">
        <CFormCheck id="gridCheck1" type="checkbox" label="Example checkbox" />
      </div>
    </CRow>
    <CButton color="primary" type="submit">Sign in</CButton>
  </CForm>
</template>

<script setup>
import { CForm, CRow, CFormLabel, CCol, CFormInput, CFormCheck, CButton } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example4PugCode = `<template lang="pug">
  CForm
    CRow.mb-3
      CFormLabel.col-sm-2.col-form-label(for="inputEmail3") Email
      CCol(sm="10")
        CFormInput#inputEmail3(type="email")
    CRow.mb-3
      CFormLabel.col-sm-2.col-form-label(for="inputPassword3") Password
      CCol(sm="10")
        CFormInput#inputPassword3(type="password")
    fieldset.row.mb-3
      legend.col-form-label.col-sm-2.pt-0 Radios
      CCol(sm="10")
        CFormCheck#gridRadios1(type="radio" name="gridRadios" value="option1" label="First radio" checked)
        CFormCheck#gridRadios2(type="radio" name="gridRadios" value="option2" label="Second radio")
        CFormCheck#gridRadios3(type="radio" name="gridRadios" value="option3" label="Third disabled radio" disabled)
    CRow.mb-3
      div.col-sm-10.offset-sm-2
        CFormCheck#gridCheck1(type="checkbox" label="Example checkbox")
    CButton(color="primary" type="submit") Sign in
</template>

<script setup>
import { CForm, CRow, CFormLabel, CCol, CFormInput, CFormCheck, CButton } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CRow class="mb-3">
    <CFormLabel for="colFormLabelSm" class="col-sm-2 col-form-label col-form-label-sm"
      >Email</CFormLabel
    >
    <CCol sm="10">
      <CFormInput
        id="colFormLabelSm"
        type="email"
        class="form-control form-control-sm"
        placeholder="col-form-label-sm"
      />
    </CCol>
  </CRow>
  <CRow class="mb-3">
    <CFormLabel for="colFormLabel" class="col-sm-2 col-form-label">Email</CFormLabel>
    <CCol sm="10">
      <CFormInput id="colFormLabel" type="email" placeholder="col-form-label" />
    </CCol>
  </CRow>
  <CRow>
    <CFormLabel for="colFormLabelLg" class="col-sm-2 col-form-label col-form-label-lg"
      >Email</CFormLabel
    >
    <CCol sm="10">
      <CFormInput
        id="colFormLabelLg"
        type="email"
        class="form-control form-control-lg"
        placeholder="col-form-label-lg"
      />
    </CCol>
  </CRow>
</template>

<script setup>
import { CRow, CFormLabel, CCol, CFormInput } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example5PugCode = `<template lang="pug">
  CRow.mb-3
    CFormLabel.col-sm-2.col-form-label.col-form-label-sm(for="colFormLabelSm") Email
    CCol(sm="10")
      CFormInput#colFormLabelSm.form-control.form-control-sm(type="email" placeholder="col-form-label-sm")
  CRow.mb-3
    CFormLabel.col-sm-2.col-form-label(for="colFormLabel") Email
    CCol(sm="10")
      CFormInput#colFormLabel(type="email" placeholder="col-form-label")
  CRow
    CFormLabel.col-sm-2.col-form-label.col-form-label-lg(for="colFormLabelLg") Email
    CCol(sm="10")
      CFormInput#colFormLabelLg.form-control.form-control-lg(type="email" placeholder="col-form-label-lg")
</template>

<script setup>
import { CRow, CFormLabel, CCol, CFormInput } from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <CRow class="g-3">
    <CCol sm="7">
      <CFormInput placeholder="City" aria-label="City" />
    </CCol>
    <CCol sm>
      <CFormInput placeholder="State" aria-label="State" />
    </CCol>
    <CCol sm>
      <CFormInput placeholder="Zip" aria-label="Zip" />
    </CCol>
  </CRow>
</template>

<script setup>
import { CRow, CCol, CFormInput } from '@coreui/vue'
<\/script>`

const example6PugCode = `<template lang="pug">
  CRow.g-3
    CCol(sm="7")
      CFormInput(placeholder="City" aria-label="City")
    CCol(sm)
      CFormInput(placeholder="State" aria-label="State")
    CCol(sm)
      CFormInput(placeholder="Zip" aria-label="Zip")
</template>

<script setup>
import { CRow, CCol, CFormInput } from '@coreui/vue'
<\/script>`

const example7Code = `<template>
  <CForm class="row gy-2 gx-3 align-items-center">
    <CCol xs="auto">
      <CFormLabel class="visually-hidden" for="autoSizingInput">Name</CFormLabel>
      <CFormInput id="autoSizingInput" placeholder="Jane Doe" />
    </CCol>
    <CCol xs="auto">
      <CFormLabel class="visually-hidden" for="autoSizingInputGroup">Username</CFormLabel>
      <CInputGroup>
        <CInputGroupText>@</CInputGroupText>
        <CFormInput id="autoSizingInputGroup" placeholder="Username" />
      </CInputGroup>
    </CCol>
    <CCol xs="auto">
      <CFormLabel class="visually-hidden" for="autoSizingSelect">Preference</CFormLabel>
      <CFormSelect id="autoSizingSelect">
        <option>Choose...</option>
        <option value="1">One</option>
        <option value="2">Two</option>
        <option value="3">Three</option>
      </CFormSelect>
    </CCol>
    <CCol xs="auto">
      <CFormCheck id="autoSizingCheck" type="checkbox" label="Remember me" />
    </CCol>
    <CCol xs="auto">
      <CButton color="primary" type="submit">Submit</CButton>
    </CCol>
  </CForm>
</template>

<script setup>
import {
  CForm,
  CCol,
  CFormLabel,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CFormSelect,
  CFormCheck,
  CButton,
} from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example7PugCode = `<template lang="pug">
  CForm.row.gy-2.gx-3.align-items-center
    CCol(xs="auto")
      CFormLabel.visually-hidden(for="autoSizingInput") Name
      CFormInput#autoSizingInput(placeholder="Jane Doe")
    CCol(xs="auto")
      CFormLabel.visually-hidden(for="autoSizingInputGroup") Username
      CInputGroup
        CInputGroupText @
        CFormInput#autoSizingInputGroup(placeholder="Username")
    CCol(xs="auto")
      CFormLabel.visually-hidden(for="autoSizingSelect") Preference
      CFormSelect#autoSizingSelect
        option Choose...
        option(value="1") One
        option(value="2") Two
        option(value="3") Three
    CCol(xs="auto")
      CFormCheck#autoSizingCheck(type="checkbox" label="Remember me")
    CCol(xs="auto")
      CButton(color="primary" type="submit") Submit
</template>

<script setup>
import {
  CForm,
  CCol,
  CFormLabel,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CFormSelect,
  CFormCheck,
  CButton,
} from '@coreui/vue'
<\/script>`

const example8Code = `<template>
  <CForm class="row gx-3 gy-2 align-items-center">
    <CCol sm="3">
      <CFormLabel class="visually-hidden" for="specificSizeInputName">Name</CFormLabel>
      <CFormInput id="specificSizeInputName" placeholder="Jane Doe" />
    </CCol>
    <CCol sm="3">
      <CFormLabel class="visually-hidden" for="specificSizeInputGroupUsername">Username</CFormLabel>
      <CInputGroup>
        <CInputGroupText>@</CInputGroupText>
        <CFormInput id="specificSizeInputGroupUsername" placeholder="Username" />
      </CInputGroup>
    </CCol>
    <CCol sm="3">
      <CFormLabel class="visually-hidden" for="specificSizeSelect">Preference</CFormLabel>
      <CFormSelect id="specificSizeSelect">
        <option>Choose...</option>
        <option value="1">One</option>
        <option value="2">Two</option>
        <option value="3">Three</option>
      </CFormSelect>
    </CCol>
    <CCol xs="auto">
      <CFormCheck id="autoSizingCheck2" type="checkbox" label="Remember me" />
    </CCol>
    <CCol xs="auto">
      <CButton color="primary" type="submit">Submit</CButton>
    </CCol>
  </CForm>
</template>

<script setup>
import {
  CForm,
  CCol,
  CFormLabel,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CFormSelect,
  CFormCheck,
  CButton,
} from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example8PugCode = `<template lang="pug">
  CForm.row.gx-3.gy-2.align-items-center
    CCol(sm="3")
      CFormLabel.visually-hidden(for="specificSizeInputName") Name
      CFormInput#specificSizeInputName(placeholder="Jane Doe")
    CCol(sm="3")
      CFormLabel.visually-hidden(for="specificSizeInputGroupUsername") Username
      CInputGroup
        CInputGroupText @
        CFormInput#specificSizeInputGroupUsername(placeholder="Username")
    CCol(sm="3")
      CFormLabel.visually-hidden(for="specificSizeSelect") Preference
      CFormSelect#specificSizeSelect
        option Choose...
        option(value="1") One
        option(value="2") Two
        option(value="3") Three
    CCol(xs="auto")
      CFormCheck#autoSizingCheck2(type="checkbox" label="Remember me")
    CCol(xs="auto")
      CButton(color="primary" type="submit") Submit
</template>

<script setup>
import {
  CForm,
  CCol,
  CFormLabel,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CFormSelect,
  CFormCheck,
  CButton,
} from '@coreui/vue'
<\/script>`

const example9Code = `<template>
  <CForm class="row row-cols-lg-auto g-3 align-items-center">
    <CCol xs="12">
      <CFormLabel class="visually-hidden" for="inlineFormInputGroupUsername">Username</CFormLabel>
      <CInputGroup>
        <CInputGroupText>@</CInputGroupText>
        <CFormInput id="inlineFormInputGroupUsername" placeholder="Username" />
      </CInputGroup>
    </CCol>
    <CCol xs="12">
      <CFormLabel class="visually-hidden" for="inlineFormSelectPref">Preference</CFormLabel>
      <CFormSelect id="inlineFormSelectPref">
        <option>Choose...</option>
        <option value="1">One</option>
        <option value="2">Two</option>
        <option value="3">Three</option>
      </CFormSelect>
    </CCol>
    <CCol xs="12">
      <CFormCheck id="inlineFormCheck" type="checkbox" label="Remember me" />
    </CCol>
    <CCol xs="12">
      <CButton color="primary" type="submit">Submit</CButton>
    </CCol>
  </CForm>
</template>

<script setup>
import {
  CForm,
  CCol,
  CFormLabel,
  CInputGroup,
  CInputGroupText,
  CFormInput,
  CFormSelect,
  CFormCheck,
  CButton,
} from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example9PugCode = `<template lang="pug">
  CForm.row.row-cols-lg-auto.g-3.align-items-center
    CCol(xs="12")
      CFormLabel.visually-hidden(for="inlineFormInputGroupUsername") Username
      CInputGroup
        CInputGroupText @
        CFormInput#inlineFormInputGroupUsername(placeholder="Username")
    CCol(xs="12")
      CFormLabel.visually-hidden(for="inlineFormSelectPref") Preference
      CFormSelect#inlineFormSelectPref
        option Choose...
        option(value="1") One
        option(value="2") Two
        option(value="3") Three
    CCol(xs="12")
      CFormCheck#inlineFormCheck(type="checkbox" label="Remember me")
    CCol(xs="12")
      CButton(color="primary" type="submit") Submit
</template>

<script setup>
import {
  CForm,
  CCol,
  CFormLabel,
  CInputGroup,
  CInputGroupText,
  CFormInput,
  CFormSelect,
  CFormCheck,
  CButton,
} from '@coreui/vue'
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CContainer',
    note: '以下斷點屬性只在元件建立時讀取一次，之後變更不會更新 class。同時設定多個時會同時加上多個 container-* class；都沒設定時使用 .container。',
    props: [
      { name: 'sm', type: 'boolean', default: 'false', desc: '套用 .container-sm，寬度在 sm 斷點以上才固定、之下為 100%。' },
      { name: 'md', type: 'boolean', default: 'false', desc: '套用 .container-md，寬度在 md 斷點以上才固定、之下為 100%。' },
      { name: 'lg', type: 'boolean', default: 'false', desc: '套用 .container-lg，寬度在 lg 斷點以上才固定、之下為 100%。' },
      { name: 'xl', type: 'boolean', default: 'false', desc: '套用 .container-xl，寬度在 xl 斷點以上才固定、之下為 100%。' },
      { name: 'xxl', type: 'boolean', default: 'false', desc: '套用 .container-xxl，寬度在 xxl 斷點以上才固定、之下為 100%。' },
      { name: 'fluid', type: 'boolean', default: 'false', desc: '套用 .container-fluid，寬度在所有斷點皆為 100%。' }
    ]
  },
  {
    name: 'CRow',
    note: '斷點屬性只在元件建立時讀取一次，之後變更不會更新 class。',
    props: [
      {
        name: 'xs',
        type: '{ cols?: number | string, gutter?: number, gutterX?: number, gutterY?: number }',
        desc: '所有螢幕寬度的設定：cols 對應 .row-cols-{n}（每列欄數），gutter / gutterX / gutterY 對應 .g-{n} / .gx-{n} / .gy-{n}（欄間距，僅接受數字）。'
      },
      {
        name: 'sm',
        type: '{ cols?: number | string, gutter?: number, gutterX?: number, gutterY?: number }',
        desc: 'sm 斷點以上的設定，欄位同 xs，class 加上 -sm 後綴（例如 .row-cols-sm-2）。'
      },
      {
        name: 'md',
        type: '{ cols?: number | string, gutter?: number, gutterX?: number, gutterY?: number }',
        desc: 'md 斷點以上的設定，欄位同 xs，class 加上 -md 後綴。'
      },
      {
        name: 'lg',
        type: '{ cols?: number | string, gutter?: number, gutterX?: number, gutterY?: number }',
        desc: 'lg 斷點以上的設定，欄位同 xs，class 加上 -lg 後綴。'
      },
      {
        name: 'xl',
        type: '{ cols?: number | string, gutter?: number, gutterX?: number, gutterY?: number }',
        desc: 'xl 斷點以上的設定，欄位同 xs，class 加上 -xl 後綴。'
      },
      {
        name: 'xxl',
        type: '{ cols?: number | string, gutter?: number, gutterX?: number, gutterY?: number }',
        desc: 'xxl 斷點以上的設定，欄位同 xs，class 加上 -xxl 後綴。'
      }
    ]
  },
  {
    name: 'CCol',
    note: '斷點屬性只在元件建立時讀取一次，之後變更不會更新 class；完全沒有設定任何斷點時套用 .col。',
    props: [
      {
        name: 'xs',
        type: 'boolean | number | string | { span?: boolean | number | string, order?: number | string, offset?: number }',
        desc: '所有螢幕寬度的欄寬：true 為 .col（等寬自動）、數字或字串為 .col-{n}；傳入物件時 span 決定欄寬、order 對應 .order-{n}、offset 對應 .offset-{n}（僅接受數字）。字串若是以大括號包住的物件字面值也會被解析為物件。'
      },
      {
        name: 'sm',
        type: 'boolean | number | string | { span?: boolean | number | string, order?: number | string, offset?: number }',
        desc: 'sm 斷點以上的欄寬，格式同 xs，class 加上 -sm 後綴（例如 .col-sm-6）。'
      },
      {
        name: 'md',
        type: 'boolean | number | string | { span?: boolean | number | string, order?: number | string, offset?: number }',
        desc: 'md 斷點以上的欄寬，格式同 xs，class 加上 -md 後綴。'
      },
      {
        name: 'lg',
        type: 'boolean | number | string | { span?: boolean | number | string, order?: number | string, offset?: number }',
        desc: 'lg 斷點以上的欄寬，格式同 xs，class 加上 -lg 後綴。'
      },
      {
        name: 'xl',
        type: 'boolean | number | string | { span?: boolean | number | string, order?: number | string, offset?: number }',
        desc: 'xl 斷點以上的欄寬，格式同 xs，class 加上 -xl 後綴。'
      },
      {
        name: 'xxl',
        type: 'boolean | number | string | { span?: boolean | number | string, order?: number | string, offset?: number }',
        desc: 'xxl 斷點以上的欄寬，格式同 xs，class 加上 -xxl 後綴。'
      }
    ]
  }
]

</script>
