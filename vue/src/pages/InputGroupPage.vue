<template>
  <h2 id="basic-example">Basic example</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CInputGroup class="mb-3">
      <CInputGroupText id="basic-addon1">@</CInputGroupText>
      <CFormInput placeholder="Username" aria-label="Username" aria-describedby="basic-addon1" />
    </CInputGroup>
    <CInputGroup class="mb-3">
      <CFormInput
        placeholder="Recipient's username"
        aria-label="Recipient's username"
        aria-describedby="basic-addon2"
      />
      <CInputGroupText id="basic-addon2">@example.com</CInputGroupText>
    </CInputGroup>
    <CFormLabel for="basic-url">Your vanity URL</CFormLabel>
    <CInputGroup class="mb-3">
      <CInputGroupText id="basic-addon3">https://example.com/users/</CInputGroupText>
      <CFormInput id="basic-url" aria-describedby="basic-addon3" />
    </CInputGroup>
    <CInputGroup class="mb-3">
      <CInputGroupText>$</CInputGroupText>
      <CFormInput aria-label="Amount (to the nearest dollar)" />
      <CInputGroupText>.00</CInputGroupText>
    </CInputGroup>
    <CInputGroup class="mb-3">
      <CFormInput placeholder="Username" aria-label="Username" />
      <CInputGroupText>@</CInputGroupText>
      <CFormInput placeholder="Server" aria-label="Server" />
    </CInputGroup>
    <CInputGroup>
      <CInputGroupText>With textarea</CInputGroupText>
      <CFormTextarea aria-label="With textarea"></CFormTextarea>
    </CInputGroup>
  </TestDocCard>
  <h2 id="wrapping">Wrapping</h2>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CInputGroup class="flex-nowrap">
      <CInputGroupText id="addon-wrapping">@</CInputGroupText>
      <CFormInput placeholder="Username" aria-label="Username" aria-describedby="addon-wrapping" />
    </CInputGroup>
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CInputGroup size="sm" class="mb-3">
      <CInputGroupText id="inputGroup-sizing-sm">Small</CInputGroupText>
      <CFormInput aria-label="Sizing example input" aria-describedby="inputGroup-sizing-sm" />
    </CInputGroup>
    <CInputGroup class="mb-3">
      <CInputGroupText id="inputGroup-sizing-default">Default</CInputGroupText>
      <CFormInput aria-label="Sizing example input" aria-describedby="inputGroup-sizing-default" />
    </CInputGroup>
    <CInputGroup size="lg">
      <CInputGroupText id="inputGroup-sizing-lg">Large</CInputGroupText>
      <CFormInput aria-label="Sizing example input" aria-describedby="inputGroup-sizing-lg" />
    </CInputGroup>
  </TestDocCard>
  <h2 id="checkboxes-and-radios">Checkboxes and radios</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CInputGroup class="mb-3">
      <CInputGroupText>
        <CFormCheck type="checkbox" value="" aria-label="Checkbox for following text input" />
      </CInputGroupText>
      <CFormInput aria-label="Text input with checkbox" />
    </CInputGroup>
    <CInputGroup>
      <CInputGroupText>
        <CFormCheck type="radio" value="" aria-label="Radio button for following text input" />
      </CInputGroupText>
      <CFormInput aria-label="Text input with radio button" />
    </CInputGroup>
  </TestDocCard>
  <h2 id="multiple-inputs">Multiple inputs</h2>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CInputGroup>
      <CInputGroupText>First and last name</CInputGroupText>
      <CFormInput aria-label="First name" />
      <CFormInput aria-label="Last name" />
    </CInputGroup>
  </TestDocCard>
  <h2 id="multiple-addons">Multiple addons</h2>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CInputGroup class="mb-3">
      <CInputGroupText>$</CInputGroupText>
      <CInputGroupText>0.00</CInputGroupText>
      <CFormInput aria-label="Dollar amount (with dot and two decimal places)" />
    </CInputGroup>
    <CInputGroup>
      <CFormInput aria-label="Dollar amount (with dot and two decimal places)" />
      <CInputGroupText>$</CInputGroupText>
      <CInputGroupText>0.00</CInputGroupText>
    </CInputGroup>
  </TestDocCard>
  <h2 id="button-addons">Button addons</h2>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CInputGroup class="mb-3">
      <CButton id="button-addon1" type="button" color="secondary" variant="outline">Button</CButton>
      <CFormInput
        placeholder=""
        aria-label="Example text with button addon"
        aria-describedby="button-addon1"
      />
    </CInputGroup>
    <CInputGroup class="mb-3">
      <CFormInput
        placeholder="Recipient's username"
        aria-label="Recipient's username"
        aria-describedby="button-addon2"
      />
      <CButton id="button-addon2" type="button" color="secondary" variant="outline">Button</CButton>
    </CInputGroup>
    <CInputGroup class="mb-3">
      <CButton type="button" color="secondary" variant="outline">Button</CButton>
      <CButton type="button" color="secondary" variant="outline">Button</CButton>
      <CFormInput placeholder="" aria-label="Example text with two button addons" />
    </CInputGroup>
    <CInputGroup>
      <CFormInput
        placeholder="Recipient's username"
        aria-label="Recipient's username with two button addons"
      />
      <CButton type="button" color="secondary" variant="outline">Button</CButton>
      <CButton type="button" color="secondary" variant="outline">Button</CButton>
    </CInputGroup>
  </TestDocCard>
  <h2 id="buttons-with-dropdowns">Buttons with dropdowns</h2>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <CInputGroup class="mb-3">
      <CDropdown variant="input-group">
        <CDropdownToggle color="secondary" variant="outline">Dropdown</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem href="#">Action</CDropdownItem>
          <CDropdownItem href="#">Another action</CDropdownItem>
          <CDropdownItem href="#">Something else here</CDropdownItem>
          <CDropdownDivider />
          <CDropdownItem href="#">Separated link</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
      <CFormInput aria-label="Text input with dropdown button" />
    </CInputGroup>
    <CInputGroup class="mb-3">
      <CFormInput aria-label="Text input with dropdown button" />
      <CDropdown alignment="end" variant="input-group">
        <CDropdownToggle color="secondary" variant="outline">Dropdown</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem href="#">Action</CDropdownItem>
          <CDropdownItem href="#">Another action</CDropdownItem>
          <CDropdownItem href="#">Something else here</CDropdownItem>
          <CDropdownDivider />
          <CDropdownItem href="#">Separated link</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
    </CInputGroup>
    <CInputGroup>
      <CDropdown variant="input-group">
        <CDropdownToggle color="secondary" variant="outline">Dropdown</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem href="#">Action</CDropdownItem>
          <CDropdownItem href="#">Another action</CDropdownItem>
          <CDropdownItem href="#">Something else here</CDropdownItem>
          <CDropdownDivider />
          <CDropdownItem href="#">Separated link</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
      <CFormInput aria-label="Text input with 2 dropdown buttons" />
      <CDropdown alignment="end" variant="input-group">
        <CDropdownToggle color="secondary" variant="outline">Dropdown</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem href="#">Action</CDropdownItem>
          <CDropdownItem href="#">Another action</CDropdownItem>
          <CDropdownItem href="#">Something else here</CDropdownItem>
          <CDropdownDivider />
          <CDropdownItem href="#">Separated link</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
    </CInputGroup>
  </TestDocCard>
  <h2 id="segmented-buttons">Segmented buttons</h2>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <CInputGroup class="mb-3">
      <CDropdown variant="input-group">
        <CButton type="button" color="secondary" variant="outline">Action</CButton>
        <CDropdownToggle color="secondary" variant="outline" split />
        <CDropdownMenu>
          <CDropdownItem href="#">Action</CDropdownItem>
          <CDropdownItem href="#">Another action</CDropdownItem>
          <CDropdownItem href="#">Something else here</CDropdownItem>
          <CDropdownDivider />
          <CDropdownItem href="#">Separated link</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
      <CFormInput aria-label="Text input with segmented dropdown button" />
    </CInputGroup>
    <CInputGroup>
      <CFormInput aria-label="Text input with segmented dropdown button" />
      <CDropdown alignment="end" variant="input-group">
        <CButton type="button" color="secondary" variant="outline">Action</CButton>
        <CDropdownToggle color="secondary" variant="outline" split />
        <CDropdownMenu>
          <CDropdownItem href="#">Action</CDropdownItem>
          <CDropdownItem href="#">Another action</CDropdownItem>
          <CDropdownItem href="#">Something else here</CDropdownItem>
          <CDropdownDivider />
          <CDropdownItem href="#">Separated link</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
    </CInputGroup>
  </TestDocCard>
  <h2 id="custom-forms">Custom forms</h2>
  <h3 id="custom-select">Custom select</h3>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <CInputGroup class="mb-3">
      <CInputGroupText as="label" for="inputGroupSelect01">Options</CInputGroupText>
      <CFormSelect id="inputGroupSelect01">
        <option>Choose...</option>
        <option value="1">One</option>
        <option value="2">Two</option>
        <option value="3">Three</option>
      </CFormSelect>
    </CInputGroup>
    <CInputGroup class="mb-3">
      <CFormSelect id="inputGroupSelect02">
        <option>Choose...</option>
        <option value="1">One</option>
        <option value="2">Two</option>
        <option value="3">Three</option>
      </CFormSelect>
      <CInputGroupText as="label" for="inputGroupSelect02">Options</CInputGroupText>
    </CInputGroup>
    <CInputGroup class="mb-3">
      <CButton type="button" color="secondary" variant="outline">Button</CButton>
      <CFormSelect id="inputGroupSelect03" aria-label="Example select with button addon">
        <option>Choose...</option>
        <option value="1">One</option>
        <option value="2">Two</option>
        <option value="3">Three</option>
      </CFormSelect>
    </CInputGroup>
    <CInputGroup>
      <CFormSelect id="inputGroupSelect04" aria-label="Example select with button addon">
        <option>Choose...</option>
        <option value="1">One</option>
        <option value="2">Two</option>
        <option value="3">Three</option>
      </CFormSelect>
      <CButton type="button" color="secondary" variant="outline">Button</CButton>
    </CInputGroup>
  </TestDocCard>
  <h3 id="custom-file-input">Custom file input</h3>
  <TestDocCard :code="example11Code" :pug-code="example11PugCode">
    <CInputGroup class="mb-3">
      <CInputGroupText as="label" for="inputGroupFile01">Upload</CInputGroupText>
      <CFormInput id="inputGroupFile01" type="file" />
    </CInputGroup>
    <CInputGroup class="mb-3">
      <CFormInput id="inputGroupFile02" type="file" />
      <CInputGroupText as="label" for="inputGroupFile02">Upload</CInputGroupText>
    </CInputGroup>
    <CInputGroup class="mb-3">
      <CButton id="inputGroupFileAddon03" type="button" color="secondary" variant="outline"
        >Button</CButton
      >
      <CFormInput
        id="inputGroupFile03"
        type="file"
        aria-describedby="inputGroupFileAddon03"
        aria-label="Upload"
      />
    </CInputGroup>
    <CInputGroup>
      <CFormInput
        id="inputGroupFile04"
        type="file"
        aria-describedby="inputGroupFileAddon04"
        aria-label="Upload"
      />
      <CButton id="inputGroupFileAddon04" type="button" color="secondary" variant="outline"
        >Button</CButton
      >
    </CInputGroup>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CInputGroup from '@/coreui/components/CInputGroup.vue'
