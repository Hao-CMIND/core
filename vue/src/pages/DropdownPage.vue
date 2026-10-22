<template>
  <h2 id="examples">Examples</h2>
  <h3 id="single-button">Single button</h3>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CDropdown>
      <CDropdownToggle color="primary">Dropdown Button</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </TestDocCard>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CDropdown color="secondary" toggler-text="Dropdown button">
      <CDropdownToggle as="a" color="primary">Dropdown Button</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </TestDocCard>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <template
      v-for="item in ['primary', 'secondary', 'success', 'info', 'warning', 'danger']"
      :key="item"
    >
      <CDropdown :color="item" :toggler-text="item" variant="btn-group">
        <CDropdownToggle :color="item">{{ item }}</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem href="#">Action</CDropdownItem>
          <CDropdownItem href="#">Another action</CDropdownItem>
          <CDropdownItem href="#">Something else here</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
    </template>
  </TestDocCard>
  <h3 id="split-button">Split button</h3>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <template
      v-for="item in ['primary', 'secondary', 'success', 'info', 'warning', 'danger']"
      :key="item"
    >
      <CDropdown :color="item" :toggler-text="item" variant="btn-group">
        <CButton :color="item">{{ item }}</CButton>
        <CDropdownToggle :color="item" split>{{ item }}</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem href="#">Action</CDropdownItem>
          <CDropdownItem href="#">Another action</CDropdownItem>
          <CDropdownItem href="#">Something else here</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
    </template>
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CDropdown variant="btn-group">
      <CDropdownToggle color="secondary" size="lg">Large button</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
    <CDropdown variant="btn-group">
      <CButton color="secondary" size="lg">Large split button</CButton>
      <CDropdownToggle color="secondary" size="lg" split>Large button</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </TestDocCard>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CDropdown variant="btn-group">
      <CDropdownToggle color="secondary" size="sm">Small button</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
    <CDropdown variant="btn-group">
      <CButton color="secondary" size="sm">Small split button</CButton>
      <CDropdownToggle color="secondary" size="sm" split>Small button</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </TestDocCard>
  <h2 id="dark-dropdowns">Dark dropdowns</h2>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CDropdown color="secondary" dark>
      <CDropdownToggle color="primary">Dropdown Button</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </TestDocCard>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <CNavbar expand="lg" color-scheme="dark" class="bg-dark">
      <CContainer fluid>
        <CNavbarBrand href="#">Navbar</CNavbarBrand>
        <CNavbarNav>
          <CDropdown dark variant="nav-item">
            <CDropdownToggle color="dark" :nav-link="false">Dropdown Button</CDropdownToggle>
            <CDropdownMenu>
              <CDropdownItem href="#">Action</CDropdownItem>
              <CDropdownItem href="#">Another action</CDropdownItem>
              <CDropdownItem href="#">Something else here</CDropdownItem>
              <CDropdownDivider />
              <CDropdownItem href="#">Separated link</CDropdownItem>
            </CDropdownMenu>
          </CDropdown>
        </CNavbarNav>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <h2 id="directions">Directions</h2>
  <h3 id="centered">Centered</h3>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <CDropdown color="secondary" direction="center">
      <CDropdownToggle color="secondary">Centered dropdown</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </TestDocCard>
  <h3 id="dropup">Dropup</h3>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <CDropdown color="secondary" direction="dropup">
      <CDropdownToggle color="secondary">Dropup</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
    <CDropdown color="secondary" direction="dropup">
      <CButton color="secondary">Split dropup</CButton>
      <CDropdownToggle color="secondary" split />
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </TestDocCard>
  <h3 id="dropup-centered">Dropup centered</h3>
  <TestDocCard :code="example11Code" :pug-code="example11PugCode">
    <CDropdown color="secondary" direction="dropup-center">
      <CDropdownToggle color="secondary">Centered dropup</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </TestDocCard>
  <h3 id="dropend">Dropend</h3>
  <TestDocCard :code="example12Code" :pug-code="example12PugCode">
    <CDropdown color="secondary" direction="dropend">
      <CDropdownToggle color="secondary">Dropend</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
    <CDropdown color="secondary" direction="dropend">
      <CButton color="secondary">Split dropend</CButton>
      <CDropdownToggle color="secondary" split split-label="Toggle Dropend" />
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </TestDocCard>
  <h3 id="dropstart">Dropstart</h3>
  <TestDocCard :code="example13Code" :pug-code="example13PugCode">
    <CDropdown color="secondary" direction="dropstart">
      <CDropdownToggle color="secondary">Dropstart</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
    <CButtonGroup>
      <CDropdown color="secondary" direction="dropstart">
        <CDropdownToggle color="secondary" split split-label="Toggle Dropstart" />
        <CDropdownMenu>
          <CDropdownItem href="#">Action</CDropdownItem>
          <CDropdownItem href="#">Another action</CDropdownItem>
          <CDropdownItem href="#">Something else here</CDropdownItem>
          <CDropdownDivider />
          <CDropdownItem href="#">Separated link</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
      <CButton color="secondary">Split dropstart</CButton>
    </CButtonGroup>
  </TestDocCard>
  <h3 id="responsive-alignment">Responsive alignment</h3>
  <TestDocCard :code="example14Code" :pug-code="example14PugCode">
    <CDropdown color="secondary" :alignment="{ lg: 'end' }">
      <CDropdownToggle color="secondary"
        >Left-aligned but right aligned when large screen</CDropdownToggle
      >
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </TestDocCard>
  <TestDocCard :code="example15Code" :pug-code="example15PugCode">
    <CDropdown color="secondary" :alignment="{ xs: 'end', lg: 'start' }">
      <CDropdownToggle color="secondary"
        >Right-aligned but left aligned when large screen</CDropdownToggle
      >
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </TestDocCard>
  <h2 id="menu-content">Menu content</h2>
  <h3 id="headers">Headers</h3>
  <TestDocCard :code="example16Code" :pug-code="example16PugCode">
    <div class="dropdown-menu d-block position-static">
      <CDropdownHeader>Dropdown header</CDropdownHeader>
      <CDropdownItem href="#">Action</CDropdownItem>
      <CDropdownItem href="#">Another action</CDropdownItem>
    </div>
  </TestDocCard>
  <h3 id="dividers">Dividers</h3>
  <TestDocCard :code="example17Code" :pug-code="example17PugCode">
    <div class="dropdown-menu d-block position-static">
      <CDropdownItem href="#">Action</CDropdownItem>
      <CDropdownItem href="#">Another action</CDropdownItem>
      <CDropdownItem href="#">Something else here</CDropdownItem>
      <CDropdownDivider />
      <CDropdownItem href="#">Separated link</CDropdownItem>
    </div>
  </TestDocCard>
  <h3 id="text">Text</h3>
  <TestDocCard :code="example18Code" :pug-code="example18PugCode">
    <div class="border rounded p-4 text-body-secondary" style="max-width: 200px">
      <p>Some example text that's free-flowing within the dropdown menu.</p>
      <p class="mb-0">And this is more example text.</p>
    </div>
  </TestDocCard>
  <h3 id="forms">Forms</h3>
  <TestDocCard :code="example19Code" :pug-code="example19PugCode">
    <div class="dropdown-menu d-block position-static" style="max-width: 320px">
      <CForm class="px-4 py-4">
        <div class="mb-3">
          <CFormLabel for="exampleDropdownFormEmail1">Email address</CFormLabel>
          <CFormInput id="exampleDropdownFormEmail1" type="email" placeholder="email@example.com" />
        </div>
        <div class="mb-3">
          <CFormLabel for="exampleDropdownFormPassword1">Password</CFormLabel>
          <CFormInput id="exampleDropdownFormPassword1" type="password" placeholder="Password" />
        </div>
        <div class="mb-3">
          <CFormCheck id="dropdownCheck" label="Remember me" />
        </div>
        <CButton color="primary" type="submit">Sign in</CButton>
      </CForm>
      <CDropdownDivider />
      <CDropdownItem href="#">New around here? Sign up</CDropdownItem>
      <CDropdownItem href="#">Forgot password?</CDropdownItem>
    </div>
  </TestDocCard>
  <h2 id="dropdown-options">Dropdown options</h2>
  <TestDocCard :code="example20Code" :pug-code="example20PugCode">
    <div class="d-flex gap-1">
      <CDropdown :offset="[10, 20]">
        <CDropdownToggle color="secondary">Offset</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem href="#">Action</CDropdownItem>
          <CDropdownItem href="#">Another action</CDropdownItem>
          <CDropdownItem href="#">Something else here</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
      <CDropdown teleport>
        <CDropdownToggle color="secondary" aria-controls="dropdownMenuInTeleport">
          Teleport
        </CDropdownToggle>
        <CDropdownMenu id="dropdownMenuInTeleport">
          <CDropdownItem href="#">Action</CDropdownItem>
          <CDropdownItem href="#">Another action</CDropdownItem>
          <CDropdownItem href="#">Something else here</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
      <CDropdown reference="parent">
        <CButton color="secondary">Reference</CButton>
        <CDropdownToggle color="secondary" split />
        <CDropdownMenu>
          <CDropdownItem href="#">Action</CDropdownItem>
          <CDropdownItem href="#">Another action</CDropdownItem>
          <CDropdownItem href="#">Something else here</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
    </div>
  </TestDocCard>
  <h3 id="auto-close-behavior">Auto close behavior</h3>
  <TestDocCard :code="example21Code" :pug-code="example21PugCode">
    <div class="d-flex gap-1">
      <CDropdown>
        <CDropdownToggle color="secondary">Default dropdown</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem href="#">Action</CDropdownItem>
          <CDropdownItem href="#">Another action</CDropdownItem>
          <CDropdownItem href="#">Something else here</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
      <CDropdown auto-close="inside">
        <CDropdownToggle color="secondary">Clickable inside</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem href="#">Action</CDropdownItem>
          <CDropdownItem href="#">Another action</CDropdownItem>
          <CDropdownItem href="#">Something else here</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
      <CDropdown auto-close="outside">
        <CDropdownToggle color="secondary">Clickable outside</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem href="#">Action</CDropdownItem>
          <CDropdownItem href="#">Another action</CDropdownItem>
          <CDropdownItem href="#">Something else here</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
      <CDropdown :auto-close="false">
        <CDropdownToggle color="secondary">Manual close</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem href="#">Action</CDropdownItem>
          <CDropdownItem href="#">Another action</CDropdownItem>
          <CDropdownItem href="#">Something else here</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
    </div>
  </TestDocCard>
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import CDropdown from '@/coreui/components/CDropdown.vue'
import CDropdownToggle from '@/coreui/components/CDropdownToggle.vue'
import CDropdownMenu from '@/coreui/components/CDropdownMenu.vue'
import CDropdownItem from '@/coreui/components/CDropdownItem.vue'
import CButton from '@/coreui/components/CButton.vue'
import CDropdownDivider from '@/coreui/components/CDropdownDivider.vue'
import CNavbar from '@/coreui/components/CNavbar.vue'
import CContainer from '@/coreui/components/CContainer.vue'
import CNavbarBrand from '@/coreui/components/CNavbarBrand.vue'
import CNavbarNav from '@/coreui/components/CNavbarNav.vue'
import CButtonGroup from '@/coreui/components/CButtonGroup.vue'
import CDropdownHeader from '@/coreui/components/CDropdownHeader.vue'
import CForm from '@/coreui/components/CForm.vue'
import CFormLabel from '@/coreui/components/CFormLabel.vue'
import CFormInput from '@/coreui/components/CFormInput.vue'
import CFormCheck from '@/coreui/components/CFormCheck.vue'

