<template>
  <h2 id="basic-example">Basic example</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CButtonGroup role="group" aria-label="Basic example">
      <CButton color="primary">Left</CButton>
      <CButton color="primary">Middle</CButton>
      <CButton color="primary">Right</CButton>
    </CButtonGroup>
  </TestDocCard>
  <h5 id="ensure-the-correct-role-and-provide-a-label">Ensure the correct `role` and provide a label</h5>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CButtonGroup>
      <CButton href="#" color="primary" active>Active link</CButton>
      <CButton href="#" color="primary">Link</CButton>
      <CButton href="#" color="primary">Link</CButton>
    </CButtonGroup>
  </TestDocCard>
  <h2 id="mixed-styles">Mixed styles</h2>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CButtonGroup role="group" aria-label="Basic mixed styles example">
      <CButton color="danger">Left</CButton>
      <CButton color="warning">Middle</CButton>
      <CButton color="success">Right</CButton>
    </CButtonGroup>
  </TestDocCard>
  <h2 id="outlined-styles">Outlined styles</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CButtonGroup role="group" aria-label="Basic outlined example">
      <CButton color="primary" variant="outline">Left</CButton>
      <CButton color="primary" variant="outline">Middle</CButton>
      <CButton color="primary" variant="outline">Right</CButton>
    </CButtonGroup>
  </TestDocCard>
  <h2 id="checkbox-and-radio-button-groups">Checkbox and radio button groups</h2>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CButtonGroup role="group" aria-label="Basic checkbox toggle button group">
      <CFormCheck
        id="btncheck1"
        :button="{ color: 'primary', variant: 'outline' }"
        autocomplete="off"
        label="Checkbox 1"
      />
      <CFormCheck
        id="btncheck2"
        :button="{ color: 'primary', variant: 'outline' }"
        autocomplete="off"
        label="Checkbox 2"
      />
      <CFormCheck
        id="btncheck3"
        :button="{ color: 'primary', variant: 'outline' }"
        autocomplete="off"
        label="Checkbox 3"
      />
    </CButtonGroup>
  </TestDocCard>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CButtonGroup role="group" aria-label="Basic checkbox toggle button group">
      <CFormCheck
        id="btnradio1"
        type="radio"
        :button="{ color: 'primary', variant: 'outline' }"
        name="btnradio"
        autocomplete="off"
        label="Radio 1"
        checked
      />
      <CFormCheck
        id="btnradio2"
        type="radio"
        :button="{ color: 'primary', variant: 'outline' }"
        name="btnradio"
        autocomplete="off"
        label="Radio 2"
      />
      <CFormCheck
        id="btnradio3"
        type="radio"
        :button="{ color: 'primary', variant: 'outline' }"
        name="btnradio"
        autocomplete="off"
        label="Radio 3"
      />
    </CButtonGroup>
  </TestDocCard>
  <h2 id="button-toolbar">Button toolbar</h2>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CButtonToolbar role="toolbar" aria-label="Toolbar with button groups">
      <CButtonGroup class="me-2" role="group" aria-label="First group">
        <CButton color="primary">1</CButton>
        <CButton color="primary">2</CButton>
        <CButton color="primary">3</CButton>
        <CButton color="primary">4</CButton>
      </CButtonGroup>
      <CButtonGroup class="me-2" role="group" aria-label="Second group">
        <CButton color="secondary">5</CButton>
        <CButton color="secondary">6</CButton>
        <CButton color="secondary">7</CButton>
      </CButtonGroup>
      <CButtonGroup class="me-2" role="group" aria-label="Third group">
        <CButton color="info">8</CButton>
      </CButtonGroup>
    </CButtonToolbar>
  </TestDocCard>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <CButtonToolbar class="mb-3" role="toolbar" aria-label="Toolbar with button groups">
      <CButtonGroup class="me-2" role="group" aria-label="First group">
        <CButton color="secondary" variant="outline">1</CButton>
        <CButton color="secondary" variant="outline">2</CButton>
        <CButton color="secondary" variant="outline">3</CButton>
        <CButton color="secondary" variant="outline">4</CButton>
      </CButtonGroup>
      <CInputGroup>
        <CInputGroupText>@</CInputGroupText>
        <CFormInput
          placeholder="Input group example"
          aria-label="Input group example"
          aria-describedby="btnGroupAddon"
        />
      </CInputGroup>
    </CButtonToolbar>
    <CButtonToolbar
      class="justify-content-between"
      role="group"
      aria-label="Toolbar with button groups"
    >
      <CButtonGroup class="me-2" role="group" aria-label="First group">
        <CButton color="secondary" variant="outline">1</CButton>
        <CButton color="secondary" variant="outline">2</CButton>
        <CButton color="secondary" variant="outline">3</CButton>
        <CButton color="secondary" variant="outline">4</CButton>
      </CButtonGroup>
      <CInputGroup>
        <CInputGroupText>@</CInputGroupText>
        <CFormInput
          placeholder="Input group example"
          aria-label="Input group example"
          aria-describedby="btnGroupAddon"
        />
      </CInputGroup>
    </CButtonToolbar>
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <CButtonGroup size="lg" role="group" aria-label="Large button group">
      <CButton color="primary" variant="outline">Left</CButton>
      <CButton color="primary" variant="outline">Middle</CButton>
      <CButton color="primary" variant="outline">Right</CButton>
    </CButtonGroup>
    <br />
    <CButtonGroup role="group" aria-label="Default button group">
      <CButton color="primary" variant="outline">Left</CButton>
      <CButton color="primary" variant="outline">Middle</CButton>
      <CButton color="primary" variant="outline">Right</CButton>
    </CButtonGroup>
    <br />
    <CButtonGroup size="sm" role="group" aria-label="Small button group">
      <CButton color="primary" variant="outline">Left</CButton>
      <CButton color="primary" variant="outline">Middle</CButton>
      <CButton color="primary" variant="outline">Right</CButton>
    </CButtonGroup>
  </TestDocCard>
  <h2 id="nesting">Nesting</h2>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <CButtonGroup role="group" aria-label="Button group with nested dropdown">
      <CButton color="primary">1</CButton>
      <CButton color="primary">2</CButton>
      <CDropdown variant="btn-group">
        <CDropdownToggle color="primary">Dropdown</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem href="#">Action</CDropdownItem>
          <CDropdownItem href="#">Another action</CDropdownItem>
          <CDropdownItem href="#">Something else here</CDropdownItem>
          <CDropdownDivider />
          <CDropdownItem href="#">Separated link</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
    </CButtonGroup>
  </TestDocCard>
  <h2 id="vertical-variation">Vertical variation</h2>
  <TestDocCard :code="example11Code" :pug-code="example11PugCode">
    <CButtonGroup vertical role="group" aria-label="Vertical button group">
      <CButton color="primary">Button</CButton>
      <CButton color="primary">Button</CButton>
      <CButton color="primary">Button</CButton>
      <CButton color="primary">Button</CButton>
      <CButton color="primary">Button</CButton>
      <CButton color="primary">Button</CButton>
      <CButton color="primary">Button</CButton>
    </CButtonGroup>
  </TestDocCard>
  <TestDocCard :code="example12Code" :pug-code="example12PugCode">
    <CButtonGroup vertical role="group" aria-label="Vertical button group">
      <CButton color="primary">Button</CButton>
      <CButton color="primary">Button</CButton>
      <CDropdown variant="btn-group">
        <CDropdownToggle color="primary">Dropdown</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem href="#">Action</CDropdownItem>
          <CDropdownItem href="#">Another action</CDropdownItem>
          <CDropdownItem href="#">Something else here</CDropdownItem>
          <CDropdownDivider />
          <CDropdownItem href="#">Separated link</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
      <CButton color="primary">Button</CButton>
      <CButton color="primary">Button</CButton>
      <CDropdown variant="btn-group">
        <CDropdownToggle color="primary">Dropdown</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem href="#">Action</CDropdownItem>
          <CDropdownItem href="#">Another action</CDropdownItem>
          <CDropdownItem href="#">Something else here</CDropdownItem>
          <CDropdownDivider />
          <CDropdownItem href="#">Separated link</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
      <CDropdown variant="btn-group">
        <CDropdownToggle color="primary">Dropdown</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem href="#">Action</CDropdownItem>
          <CDropdownItem href="#">Another action</CDropdownItem>
          <CDropdownItem href="#">Something else here</CDropdownItem>
          <CDropdownDivider />
          <CDropdownItem href="#">Separated link</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
      <CDropdown variant="btn-group">
        <CDropdownToggle color="primary">Dropdown</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem href="#">Action</CDropdownItem>
          <CDropdownItem href="#">Another action</CDropdownItem>
          <CDropdownItem href="#">Something else here</CDropdownItem>
          <CDropdownDivider />
          <CDropdownItem href="#">Separated link</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
    </CButtonGroup>
  </TestDocCard>
  <TestDocCard :code="example13Code" :pug-code="example13PugCode">
    <CButtonGroup vertical role="group" aria-label="Vertical button group">
      <CFormCheck
        id="vbtnradio1"
        type="radio"
        :button="{ color: 'danger', variant: 'outline' }"
        name="vbtnradio"
        autocomplete="off"
        label="Radio 1"
        checked
      />
      <CFormCheck
        id="vbtnradio2"
        type="radio"
        :button="{ color: 'danger', variant: 'outline' }"
        name="vbtnradio"
        autocomplete="off"
        label="Radio 2"
      />
      <CFormCheck
        id="vbtnradio3"
        type="radio"
        :button="{ color: 'danger', variant: 'outline' }"
        name="vbtnradio"
        autocomplete="off"
        label="Radio 3"
      />
    </CButtonGroup>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CButtonGroup from '@/coreui/components/CButtonGroup.vue'