import CInputGroupText from '@/coreui/components/CInputGroupText.vue'
import CFormInput from '@/coreui/components/CFormInput.vue'
import CFormLabel from '@/coreui/components/CFormLabel.vue'
import CFormTextarea from '@/coreui/components/CFormTextarea.vue'
import CFormCheck from '@/coreui/components/CFormCheck.vue'
import CButton from '@/coreui/components/CButton.vue'
import CDropdown from '@/coreui/components/CDropdown.vue'
import CDropdownToggle from '@/coreui/components/CDropdownToggle.vue'
import CDropdownMenu from '@/coreui/components/CDropdownMenu.vue'
import CDropdownItem from '@/coreui/components/CDropdownItem.vue'
import CDropdownDivider from '@/coreui/components/CDropdownDivider.vue'
import CFormSelect from '@/coreui/components/CFormSelect.vue'

// ---- example code: generated verbatim from doc/input-group.md; do not edit by hand ----
const example1Code = `<template>
  <CInputGroup class="mb-3">
    <CInputGroupText id="basic-addon1">@</CInputGroupText>
    <CFormInput placeholder="Username" aria-label="Username" aria-describedby="basic-addon1" />
  </CInputGroup>
  <CInputGroup class="mb-3">
    <CFormInput
      placeholder="Recipient's username"
      aria-label="Recipient's username"
      aria-describedby="basic-addon2"
    />
    <CInputGroupText id="basic-addon2">@example.com</CInputGroupText>
  </CInputGroup>
  <CFormLabel for="basic-url">Your vanity URL</CFormLabel>
  <CInputGroup class="mb-3">
    <CInputGroupText id="basic-addon3">https://example.com/users/</CInputGroupText>
    <CFormInput id="basic-url" aria-describedby="basic-addon3" />
  </CInputGroup>
  <CInputGroup class="mb-3">
    <CInputGroupText>$</CInputGroupText>
    <CFormInput aria-label="Amount (to the nearest dollar)" />
    <CInputGroupText>.00</CInputGroupText>
  </CInputGroup>
  <CInputGroup class="mb-3">
    <CFormInput placeholder="Username" aria-label="Username" />
    <CInputGroupText>@</CInputGroupText>
    <CFormInput placeholder="Server" aria-label="Server" />
  </CInputGroup>
  <CInputGroup>
    <CInputGroupText>With textarea</CInputGroupText>
    <CFormTextarea aria-label="With textarea"></CFormTextarea>
  </CInputGroup>
</template>

<script setup>
import { CInputGroup, CInputGroupText, CFormInput, CFormLabel, CFormTextarea } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CInputGroup.mb-3
    CInputGroupText#basic-addon1
      | @
    CFormInput(placeholder="Username" aria-label="Username" aria-describedby="basic-addon1")
  CInputGroup.mb-3
    CFormInput(
      placeholder="Recipient's username"
      aria-label="Recipient's username"
      aria-describedby="basic-addon2"
    )
    CInputGroupText#basic-addon2
      | @example.com
  CFormLabel(for="basic-url") Your vanity URL
  CInputGroup.mb-3
    CInputGroupText#basic-addon3 https://example.com/users/
    CFormInput#basic-url(aria-describedby="basic-addon3")
  CInputGroup.mb-3
    CInputGroupText $
    CFormInput(aria-label="Amount (to the nearest dollar)")
    CInputGroupText
      | .00
  CInputGroup.mb-3
    CFormInput(placeholder="Username" aria-label="Username")
    CInputGroupText
      | @
    CFormInput(placeholder="Server" aria-label="Server")
  CInputGroup
    CInputGroupText With textarea
    CFormTextarea(aria-label="With textarea")
</template>

<script setup>
import { CInputGroup, CInputGroupText, CFormInput, CFormLabel, CFormTextarea } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CInputGroup class="flex-nowrap">
    <CInputGroupText id="addon-wrapping">@</CInputGroupText>
    <CFormInput placeholder="Username" aria-label="Username" aria-describedby="addon-wrapping" />
  </CInputGroup>
</template>

<script setup>
import { CInputGroup, CInputGroupText, CFormInput } from '@coreui/vue'
<\/script>`