// ---- example code: generated verbatim from doc/dropdown.md; do not edit by hand ----
const example1Code = `<template>
  <CDropdown>
    <CDropdownToggle color="primary">Dropdown Button</CDropdownToggle>
    <CDropdownMenu>
      <CDropdownItem href="#">Action</CDropdownItem>
      <CDropdownItem href="#">Another action</CDropdownItem>
      <CDropdownItem href="#">Something else here</CDropdownItem>
    </CDropdownMenu>
  </CDropdown>
</template>

<script setup>
import { CDropdown, CDropdownToggle, CDropdownMenu, CDropdownItem } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CDropdown
    CDropdownToggle(color="primary") Dropdown Button
    CDropdownMenu
      CDropdownItem(href="#") Action
      CDropdownItem(href="#") Another action
      CDropdownItem(href="#") Something else here
</template>

<script setup>
import { CDropdown, CDropdownToggle, CDropdownMenu, CDropdownItem } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CDropdown color="secondary" toggler-text="Dropdown button">
    <CDropdownToggle as="a" color="primary">Dropdown Button</CDropdownToggle>
    <CDropdownMenu>
      <CDropdownItem href="#">Action</CDropdownItem>
      <CDropdownItem href="#">Another action</CDropdownItem>
      <CDropdownItem href="#">Something else here</CDropdownItem>
    </CDropdownMenu>
  </CDropdown>
</template>

<script setup>
import { CDropdown, CDropdownToggle, CDropdownMenu, CDropdownItem } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example2PugCode = `<template lang="pug">
  CDropdown(color="secondary" toggler-text="Dropdown button")
    CDropdownToggle(as="a" color="primary") Dropdown Button
    CDropdownMenu
      CDropdownItem(href="#") Action
      CDropdownItem(href="#") Another action
      CDropdownItem(href="#") Something else here