import CButton from '@/coreui/components/CButton.vue'
import CFormCheck from '@/coreui/components/CFormCheck.vue'
import CButtonToolbar from '@/coreui/components/CButtonToolbar.vue'
import CInputGroup from '@/coreui/components/CInputGroup.vue'
import CInputGroupText from '@/coreui/components/CInputGroupText.vue'
import CFormInput from '@/coreui/components/CFormInput.vue'
import CDropdown from '@/coreui/components/CDropdown.vue'
import CDropdownToggle from '@/coreui/components/CDropdownToggle.vue'
import CDropdownMenu from '@/coreui/components/CDropdownMenu.vue'
import CDropdownItem from '@/coreui/components/CDropdownItem.vue'
import CDropdownDivider from '@/coreui/components/CDropdownDivider.vue'

// ---- example code: generated verbatim from doc/button-group.md; do not edit by hand ----
const example1Code = `<template>
  <CButtonGroup role="group" aria-label="Basic example">
    <CButton color="primary">Left</CButton>
    <CButton color="primary">Middle</CButton>
    <CButton color="primary">Right</CButton>
  </CButtonGroup>
</template>

<script setup>
import { CButtonGroup, CButton } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CButtonGroup(role="group" aria-label="Basic example")
    CButton(color="primary") Left
    CButton(color="primary") Middle
    CButton(color="primary") Right
</template>

<script setup>
import { CButtonGroup, CButton } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CButtonGroup>
    <CButton href="#" color="primary" active>Active link</CButton>
    <CButton href="#" color="primary">Link</CButton>
    <CButton href="#" color="primary">Link</CButton>
  </CButtonGroup>
</template>

<script setup>
import { CButtonGroup, CButton } from '@coreui/vue'
<\/script>`