const example2PugCode = `<template lang="pug">
  CInputGroup.flex-nowrap
    CInputGroupText#addon-wrapping
      | @
    CFormInput(placeholder="Username" aria-label="Username" aria-describedby="addon-wrapping")
</template>

<script setup>
import { CInputGroup, CInputGroupText, CFormInput } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <CInputGroup size="sm" class="mb-3">
    <CInputGroupText id="inputGroup-sizing-sm">Small</CInputGroupText>
    <CFormInput aria-label="Sizing example input" aria-describedby="inputGroup-sizing-sm" />
  </CInputGroup>
  <CInputGroup class="mb-3">
    <CInputGroupText id="inputGroup-sizing-default">Default</CInputGroupText>
    <CFormInput aria-label="Sizing example input" aria-describedby="inputGroup-sizing-default" />
  </CInputGroup>
  <CInputGroup size="lg">
    <CInputGroupText id="inputGroup-sizing-lg">Large</CInputGroupText>
    <CFormInput aria-label="Sizing example input" aria-describedby="inputGroup-sizing-lg" />
  </CInputGroup>
</template>

<script setup>
import { CInputGroup, CInputGroupText, CFormInput } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  CInputGroup.mb-3(size="sm")
    CInputGroupText#inputGroup-sizing-sm Small
    CFormInput(aria-label="Sizing example input" aria-describedby="inputGroup-sizing-sm")
  CInputGroup.mb-3
    CInputGroupText#inputGroup-sizing-default Default
    CFormInput(aria-label="Sizing example input" aria-describedby="inputGroup-sizing-default")
  CInputGroup(size="lg")
    CInputGroupText#inputGroup-sizing-lg Large
    CFormInput(aria-label="Sizing example input" aria-describedby="inputGroup-sizing-lg")
</template>

<script setup>
import { CInputGroup, CInputGroupText, CFormInput } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CInputGroup class="mb-3">
    <CInputGroupText>
      <CFormCheck type="checkbox" value="" aria-label="Checkbox for following text input" />
    </CInputGroupText>
    <CFormInput aria-label="Text input with checkbox" />
  </CInputGroup>
  <CInputGroup>
    <CInputGroupText>
      <CFormCheck type="radio" value="" aria-label="Radio button for following text input" />
    </CInputGroupText>
    <CFormInput aria-label="Text input with radio button" />
  </CInputGroup>
</template>

<script setup>
import { CInputGroup, CInputGroupText, CFormCheck, CFormInput } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  CInputGroup.mb-3
    CInputGroupText
      CFormCheck(type="checkbox" value="" aria-label="Checkbox for following text input")
    CFormInput(aria-label="Text input with checkbox")
  CInputGroup
    CInputGroupText
      CFormCheck(type="radio" value="" aria-label="Radio button for following text input")
    CFormInput(aria-label="Text input with radio button")
</template>

<script setup>
import { CInputGroup, CInputGroupText, CFormCheck, CFormInput } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CInputGroup>
    <CInputGroupText>First and last name</CInputGroupText>
    <CFormInput aria-label="First name" />
    <CFormInput aria-label="Last name" />
  </CInputGroup>
</template>

<script setup>
import { CInputGroup, CInputGroupText, CFormInput } from '@coreui/vue'
<\/script>`