</template>

<script setup>
import { CDropdown, CDropdownToggle, CDropdownMenu, CDropdownItem } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <template
    v-for="item in ['primary', 'secondary', 'success', 'info', 'warning', 'danger']"
    :key="item"
  >
    <CDropdown :color="item" :toggler-text="item" variant="btn-group">
      <CDropdownToggle :color="item">{{ item }}</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </template>
</template>

<script setup>
import { CDropdown, CDropdownToggle, CDropdownMenu, CDropdownItem } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  template(
    v-for="item in ['primary', 'secondary', 'success', 'info', 'warning', 'danger']"
    :key="item"
  )
    CDropdown(:color="item" :toggler-text="item" variant="btn-group")
      CDropdownToggle(:color="item") {{ item }}
      CDropdownMenu
        CDropdownItem(href="#") Action
        CDropdownItem(href="#") Another action
        CDropdownItem(href="#") Something else here
</template>

<script setup>
import { CDropdown, CDropdownToggle, CDropdownMenu, CDropdownItem } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <template
    v-for="item in ['primary', 'secondary', 'success', 'info', 'warning', 'danger']"
    :key="item"
  >
    <CDropdown :color="item" :toggler-text="item" variant="btn-group">
      <CButton :color="item">{{ item }}</CButton>
      <CDropdownToggle :color="item" split>{{ item }}</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </template>
</template>

<script setup>
import { CDropdown, CButton, CDropdownToggle, CDropdownMenu, CDropdownItem } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  template(
    v-for="item in ['primary', 'secondary', 'success', 'info', 'warning', 'danger']"
    :key="item"
  )
    CDropdown(:color="item" :toggler-text="item" variant="btn-group")
      CButton(:color="item") {{ item }}
      CDropdownToggle(:color="item" split) {{ item }}
      CDropdownMenu
        CDropdownItem(href="#") Action
        CDropdownItem(href="#") Another action
        CDropdownItem(href="#") Something else here