const example2PugCode = `<template lang="pug">
  CButtonGroup
    CButton(href="#" color="primary" active) Active link
    CButton(href="#" color="primary") Link
    CButton(href="#" color="primary") Link
</template>

<script setup>
import { CButtonGroup, CButton } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <CButtonGroup role="group" aria-label="Basic mixed styles example">
    <CButton color="danger">Left</CButton>
    <CButton color="warning">Middle</CButton>
    <CButton color="success">Right</CButton>
  </CButtonGroup>
</template>

<script setup>
import { CButtonGroup, CButton } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  CButtonGroup(role="group" aria-label="Basic mixed styles example")
    CButton(color="danger") Left
    CButton(color="warning") Middle
    CButton(color="success") Right
</template>

<script setup>
import { CButtonGroup, CButton } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CButtonGroup role="group" aria-label="Basic outlined example">
    <CButton color="primary" variant="outline">Left</CButton>
    <CButton color="primary" variant="outline">Middle</CButton>
    <CButton color="primary" variant="outline">Right</CButton>
  </CButtonGroup>
</template>

<script setup>
import { CButtonGroup, CButton } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  CButtonGroup(role="group" aria-label="Basic outlined example")
    CButton(color="primary" variant="outline") Left
    CButton(color="primary" variant="outline") Middle
    CButton(color="primary" variant="outline") Right
</template>

<script setup>
import { CButtonGroup, CButton } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CButtonGroup role="group" aria-label="Basic checkbox toggle button group">
    <CFormCheck
      id="btncheck1"
      :button="{ color: 'primary', variant: 'outline' }"
      autocomplete="off"
      label="Checkbox 1"
    />
    <CFormCheck
      id="btncheck2"
      :button="{ color: 'primary', variant: 'outline' }"
      autocomplete="off"
      label="Checkbox 2"
    />
    <CFormCheck
      id="btncheck3"
      :button="{ color: 'primary', variant: 'outline' }"
      autocomplete="off"
      label="Checkbox 3"
    />
  </CButtonGroup>
</template>

<script setup>
import { CButtonGroup, CFormCheck } from '@coreui/vue'
<\/script>`