const example5PugCode = `<template lang="pug">
  CInputGroup
    CInputGroupText First and last name
    CFormInput(aria-label="First name")
    CFormInput(aria-label="Last name")
</template>

<script setup>
import { CInputGroup, CInputGroupText, CFormInput } from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <CInputGroup class="mb-3">
    <CInputGroupText>$</CInputGroupText>
    <CInputGroupText>0.00</CInputGroupText>
    <CFormInput aria-label="Dollar amount (with dot and two decimal places)" />
  </CInputGroup>
  <CInputGroup>
    <CFormInput aria-label="Dollar amount (with dot and two decimal places)" />
    <CInputGroupText>$</CInputGroupText>
    <CInputGroupText>0.00</CInputGroupText>
  </CInputGroup>
</template>

<script setup>
import { CInputGroup, CInputGroupText, CFormInput } from '@coreui/vue'
<\/script>`

const example6PugCode = `<template lang="pug">
  CInputGroup.mb-3
    CInputGroupText $
    CInputGroupText 0.00
    CFormInput(aria-label="Dollar amount (with dot and two decimal places)")
  CInputGroup
    CFormInput(aria-label="Dollar amount (with dot and two decimal places)")
    CInputGroupText $
    CInputGroupText 0.00
</template>

<script setup>
import { CInputGroup, CInputGroupText, CFormInput } from '@coreui/vue'
<\/script>`