</template>

<script setup>
import { CDropdown, CButton, CDropdownToggle, CDropdownMenu, CDropdownItem } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CDropdown variant="btn-group">
    <CDropdownToggle color="secondary" size="lg">Large button</CDropdownToggle>
    <CDropdownMenu>
      <CDropdownItem href="#">Action</CDropdownItem>
      <CDropdownItem href="#">Another action</CDropdownItem>
      <CDropdownItem href="#">Something else here</CDropdownItem>
      <CDropdownDivider />
      <CDropdownItem href="#">Separated link</CDropdownItem>
    </CDropdownMenu>
  </CDropdown>
  <CDropdown variant="btn-group">
    <CButton color="secondary" size="lg">Large split button</CButton>
    <CDropdownToggle color="secondary" size="lg" split>Large button</CDropdownToggle>
    <CDropdownMenu>
      <CDropdownItem href="#">Action</CDropdownItem>
      <CDropdownItem href="#">Another action</CDropdownItem>
      <CDropdownItem href="#">Something else here</CDropdownItem>
      <CDropdownDivider />
      <CDropdownItem href="#">Separated link</CDropdownItem>
    </CDropdownMenu>
  </CDropdown>
</template>

<script setup>
import {
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CButton,
} from '@coreui/vue'
<\/script>`

const example5PugCode = `<template lang="pug">
  CDropdown(variant="btn-group")
    CDropdownToggle(color="secondary" size="lg") Large button
    CDropdownMenu
      CDropdownItem(href="#") Action
      CDropdownItem(href="#") Another action
      CDropdownItem(href="#") Something else here
      CDropdownDivider
      CDropdownItem(href="#") Separated link
  CDropdown(variant="btn-group")
    CButton(color="secondary" size="lg") Large split button
    CDropdownToggle(color="secondary" size="lg" split) Large button
    CDropdownMenu
      CDropdownItem(href="#") Action
      CDropdownItem(href="#") Another action
      CDropdownItem(href="#") Something else here
      CDropdownDivider
      CDropdownItem(href="#") Separated link
</template>

<script setup>
import {
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CButton,
} from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <CDropdown variant="btn-group">
    <CDropdownToggle color="secondary" size="sm">Small button</CDropdownToggle>
    <CDropdownMenu>
      <CDropdownItem href="#">Action</CDropdownItem>
      <CDropdownItem href="#">Another action</CDropdownItem>
      <CDropdownItem href="#">Something else here</CDropdownItem>
      <CDropdownDivider />
      <CDropdownItem href="#">Separated link</CDropdownItem>
    </CDropdownMenu>
  </CDropdown>
  <CDropdown variant="btn-group">
    <CButton color="secondary" size="sm">Small split button</CButton>
    <CDropdownToggle color="secondary" size="sm" split>Small button</CDropdownToggle>
    <CDropdownMenu>
      <CDropdownItem href="#">Action</CDropdownItem>
      <CDropdownItem href="#">Another action</CDropdownItem>
      <CDropdownItem href="#">Something else here</CDropdownItem>
      <CDropdownDivider />
      <CDropdownItem href="#">Separated link</CDropdownItem>
    </CDropdownMenu>
  </CDropdown>
</template>

<script setup>
import {
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CButton,
} from '@coreui/vue'
<\/script>`

const example6PugCode = `<template lang="pug">
  CDropdown(variant="btn-group")
    CDropdownToggle(color="secondary" size="sm") Small button
    CDropdownMenu
      CDropdownItem(href="#") Action
      CDropdownItem(href="#") Another action
      CDropdownItem(href="#") Something else here
      CDropdownDivider
      CDropdownItem(href="#") Separated link
  CDropdown(variant="btn-group")
    CButton(color="secondary" size="sm") Small split button
    CDropdownToggle(color="secondary" size="sm" split) Small button
    CDropdownMenu
      CDropdownItem(href="#") Action
      CDropdownItem(href="#") Another action
      CDropdownItem(href="#") Something else here
      CDropdownDivider
      CDropdownItem(href="#") Separated link
</template>

<script setup>
import {
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CButton,
} from '@coreui/vue'
<\/script>`

const example7Code = `<template>
  <CDropdown color="secondary" dark>
    <CDropdownToggle color="primary">Dropdown Button</CDropdownToggle>
    <CDropdownMenu>
      <CDropdownItem href="#">Action</CDropdownItem>
      <CDropdownItem href="#">Another action</CDropdownItem>
      <CDropdownItem href="#">Something else here</CDropdownItem>
      <CDropdownDivider />
      <CDropdownItem href="#">Separated link</CDropdownItem>
    </CDropdownMenu>
  </CDropdown>
</template>