const example5PugCode = `<template lang="pug">
  CButtonGroup(role="group" aria-label="Basic checkbox toggle button group")
    CFormCheck#btncheck1(
      :button="{ color: 'primary', variant: 'outline' }"
      autocomplete="off"
      label="Checkbox 1"
    )
    CFormCheck#btncheck2(
      :button="{ color: 'primary', variant: 'outline' }"
      autocomplete="off"
      label="Checkbox 2"
    )
    CFormCheck#btncheck3(
      :button="{ color: 'primary', variant: 'outline' }"
      autocomplete="off"
      label="Checkbox 3"
    )
</template>

<script setup>
import { CButtonGroup, CFormCheck } from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <CButtonGroup role="group" aria-label="Basic checkbox toggle button group">
    <CFormCheck
      id="btnradio1"
      type="radio"
      :button="{ color: 'primary', variant: 'outline' }"
      name="btnradio"
      autocomplete="off"
      label="Radio 1"
      checked
    />
    <CFormCheck
      id="btnradio2"
      type="radio"
      :button="{ color: 'primary', variant: 'outline' }"
      name="btnradio"
      autocomplete="off"
      label="Radio 2"
    />
    <CFormCheck
      id="btnradio3"
      type="radio"
      :button="{ color: 'primary', variant: 'outline' }"
      name="btnradio"
      autocomplete="off"
      label="Radio 3"
    />
  </CButtonGroup>
</template>

<script setup>
import { CButtonGroup, CFormCheck } from '@coreui/vue'
<\/script>`

const example6PugCode = `<template lang="pug">
  CButtonGroup(role="group" aria-label="Basic checkbox toggle button group")
    CFormCheck#btnradio1(
      type="radio"
      :button="{ color: 'primary', variant: 'outline' }"
      name="btnradio"
      autocomplete="off"
      label="Radio 1"
      checked
    )
    CFormCheck#btnradio2(
      type="radio"
      :button="{ color: 'primary', variant: 'outline' }"
      name="btnradio"
      autocomplete="off"
      label="Radio 2"
    )
    CFormCheck#btnradio3(
      type="radio"
      :button="{ color: 'primary', variant: 'outline' }"
      name="btnradio"
      autocomplete="off"
      label="Radio 3"
    )
</template>

<script setup>
import { CButtonGroup, CFormCheck } from '@coreui/vue'
<\/script>`