const example7Code = `<template>
  <CInputGroup class="mb-3">
    <CButton id="button-addon1" type="button" color="secondary" variant="outline">Button</CButton>
    <CFormInput
      placeholder=""
      aria-label="Example text with button addon"
      aria-describedby="button-addon1"
    />
  </CInputGroup>
  <CInputGroup class="mb-3">
    <CFormInput
      placeholder="Recipient's username"
      aria-label="Recipient's username"
      aria-describedby="button-addon2"
    />
    <CButton id="button-addon2" type="button" color="secondary" variant="outline">Button</CButton>
  </CInputGroup>
  <CInputGroup class="mb-3">
    <CButton type="button" color="secondary" variant="outline">Button</CButton>
    <CButton type="button" color="secondary" variant="outline">Button</CButton>
    <CFormInput placeholder="" aria-label="Example text with two button addons" />
  </CInputGroup>
  <CInputGroup>
    <CFormInput
      placeholder="Recipient's username"
      aria-label="Recipient's username with two button addons"
    />
    <CButton type="button" color="secondary" variant="outline">Button</CButton>
    <CButton type="button" color="secondary" variant="outline">Button</CButton>
  </CInputGroup>
</template>

<script setup>
import { CInputGroup, CButton, CFormInput } from '@coreui/vue'
<\/script>`