<script setup>
import {
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
} from '@coreui/vue'
<\/script>`

const example7PugCode = `<template lang="pug">
  CDropdown(color="secondary" dark)
    CDropdownToggle(color="primary") Dropdown Button
    CDropdownMenu
      CDropdownItem(href="#") Action
      CDropdownItem(href="#") Another action
      CDropdownItem(href="#") Something else here
      CDropdownDivider
      CDropdownItem(href="#") Separated link
</template>

<script setup>
import {
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
} from '@coreui/vue'
<\/script>`

const example8Code = `<template>
  <CNavbar expand="lg" color-scheme="dark" class="bg-dark">
    <CContainer fluid>
      <CNavbarBrand href="#">Navbar</CNavbarBrand>
      <CNavbarNav>
        <CDropdown dark variant="nav-item">
          <CDropdownToggle color="dark" :nav-link="false">Dropdown Button</CDropdownToggle>
          <CDropdownMenu>
            <CDropdownItem href="#">Action</CDropdownItem>
            <CDropdownItem href="#">Another action</CDropdownItem>
            <CDropdownItem href="#">Something else here</CDropdownItem>
            <CDropdownDivider />
            <CDropdownItem href="#">Separated link</CDropdownItem>
          </CDropdownMenu>
        </CDropdown>
      </CNavbarNav>
    </CContainer>
  </CNavbar>
</template>

<script setup>
import {
  CNavbar,
  CContainer,
  CNavbarBrand,
  CNavbarNav,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
} from '@coreui/vue'
<\/script>`

const example8PugCode = `<template lang="pug">
  CNavbar.bg-dark(expand="lg" color-scheme="dark")
    CContainer(fluid)
      CNavbarBrand(href="#") Navbar
      CNavbarNav
        CDropdown(dark variant="nav-item")
          CDropdownToggle(color="dark" :nav-link="false") Dropdown Button
          CDropdownMenu
            CDropdownItem(href="#") Action
            CDropdownItem(href="#") Another action
            CDropdownItem(href="#") Something else here
            CDropdownDivider
            CDropdownItem(href="#") Separated link
</template>

<script setup>
import {
  CNavbar,
  CContainer,
  CNavbarBrand,
  CNavbarNav,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
} from '@coreui/vue'
<\/script>`

const example9Code = `<template>
  <CDropdown color="secondary" direction="center">
    <CDropdownToggle color="secondary">Centered dropdown</CDropdownToggle>
    <CDropdownMenu>
      <CDropdownItem href="#">Action</CDropdownItem>
      <CDropdownItem href="#">Another action</CDropdownItem>
      <CDropdownItem href="#">Something else here</CDropdownItem>
      <CDropdownDivider />
      <CDropdownItem href="#">Separated link</CDropdownItem>
    </CDropdownMenu>
  </CDropdown>
</template>

<script setup>
import {
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
} from '@coreui/vue'
<\/script>`

const example9PugCode = `<template lang="pug">
  CDropdown(color="secondary" direction="center")
    CDropdownToggle(color="secondary") Centered dropdown
    CDropdownMenu
      CDropdownItem(href="#") Action
      CDropdownItem(href="#") Another action
      CDropdownItem(href="#") Something else here
      CDropdownDivider
      CDropdownItem(href="#") Separated link
</template>

<script setup>
import {
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
} from '@coreui/vue'
<\/script>`

const example10Code = `<template>
  <CDropdown color="secondary" direction="dropup">
    <CDropdownToggle color="secondary">Dropup</CDropdownToggle>
    <CDropdownMenu>
      <CDropdownItem href="#">Action</CDropdownItem>
      <CDropdownItem href="#">Another action</CDropdownItem>
      <CDropdownItem href="#">Something else here</CDropdownItem>
      <CDropdownDivider />
      <CDropdownItem href="#">Separated link</CDropdownItem>
    </CDropdownMenu>
  </CDropdown>
  <CDropdown color="secondary" direction="dropup">
    <CButton color="secondary">Split dropup</CButton>
    <CDropdownToggle color="secondary" split />
    <CDropdownMenu>
      <CDropdownItem href="#">Action</CDropdownItem>
      <CDropdownItem href="#">Another action</CDropdownItem>
      <CDropdownItem href="#">Something else here</CDropdownItem>
      <CDropdownDivider />
      <CDropdownItem href="#">Separated link</CDropdownItem>
    </CDropdownMenu>
  </CDropdown>
</template>

<script setup>
import {
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CButton,
} from '@coreui/vue'
<\/script>`

const example10PugCode = `<template lang="pug">
  CDropdown(color="secondary" direction="dropup")
    CDropdownToggle(color="secondary") Dropup
    CDropdownMenu
      CDropdownItem(href="#") Action
      CDropdownItem(href="#") Another action
      CDropdownItem(href="#") Something else here
      CDropdownDivider
      CDropdownItem(href="#") Separated link
  CDropdown(color="secondary" direction="dropup")
    CButton(color="secondary") Split dropup
    CDropdownToggle(color="secondary" split)
    CDropdownMenu
      CDropdownItem(href="#") Action
      CDropdownItem(href="#") Another action
      CDropdownItem(href="#") Something else here
      CDropdownDivider
      CDropdownItem(href="#") Separated link
</template>