const example7Code = `<template>
  <CButtonToolbar role="toolbar" aria-label="Toolbar with button groups">
    <CButtonGroup class="me-2" role="group" aria-label="First group">
      <CButton color="primary">1</CButton>
      <CButton color="primary">2</CButton>
      <CButton color="primary">3</CButton>
      <CButton color="primary">4</CButton>
    </CButtonGroup>
    <CButtonGroup class="me-2" role="group" aria-label="Second group">
      <CButton color="secondary">5</CButton>
      <CButton color="secondary">6</CButton>
      <CButton color="secondary">7</CButton>
    </CButtonGroup>
    <CButtonGroup class="me-2" role="group" aria-label="Third group">
      <CButton color="info">8</CButton>
    </CButtonGroup>
  </CButtonToolbar>
</template>

<script setup>
import { CButtonToolbar, CButtonGroup, CButton } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example7PugCode = `<template lang="pug">
  CButtonToolbar(role="toolbar" aria-label="Toolbar with button groups")
    CButtonGroup.me-2(role="group" aria-label="First group")
      CButton(color="primary") 1
      CButton(color="primary") 2
      CButton(color="primary") 3
      CButton(color="primary") 4
    CButtonGroup.me-2(role="group" aria-label="Second group")
      CButton(color="secondary") 5
      CButton(color="secondary") 6
      CButton(color="secondary") 7
    CButtonGroup.me-2(role="group" aria-label="Third group")
      CButton(color="info") 8
</template>

<script setup>
import { CButtonToolbar, CButtonGroup, CButton } from '@coreui/vue'
<\/script>`

const example8Code = `<template>
  <CButtonToolbar class="mb-3" role="toolbar" aria-label="Toolbar with button groups">
    <CButtonGroup class="me-2" role="group" aria-label="First group">
      <CButton color="secondary" variant="outline">1</CButton>
      <CButton color="secondary" variant="outline">2</CButton>
      <CButton color="secondary" variant="outline">3</CButton>
      <CButton color="secondary" variant="outline">4</CButton>
    </CButtonGroup>
    <CInputGroup>
      <CInputGroupText>@</CInputGroupText>
      <CFormInput
        placeholder="Input group example"
        aria-label="Input group example"
        aria-describedby="btnGroupAddon"
      />
    </CInputGroup>
  </CButtonToolbar>
  <CButtonToolbar
    class="justify-content-between"
    role="group"
    aria-label="Toolbar with button groups"
  >
    <CButtonGroup class="me-2" role="group" aria-label="First group">
      <CButton color="secondary" variant="outline">1</CButton>
      <CButton color="secondary" variant="outline">2</CButton>
      <CButton color="secondary" variant="outline">3</CButton>
      <CButton color="secondary" variant="outline">4</CButton>
    </CButtonGroup>
    <CInputGroup>
      <CInputGroupText>@</CInputGroupText>
      <CFormInput
        placeholder="Input group example"
        aria-label="Input group example"
        aria-describedby="btnGroupAddon"
      />
    </CInputGroup>
  </CButtonToolbar>
</template>

<script setup>
import {
  CButtonToolbar,
  CButtonGroup,
  CButton,
  CInputGroup,
  CInputGroupText,
  CFormInput,
} from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example8PugCode = `<template lang="pug">
  CButtonToolbar.mb-3(role="toolbar" aria-label="Toolbar with button groups")
    CButtonGroup.me-2(role="group" aria-label="First group")
      CButton(color="secondary" variant="outline") 1
      CButton(color="secondary" variant="outline") 2
      CButton(color="secondary" variant="outline") 3
      CButton(color="secondary" variant="outline") 4
    CInputGroup
      CInputGroupText @
      CFormInput(placeholder="Input group example" aria-label="Input group example" aria-describedby="btnGroupAddon")
  CButtonToolbar.justify-content-between(role="group" aria-label="Toolbar with button groups")
    CButtonGroup.me-2(role="group" aria-label="First group")
      CButton(color="secondary" variant="outline") 1
      CButton(color="secondary" variant="outline") 2
      CButton(color="secondary" variant="outline") 3
      CButton(color="secondary" variant="outline") 4
    CInputGroup
      CInputGroupText @
      CFormInput(placeholder="Input group example" aria-label="Input group example" aria-describedby="btnGroupAddon")
</template>

<script setup>
import {
  CButtonToolbar,
  CButtonGroup,
  CButton,
  CInputGroup,
  CInputGroupText,
  CFormInput,
} from '@coreui/vue'
<\/script>`