const example7PugCode = `<template lang="pug">
  CInputGroup.mb-3
    CButton#button-addon1(type="button" color="secondary" variant="outline") Button
    CFormInput(
      placeholder=""
      aria-label="Example text with button addon"
      aria-describedby="button-addon1"
    )
  CInputGroup.mb-3
    CFormInput(
      placeholder="Recipient's username"
      aria-label="Recipient's username"
      aria-describedby="button-addon2"
    )
    CButton#button-addon2(type="button" color="secondary" variant="outline") Button
  CInputGroup.mb-3
    CButton(type="button" color="secondary" variant="outline") Button
    CButton(type="button" color="secondary" variant="outline") Button
    CFormInput(placeholder="" aria-label="Example text with two button addons")
  CInputGroup
    CFormInput(
      placeholder="Recipient's username"
      aria-label="Recipient's username with two button addons"
    )
    CButton(type="button" color="secondary" variant="outline") Button
    CButton(type="button" color="secondary" variant="outline") Button
</template>

<script setup>
import { CInputGroup, CButton, CFormInput } from '@coreui/vue'
<\/script>`

const example8Code = `<template>
  <CInputGroup class="mb-3">
    <CDropdown variant="input-group">
      <CDropdownToggle color="secondary" variant="outline">Dropdown</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
    <CFormInput aria-label="Text input with dropdown button" />
  </CInputGroup>
  <CInputGroup class="mb-3">
    <CFormInput aria-label="Text input with dropdown button" />
    <CDropdown alignment="end" variant="input-group">
      <CDropdownToggle color="secondary" variant="outline">Dropdown</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </CInputGroup>
  <CInputGroup>
    <CDropdown variant="input-group">
      <CDropdownToggle color="secondary" variant="outline">Dropdown</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
    <CFormInput aria-label="Text input with 2 dropdown buttons" />
    <CDropdown alignment="end" variant="input-group">
      <CDropdownToggle color="secondary" variant="outline">Dropdown</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </CInputGroup>
</template>

<script setup>
import {
  CInputGroup,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CFormInput,
} from '@coreui/vue'
<\/script>`

const example8PugCode = `<template lang="pug">
  CInputGroup.mb-3
    CDropdown(variant="input-group")
      CDropdownToggle(color="secondary" variant="outline") Dropdown
      CDropdownMenu
        CDropdownItem(href="#") Action
        CDropdownItem(href="#") Another action
        CDropdownItem(href="#") Something else here
        CDropdownDivider
        CDropdownItem(href="#") Separated link
    CFormInput(aria-label="Text input with dropdown button")
  CInputGroup.mb-3
    CFormInput(aria-label="Text input with dropdown button")
    CDropdown(alignment="end" variant="input-group")
      CDropdownToggle(color="secondary" variant="outline") Dropdown
      CDropdownMenu
        CDropdownItem(href="#") Action
        CDropdownItem(href="#") Another action
        CDropdownItem(href="#") Something else here
        CDropdownDivider
        CDropdownItem(href="#") Separated link
  CInputGroup
    CDropdown(variant="input-group")
      CDropdownToggle(color="secondary" variant="outline") Dropdown
      CDropdownMenu
        CDropdownItem(href="#") Action
        CDropdownItem(href="#") Another action
        CDropdownItem(href="#") Something else here
        CDropdownDivider
        CDropdownItem(href="#") Separated link
    CFormInput(aria-label="Text input with 2 dropdown buttons")
    CDropdown(alignment="end" variant="input-group")
      CDropdownToggle(color="secondary" variant="outline") Dropdown
      CDropdownMenu
        CDropdownItem(href="#") Action
        CDropdownItem(href="#") Another action
        CDropdownItem(href="#") Something else here
        CDropdownDivider
        CDropdownItem(href="#") Separated link
</template>

<script setup>
import {
  CInputGroup,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CFormInput,
} from '@coreui/vue'
<\/script>`