<script setup>
import {
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CButton,
} from '@coreui/vue'
<\/script>`

const example11Code = `<template>
  <CDropdown color="secondary" direction="dropup-center">
    <CDropdownToggle color="secondary">Centered dropup</CDropdownToggle>
    <CDropdownMenu>
      <CDropdownItem href="#">Action</CDropdownItem>
      <CDropdownItem href="#">Another action</CDropdownItem>
      <CDropdownItem href="#">Something else here</CDropdownItem>
      <CDropdownDivider />
      <CDropdownItem href="#">Separated link</CDropdownItem>
    </CDropdownMenu>
  </CDropdown>
</template>

<script setup>
import {
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
} from '@coreui/vue'
<\/script>`

const example11PugCode = `<template lang="pug">
  CDropdown(color="secondary" direction="dropup-center")
    CDropdownToggle(color="secondary") Centered dropup
    CDropdownMenu
      CDropdownItem(href="#") Action
      CDropdownItem(href="#") Another action
      CDropdownItem(href="#") Something else here
      CDropdownDivider
      CDropdownItem(href="#") Separated link
</template>

<script setup>
import {
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
} from '@coreui/vue'
<\/script>`

const example12Code = `<template>
  <CDropdown color="secondary" direction="dropend">
    <CDropdownToggle color="secondary">Dropend</CDropdownToggle>
    <CDropdownMenu>
      <CDropdownItem href="#">Action</CDropdownItem>
      <CDropdownItem href="#">Another action</CDropdownItem>
      <CDropdownItem href="#">Something else here</CDropdownItem>
      <CDropdownDivider />
      <CDropdownItem href="#">Separated link</CDropdownItem>
    </CDropdownMenu>
  </CDropdown>
  <CDropdown color="secondary" direction="dropend">
    <CButton color="secondary">Split dropend</CButton>
    <CDropdownToggle color="secondary" split split-label="Toggle Dropend" />
    <CDropdownMenu>
      <CDropdownItem href="#">Action</CDropdownItem>
      <CDropdownItem href="#">Another action</CDropdownItem>
      <CDropdownItem href="#">Something else here</CDropdownItem>
      <CDropdownDivider />
      <CDropdownItem href="#">Separated link</CDropdownItem>
    </CDropdownMenu>
  </CDropdown>
</template>

<script setup>
import {
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CButton,
} from '@coreui/vue'
<\/script>`

const example12PugCode = `<template lang="pug">
  CDropdown(color="secondary" direction="dropend")
    CDropdownToggle(color="secondary") Dropend
    CDropdownMenu
      CDropdownItem(href="#") Action
      CDropdownItem(href="#") Another action
      CDropdownItem(href="#") Something else here
      CDropdownDivider
      CDropdownItem(href="#") Separated link
  CDropdown(color="secondary" direction="dropend")
    CButton(color="secondary") Split dropend
    CDropdownToggle(color="secondary" split split-label="Toggle Dropend")
    CDropdownMenu
      CDropdownItem(href="#") Action
      CDropdownItem(href="#") Another action
      CDropdownItem(href="#") Something else here
      CDropdownDivider
      CDropdownItem(href="#") Separated link
</template>

<script setup>
import {
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CButton,
} from '@coreui/vue'
<\/script>`

const example13Code = `<template>
  <CDropdown color="secondary" direction="dropstart">
    <CDropdownToggle color="secondary">Dropstart</CDropdownToggle>
    <CDropdownMenu>
      <CDropdownItem href="#">Action</CDropdownItem>
      <CDropdownItem href="#">Another action</CDropdownItem>
      <CDropdownItem href="#">Something else here</CDropdownItem>
      <CDropdownDivider />
      <CDropdownItem href="#">Separated link</CDropdownItem>
    </CDropdownMenu>
  </CDropdown>
  <CButtonGroup>
    <CDropdown color="secondary" direction="dropstart">
      <CDropdownToggle color="secondary" split split-label="Toggle Dropstart" />
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem href="#">Separated link</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
    <CButton color="secondary">Split dropstart</CButton>
  </CButtonGroup>
</template>

<script setup>
import {
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CButtonGroup,
  CButton,
} from '@coreui/vue'
<\/script>`

const example13PugCode = `<template lang="pug">
  CDropdown(color="secondary" direction="dropstart")
    CDropdownToggle(color="secondary") Dropstart
    CDropdownMenu
      CDropdownItem(href="#") Action
      CDropdownItem(href="#") Another action
      CDropdownItem(href="#") Something else here
      CDropdownDivider
      CDropdownItem(href="#") Separated link
  CButtonGroup
    CDropdown(color="secondary" direction="dropstart")
      CDropdownToggle(color="secondary" split split-label="Toggle Dropstart")
      CDropdownMenu
        CDropdownItem(href="#") Action
        CDropdownItem(href="#") Another action
        CDropdownItem(href="#") Something else here
        CDropdownDivider
        CDropdownItem(href="#") Separated link
    CButton(color="secondary") Split dropstart
</template>