const example9Code = `<template>
  <CButtonGroup size="lg" role="group" aria-label="Large button group">
    <CButton color="primary" variant="outline">Left</CButton>
    <CButton color="primary" variant="outline">Middle</CButton>
    <CButton color="primary" variant="outline">Right</CButton>
  </CButtonGroup>
  <br />
  <CButtonGroup role="group" aria-label="Default button group">
    <CButton color="primary" variant="outline">Left</CButton>
    <CButton color="primary" variant="outline">Middle</CButton>
    <CButton color="primary" variant="outline">Right</CButton>
  </CButtonGroup>
  <br />
  <CButtonGroup size="sm" role="group" aria-label="Small button group">
    <CButton color="primary" variant="outline">Left</CButton>
    <CButton color="primary" variant="outline">Middle</CButton>
    <CButton color="primary" variant="outline">Right</CButton>
  </CButtonGroup>
</template>

<script setup>
import { CButtonGroup, CButton } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example9PugCode = `<template lang="pug">
  CButtonGroup(size="lg" role="group" aria-label="Large button group")
    CButton(color="primary" variant="outline") Left
    CButton(color="primary" variant="outline") Middle
    CButton(color="primary" variant="outline") Right
  br
  CButtonGroup(role="group" aria-label="Default button group")
    CButton(color="primary" variant="outline") Left
    CButton(color="primary" variant="outline") Middle
    CButton(color="primary" variant="outline") Right
  br
  CButtonGroup(size="sm" role="group" aria-label="Small button group")
    CButton(color="primary" variant="outline") Left
    CButton(color="primary" variant="outline") Middle
    CButton(color="primary" variant="outline") Right
</template>

<script setup>
import { CButtonGroup, CButton } from '@coreui/vue'
<\/script>`

const example10Code = `<template>
  <CButtonGroup role="group" aria-label="Button group with nested dropdown">
    <CButton color="primary">1</CButton>
    <CButton color="primary">2</CButton>
    <CDropdown variant="btn-group">
      <CDropdownToggle color="primary">Dropdown</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </CButtonGroup>
</template>

<script setup>
import {
  CButtonGroup,
  CButton,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
} from '@coreui/vue'
<\/script>`

const example10PugCode = `<template lang="pug">
  CButtonGroup(role="group" aria-label="Button group with nested dropdown")
    CButton(color="primary") 1
    CButton(color="primary") 2
    CDropdown(variant="btn-group")
      CDropdownToggle(color="primary") Dropdown
      CDropdownMenu
        CDropdownItem(href="#") Action
        CDropdownItem(href="#") Another action
        CDropdownItem(href="#") Something else here
        CDropdownDivider
        CDropdownItem(href="#") Separated link
</template>

<script setup>
import {
  CButtonGroup,
  CButton,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
} from '@coreui/vue'
<\/script>`

const example11Code = `<template>
  <CButtonGroup vertical role="group" aria-label="Vertical button group">
    <CButton color="primary">Button</CButton>
    <CButton color="primary">Button</CButton>
    <CButton color="primary">Button</CButton>
    <CButton color="primary">Button</CButton>
    <CButton color="primary">Button</CButton>
    <CButton color="primary">Button</CButton>
    <CButton color="primary">Button</CButton>
  </CButtonGroup>
</template>

<script setup>
import { CButtonGroup, CButton } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example11PugCode = `<template lang="pug">
  CButtonGroup(vertical role="group" aria-label="Vertical button group")
    CButton(color="primary") Button
    CButton(color="primary") Button
    CButton(color="primary") Button
    CButton(color="primary") Button
    CButton(color="primary") Button
    CButton(color="primary") Button
    CButton(color="primary") Button
</template>

<script setup>
import { CButtonGroup, CButton } from '@coreui/vue'
<\/script>`