const example9Code = `<template>
  <CInputGroup class="mb-3">
    <CDropdown variant="input-group">
      <CButton type="button" color="secondary" variant="outline">Action</CButton>
      <CDropdownToggle color="secondary" variant="outline" split />
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
    <CFormInput aria-label="Text input with segmented dropdown button" />
  </CInputGroup>
  <CInputGroup>
    <CFormInput aria-label="Text input with segmented dropdown button" />
    <CDropdown alignment="end" variant="input-group">
      <CButton type="button" color="secondary" variant="outline">Action</CButton>
      <CDropdownToggle color="secondary" variant="outline" split />
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </CInputGroup>
</template>

<script setup>
import {
  CInputGroup,
  CDropdown,
  CButton,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CFormInput,
} from '@coreui/vue'
<\/script>`

const example9PugCode = `<template lang="pug">
  CInputGroup.mb-3
    CDropdown(variant="input-group")
      CButton(type="button" color="secondary" variant="outline") Action
      CDropdownToggle(color="secondary" variant="outline" split)
      CDropdownMenu
        CDropdownItem(href="#") Action
        CDropdownItem(href="#") Another action
        CDropdownItem(href="#") Something else here
        CDropdownDivider
        CDropdownItem(href="#") Separated link
    CFormInput(aria-label="Text input with segmented dropdown button")
  CInputGroup
    CFormInput(aria-label="Text input with segmented dropdown button")
    CDropdown(alignment="end" variant="input-group")
      CButton(type="button" color="secondary" variant="outline") Action
      CDropdownToggle(color="secondary" variant="outline" split)
      CDropdownMenu
        CDropdownItem(href="#") Action
        CDropdownItem(href="#") Another action
        CDropdownItem(href="#") Something else here
        CDropdownDivider
        CDropdownItem(href="#") Separated link
</template>

<script setup>
import {
  CInputGroup,
  CDropdown,
  CButton,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CFormInput,
} from '@coreui/vue'
<\/script>`

const example10Code = `<template>
  <CInputGroup class="mb-3">
    <CInputGroupText as="label" for="inputGroupSelect01">Options</CInputGroupText>
    <CFormSelect id="inputGroupSelect01">
      <option>Choose...</option>
      <option value="1">One</option>
      <option value="2">Two</option>
      <option value="3">Three</option>
    </CFormSelect>
  </CInputGroup>
  <CInputGroup class="mb-3">
    <CFormSelect id="inputGroupSelect02">
      <option>Choose...</option>
      <option value="1">One</option>
      <option value="2">Two</option>
      <option value="3">Three</option>
    </CFormSelect>
    <CInputGroupText as="label" for="inputGroupSelect02">Options</CInputGroupText>
  </CInputGroup>
  <CInputGroup class="mb-3">
    <CButton type="button" color="secondary" variant="outline">Button</CButton>
    <CFormSelect id="inputGroupSelect03" aria-label="Example select with button addon">
      <option>Choose...</option>
      <option value="1">One</option>
      <option value="2">Two</option>
      <option value="3">Three</option>
    </CFormSelect>
  </CInputGroup>
  <CInputGroup>
    <CFormSelect id="inputGroupSelect04" aria-label="Example select with button addon">
      <option>Choose...</option>
      <option value="1">One</option>
      <option value="2">Two</option>
      <option value="3">Three</option>
    </CFormSelect>
    <CButton type="button" color="secondary" variant="outline">Button</CButton>
  </CInputGroup>
</template>

<script setup>
import { CInputGroup, CInputGroupText, CFormSelect, CButton } from '@coreui/vue'
<\/script>`