<script setup>
import {
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CButtonGroup,
  CButton,
} from '@coreui/vue'
<\/script>`

const example14Code = `<template>
  <CDropdown color="secondary" :alignment="{ lg: 'end' }">
    <CDropdownToggle color="secondary"
      >Left-aligned but right aligned when large screen</CDropdownToggle
    >
    <CDropdownMenu>
      <CDropdownItem href="#">Action</CDropdownItem>
      <CDropdownItem href="#">Another action</CDropdownItem>
      <CDropdownItem href="#">Something else here</CDropdownItem>
      <CDropdownDivider />
      <CDropdownItem href="#">Separated link</CDropdownItem>
    </CDropdownMenu>
  </CDropdown>
</template>

<script setup>
import {
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
} from '@coreui/vue'
<\/script>`

const example14PugCode = `<template lang="pug">
  CDropdown(color="secondary" :alignment="{ lg: 'end' }")
    CDropdownToggle(color="secondary") Left-aligned but right aligned when large screen
    CDropdownMenu
      CDropdownItem(href="#") Action
      CDropdownItem(href="#") Another action
      CDropdownItem(href="#") Something else here
      CDropdownDivider
      CDropdownItem(href="#") Separated link
</template>

<script setup>
import {
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
} from '@coreui/vue'
<\/script>`

const example15Code = `<template>
  <CDropdown color="secondary" :alignment="{ xs: 'end', lg: 'start' }">
    <CDropdownToggle color="secondary"
      >Right-aligned but left aligned when large screen</CDropdownToggle
    >
    <CDropdownMenu>
      <CDropdownItem href="#">Action</CDropdownItem>
      <CDropdownItem href="#">Another action</CDropdownItem>
      <CDropdownItem href="#">Something else here</CDropdownItem>
      <CDropdownDivider />
      <CDropdownItem href="#">Separated link</CDropdownItem>
    </CDropdownMenu>
  </CDropdown>
</template>

<script setup>
import {
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
} from '@coreui/vue'
<\/script>`

const example15PugCode = `<template lang="pug">
  CDropdown(color="secondary" :alignment="{ xs: 'end', lg: 'start' }")
    CDropdownToggle(color="secondary") Right-aligned but left aligned when large screen
    CDropdownMenu
      CDropdownItem(href="#") Action
      CDropdownItem(href="#") Another action
      CDropdownItem(href="#") Something else here
      CDropdownDivider
      CDropdownItem(href="#") Separated link
</template>

<script setup>
import {
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
} from '@coreui/vue'
<\/script>`

const example16Code = `<template>
  <div class="dropdown-menu">
    <CDropdownHeader>Dropdown header</CDropdownHeader>
    <CDropdownItem href="#">Action</CDropdownItem>
    <CDropdownItem href="#">Another action</CDropdownItem>
  </div>
</template>

<script setup>
import { CDropdownHeader, CDropdownItem } from '@coreui/vue'
<\/script>`

const example16PugCode = `<template lang="pug">
  div.dropdown-menu
    CDropdownHeader Dropdown header
    CDropdownItem(href="#") Action
    CDropdownItem(href="#") Another action
</template>

<script setup>
import { CDropdownHeader, CDropdownItem } from '@coreui/vue'
<\/script>`

const example17Code = `<template>
  <div class="dropdown-menu">
    <CDropdownItem href="#">Action</CDropdownItem>
    <CDropdownItem href="#">Another action</CDropdownItem>
    <CDropdownItem href="#">Something else here</CDropdownItem>
    <CDropdownDivider />
    <CDropdownItem href="#">Separated link</CDropdownItem>
  </div>
</template>

<script setup>
import { CDropdownItem, CDropdownDivider } from '@coreui/vue'
<\/script>`

const example17PugCode = `<template lang="pug">
  div.dropdown-menu
    CDropdownItem(href="#") Action
    CDropdownItem(href="#") Another action
    CDropdownItem(href="#") Something else here
    CDropdownDivider
    CDropdownItem(href="#") Separated link
</template>

<script setup>
import { CDropdownItem, CDropdownDivider } from '@coreui/vue'
<\/script>`

const example18Code = `<template>
  <div class="border rounded p-4 text-body-secondary" style="max-width: 200px">
    <p>Some example text that's free-flowing within the dropdown menu.</p>
    <p class="mb-0">And this is more example text.</p>
  </div>
</template>

<script setup><\/script>`

const example18PugCode = `<template lang="pug">
  div.border.rounded.p-4.text-body-secondary(style="max-width: 200px")
    p Some example text that's free-flowing within the dropdown menu.
    p.mb-0 And this is more example text.
</template>

<script setup><\/script>`

const example19Code = `<template>
  <div class="dropdown-menu">
    <CForm class="px-4 py-4">
      <div class="mb-3">
        <CFormLabel for="exampleDropdownFormEmail1">Email address</CFormLabel>
        <CFormInput id="exampleDropdownFormEmail1" type="email" placeholder="email@example.com" />
      </div>
      <div class="mb-3">
        <CFormLabel for="exampleDropdownFormPassword1">Password</CFormLabel>
        <CFormInput id="exampleDropdownFormPassword1" type="password" placeholder="Password" />
      </div>
      <div class="mb-3">
        <CFormCheck id="dropdownCheck" label="Remember me" />
      </div>
      <CButton color="primary" type="submit">Sign in</CButton>
    </CForm>
    <CDropdownDivider />
    <CDropdownItem href="#">New around here? Sign up</CDropdownItem>
    <CDropdownItem href="#">Forgot password?</CDropdownItem>
  </div>