const example12Code = `<template>
  <CButtonGroup vertical role="group" aria-label="Vertical button group">
    <CButton color="primary">Button</CButton>
    <CButton color="primary">Button</CButton>
    <CDropdown variant="btn-group">
      <CDropdownToggle color="primary">Dropdown</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
    <CButton color="primary">Button</CButton>
    <CButton color="primary">Button</CButton>
    <CDropdown variant="btn-group">
      <CDropdownToggle color="primary">Dropdown</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
    <CDropdown variant="btn-group">
      <CDropdownToggle color="primary">Dropdown</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
    <CDropdown variant="btn-group">
      <CDropdownToggle color="primary">Dropdown</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </CButtonGroup>
</template>

<script setup>
import {
  CButtonGroup,
  CButton,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
} from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example12PugCode = `<template lang="pug">
  CButtonGroup(vertical role="group" aria-label="Vertical button group")
    CButton(color="primary") Button
    CButton(color="primary") Button
    CDropdown(variant="btn-group")
      CDropdownToggle(color="primary") Dropdown
      CDropdownMenu
        CDropdownItem(href="#") Action
        CDropdownItem(href="#") Another action
        CDropdownItem(href="#") Something else here
        CDropdownDivider
        CDropdownItem(href="#") Separated link
    CButton(color="primary") Button
    CButton(color="primary") Button
    CDropdown(variant="btn-group")
      CDropdownToggle(color="primary") Dropdown
      CDropdownMenu
        CDropdownItem(href="#") Action
        CDropdownItem(href="#") Another action
        CDropdownItem(href="#") Something else here
        CDropdownDivider
        CDropdownItem(href="#") Separated link
    CDropdown(variant="btn-group")
      CDropdownToggle(color="primary") Dropdown
      CDropdownMenu
        CDropdownItem(href="#") Action
        CDropdownItem(href="#") Another action
        CDropdownItem(href="#") Something else here
        CDropdownDivider
        CDropdownItem(href="#") Separated link
    CDropdown(variant="btn-group")
      CDropdownToggle(color="primary") Dropdown
      CDropdownMenu
        CDropdownItem(href="#") Action
        CDropdownItem(href="#") Another action
        CDropdownItem(href="#") Something else here
        CDropdownDivider
        CDropdownItem(href="#") Separated link
</template>

<script setup>
import {
  CButtonGroup,
  CButton,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
} from '@coreui/vue'
<\/script>`

const example13Code = `<template>
  <CButtonGroup vertical role="group" aria-label="Vertical button group">
    <CFormCheck
      id="vbtnradio1"
      type="radio"
      :button="{ color: 'danger', variant: 'outline' }"
      name="vbtnradio"
      autocomplete="off"
      label="Radio 1"
      checked
    />
    <CFormCheck
      id="vbtnradio2"
      type="radio"
      :button="{ color: 'danger', variant: 'outline' }"
      name="vbtnradio"
      autocomplete="off"
      label="Radio 2"
    />
    <CFormCheck
      id="vbtnradio3"
      type="radio"
      :button="{ color: 'danger', variant: 'outline' }"
      name="vbtnradio"
      autocomplete="off"
      label="Radio 3"
    />
  </CButtonGroup>
</template>

<script setup>
import { CButtonGroup, CFormCheck } from '@coreui/vue'
<\/script>`

const example13PugCode = `<template lang="pug">
  CButtonGroup(vertical role="group" aria-label="Vertical button group")
    CFormCheck#vbtnradio1(
      type="radio"
      :button="{ color: 'danger', variant: 'outline' }"
      name="vbtnradio"
      autocomplete="off"
      label="Radio 1"
      checked
    )
    CFormCheck#vbtnradio2(
      type="radio"
      :button="{ color: 'danger', variant: 'outline' }"
      name="vbtnradio"
      autocomplete="off"
      label="Radio 2"
    )
    CFormCheck#vbtnradio3(
      type="radio"
      :button="{ color: 'danger', variant: 'outline' }"
      name="vbtnradio"
      autocomplete="off"
      label="Radio 3"
    )
</template>

<script setup>
import { CButtonGroup, CFormCheck } from '@coreui/vue'
<\/script>`

// ---- API ----
const apiItems = [
  {
    "name": "CButtonGroup",
    "props": [
      {
        "name": "size",
        "type": "'sm' | 'lg'",
        "desc": "按鈕群組尺寸，套用 btn-group-sm／btn-group-lg。"
      },
      {
        "name": "vertical",
        "type": "boolean",
        "default": "false",
        "desc": "是否垂直排列（使用 btn-group-vertical）。"
      }
    ]
  }
]

</script>