const example10PugCode = `<template lang="pug">
  CInputGroup.mb-3
    CInputGroupText(as="label" for="inputGroupSelect01") Options
    CFormSelect#inputGroupSelect01
      option Choose...
      option(value="1") One
      option(value="2") Two
      option(value="3") Three
  CInputGroup.mb-3
    CFormSelect#inputGroupSelect02
      option Choose...
      option(value="1") One
      option(value="2") Two
      option(value="3") Three
    CInputGroupText(as="label" for="inputGroupSelect02") Options
  CInputGroup.mb-3
    CButton(type="button" color="secondary" variant="outline") Button
    CFormSelect#inputGroupSelect03(aria-label="Example select with button addon")
      option Choose...
      option(value="1") One
      option(value="2") Two
      option(value="3") Three
  CInputGroup
    CFormSelect#inputGroupSelect04(aria-label="Example select with button addon")
      option Choose...
      option(value="1") One
      option(value="2") Two
      option(value="3") Three
    CButton(type="button" color="secondary" variant="outline") Button
</template>

<script setup>
import { CInputGroup, CInputGroupText, CFormSelect, CButton } from '@coreui/vue'
<\/script>`

const example11Code = `<template>
  <CInputGroup class="mb-3">
    <CInputGroupText as="label" for="inputGroupFile01">Upload</CInputGroupText>
    <CFormInput id="inputGroupFile01" type="file" />
  </CInputGroup>
  <CInputGroup class="mb-3">
    <CFormInput id="inputGroupFile02" type="file" />
    <CInputGroupText as="label" for="inputGroupFile02">Upload</CInputGroupText>
  </CInputGroup>
  <CInputGroup class="mb-3">
    <CButton id="inputGroupFileAddon03" type="button" color="secondary" variant="outline"
      >Button</CButton
    >
    <CFormInput
      id="inputGroupFile03"
      type="file"
      aria-describedby="inputGroupFileAddon03"
      aria-label="Upload"
    />
  </CInputGroup>
  <CInputGroup>
    <CFormInput
      id="inputGroupFile04"
      type="file"
      aria-describedby="inputGroupFileAddon04"
      aria-label="Upload"
    />
    <CButton id="inputGroupFileAddon04" type="button" color="secondary" variant="outline"
      >Button</CButton
    >
  </CInputGroup>
</template>

<script setup>
import { CInputGroup, CInputGroupText, CFormInput, CButton } from '@coreui/vue'
<\/script>`

const example11PugCode = `<template lang="pug">
  CInputGroup.mb-3
    CInputGroupText(as="label" for="inputGroupFile01") Upload
    CFormInput#inputGroupFile01(type="file")
  CInputGroup.mb-3
    CFormInput#inputGroupFile02(type="file")
    CInputGroupText(as="label" for="inputGroupFile02") Upload
  CInputGroup.mb-3
    CButton#inputGroupFileAddon03(type="button" color="secondary" variant="outline") Button
    CFormInput#inputGroupFile03(
      type="file"
      aria-describedby="inputGroupFileAddon03"
      aria-label="Upload"
    )
  CInputGroup
    CFormInput#inputGroupFile04(
      type="file"
      aria-describedby="inputGroupFileAddon04"
      aria-label="Upload"
    )
    CButton#inputGroupFileAddon04(type="button" color="secondary" variant="outline") Button
</template>

<script setup>
import { CInputGroup, CInputGroupText, CFormInput, CButton } from '@coreui/vue'
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CInputGroup',
    props: [ { name: 'size', type: "'sm' | 'lg'", desc: '輸入群組尺寸，套用 input-group-{size} class。' } ]
  },
  {
    name: 'CInputGroupText',
    props: [ { name: 'as', type: 'string', default: "'span'", desc: '渲染的 HTML 標籤。' } ]
  }
]

</script>