</template>

<script setup>
import {
  CForm,
  CFormLabel,
  CFormInput,
  CFormCheck,
  CButton,
  CDropdownDivider,
  CDropdownItem,
} from '@coreui/vue'
<\/script>`

const example19PugCode = `<template lang="pug">
  div.dropdown-menu
    CForm.px-4.py-4
      div.mb-3
        CFormLabel(for="exampleDropdownFormEmail1") Email address
        CFormInput#exampleDropdownFormEmail1(type="email" placeholder="email@example.com")
      div.mb-3
        CFormLabel(for="exampleDropdownFormPassword1") Password
        CFormInput#exampleDropdownFormPassword1(type="password" placeholder="Password")
      div.mb-3
        CFormCheck#dropdownCheck(label="Remember me")
      CButton(color="primary" type="submit") Sign in
    CDropdownDivider
    CDropdownItem(href="#") New around here? Sign up
    CDropdownItem(href="#") Forgot password?
</template>

<script setup>
import {
  CForm,
  CFormLabel,
  CFormInput,
  CFormCheck,
  CButton,
  CDropdownDivider,
  CDropdownItem,
} from '@coreui/vue'
<\/script>`

const example20Code = `<template>
  <div class="d-flex gap-1">
    <CDropdown :offset="[10, 20]">
      <CDropdownToggle color="secondary">Offset</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
    <CDropdown teleport>
      <CDropdownToggle color="secondary" aria-controls="dropdownMenuInTeleport">
        Teleport
      </CDropdownToggle>
      <CDropdownMenu id="dropdownMenuInTeleport">
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
    <CDropdown reference="parent">
      <CButton color="secondary">Reference</CButton>
      <CDropdownToggle color="secondary" split />
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </div>
</template>

<script setup>
import { CDropdown, CDropdownToggle, CDropdownMenu, CDropdownItem, CButton } from '@coreui/vue'
<\/script>`

const example20PugCode = `<template lang="pug">
  div.d-flex.gap-1
    CDropdown(:offset="[10, 20]")
      CDropdownToggle(color="secondary") Offset
      CDropdownMenu
        CDropdownItem(href="#") Action
        CDropdownItem(href="#") Another action
        CDropdownItem(href="#") Something else here
    CDropdown(teleport)
      CDropdownToggle(color="secondary" aria-controls="dropdownMenuInTeleport") Teleport
      CDropdownMenu#dropdownMenuInTeleport
        CDropdownItem(href="#") Action
        CDropdownItem(href="#") Another action
        CDropdownItem(href="#") Something else here
    CDropdown(reference="parent")
      CButton(color="secondary") Reference
      CDropdownToggle(color="secondary" split)
      CDropdownMenu
        CDropdownItem(href="#") Action
        CDropdownItem(href="#") Another action
        CDropdownItem(href="#") Something else here
</template>

<script setup>
import { CDropdown, CDropdownToggle, CDropdownMenu, CDropdownItem, CButton } from '@coreui/vue'
<\/script>`

const example21Code = `<template>
  <div class="d-flex gap-1">
    <CDropdown>
      <CDropdownToggle color="secondary">Default dropdown</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
    <CDropdown auto-close="inside">
      <CDropdownToggle color="secondary">Clickable inside</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
    <CDropdown auto-close="outside">
      <CDropdownToggle color="secondary">Clickable outside</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
    <CDropdown :auto-close="false">
      <CDropdownToggle color="secondary">Manual close</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  </div>
</template>

<script setup>
import { CDropdown, CDropdownToggle, CDropdownMenu, CDropdownItem } from '@coreui/vue'
<\/script>`

const example21PugCode = `<template lang="pug">
  div.d-flex.gap-1
    CDropdown
      CDropdownToggle(color="secondary") Default dropdown
      CDropdownMenu
        CDropdownItem(href="#") Action
        CDropdownItem(href="#") Another action
        CDropdownItem(href="#") Something else here
    CDropdown(auto-close="inside")
      CDropdownToggle(color="secondary") Clickable inside
      CDropdownMenu
        CDropdownItem(href="#") Action
        CDropdownItem(href="#") Another action
        CDropdownItem(href="#") Something else here
    CDropdown(auto-close="outside")
      CDropdownToggle(color="secondary") Clickable outside
      CDropdownMenu
        CDropdownItem(href="#") Action
        CDropdownItem(href="#") Another action
        CDropdownItem(href="#") Something else here
    CDropdown(:auto-close="false")
      CDropdownToggle(color="secondary") Manual close
      CDropdownMenu
        CDropdownItem(href="#") Action
        CDropdownItem(href="#") Another action
        CDropdownItem(href="#") Something else here
</template>

<script setup>
import { CDropdown, CDropdownToggle, CDropdownMenu, CDropdownItem } from '@coreui/vue'
<\/script>`

</script>
