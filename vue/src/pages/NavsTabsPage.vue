<template>
  <h2 id="base-nav">Base nav</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CNav>
      <CNavItem>
        <CNavLink href="#" active> Active </CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#" disabled> Disabled </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CNav as="nav">
      <CNavLink href="#" active> Active </CNavLink>
      <CNavLink href="#">Link</CNavLink>
      <CNavLink href="#">Link</CNavLink>
      <CNavLink href="#" disabled> Disabled </CNavLink>
    </CNav>
  </TestDocCard>
  <h2 id="available-styles">Available styles</h2>
  <h3 id="horizontal-alignment">Horizontal alignment</h3>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CNav class="justify-content-center">
      <CNavItem>
        <CNavLink href="#" active> Active </CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#" disabled> Disabled </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CNav class="justify-content-end">
      <CNavItem>
        <CNavLink href="#" active> Active </CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#" disabled> Disabled </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <h3 id="vertical">Vertical</h3>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CNav class="flex-column">
      <CNavItem>
        <CNavLink href="#" active> Active </CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#" disabled> Disabled </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <h3 id="tabs">Tabs</h3>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CNav variant="tabs">
      <CNavItem>
        <CNavLink href="#" active> Active </CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#" disabled> Disabled </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <h3 id="pills">Pills</h3>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CNav variant="pills">
      <CNavItem>
        <CNavLink href="#" active> Active </CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#" disabled> Disabled </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <h3 id="underline">Underline</h3>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <CNav variant="underline">
      <CNavItem>
        <CNavLink href="#" active> Active </CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#" disabled> Disabled </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <h3 id="underline-border">Underline border</h3>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <CNav variant="underline-border">
      <CNavItem>
        <CNavLink href="#" active> Active </CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#" disabled> Disabled </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <h3 id="enclosed">Enclosed</h3>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <CNav variant="enclosed">
      <CNavItem>
        <CNavLink href="#" active> Active </CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#" disabled> Disabled </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <h3 id="enclosed-pills">Enclosed pills</h3>
  <TestDocCard :code="example11Code" :pug-code="example11PugCode">
    <CNav variant="enclosed-pills">
      <CNavItem>
        <CNavLink href="#" active> Active </CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#" disabled> Disabled </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <h3 id="fill-and-justify">Fill and justify</h3>
  <TestDocCard :code="example12Code" :pug-code="example12PugCode">
    <CNav variant="pills" layout="fill">
      <CNavItem>
        <CNavLink href="#" active> Active </CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#" disabled> Disabled </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <TestDocCard :code="example13Code" :pug-code="example13PugCode">
    <CNav variant="pills" layout="justified">
      <CNavItem>
        <CNavLink href="#" active> Active </CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#" disabled> Disabled </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <h2 id="working-with-flex-utilities">Working with flex utilities</h2>
  <TestDocCard :code="example14Code" :pug-code="example14PugCode">
    <CNav as="nav" variant="pills" class="flex-column flex-sm-row">
      <CNavLink href="#" active> Active </CNavLink>
      <CNavLink href="#">Link</CNavLink>
      <CNavLink href="#">Link</CNavLink>
      <CNavLink href="#" disabled> Disabled </CNavLink>
    </CNav>
  </TestDocCard>
  <h2 id="using-dropdowns">Using dropdowns</h2>
  <h3 id="tabs-with-dropdowns">Tabs with dropdowns</h3>
  <TestDocCard :code="example15Code" :pug-code="example15PugCode">
    <CNav>
      <CNavItem>
        <CNavLink href="#" active> Active </CNavLink>
      </CNavItem>
      <CDropdown variant="nav-item">
        <CDropdownToggle color="secondary">Dropdown button</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem href="#">Action</CDropdownItem>
          <CDropdownItem href="#">Another action</CDropdownItem>
          <CDropdownItem href="#">Something else here</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#" disabled> Disabled </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <h3 id="pills-with-dropdowns">Pills with dropdowns</h3>
  <TestDocCard :code="example16Code" :pug-code="example16PugCode">
    <CNav variant="pills">
      <CNavItem>
        <CNavLink href="#" active> Active </CNavLink>
      </CNavItem>
      <CDropdown variant="nav-item">
        <CDropdownToggle color="secondary">Dropdown button</CDropdownToggle>
        <CDropdownMenu>
          <CDropdownItem href="#">Action</CDropdownItem>
          <CDropdownItem href="#">Another action</CDropdownItem>
          <CDropdownItem href="#">Something else here</CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
      <CNavItem>
        <CNavLink href="#">Link</CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink href="#" disabled> Disabled </CNavLink>
      </CNavItem>
    </CNav>
  </TestDocCard>
  <h2 id="tab-panes">Tab panes</h2>
  <TestDocCard :code="example17Code" :pug-code="example17PugCode">
    <CNav variant="tabs" role="tablist">
      <CNavItem>
        <CNavLink
          href="javascript:void(0);"
          :active="tabPaneActiveKey === 1"
          @click="
            () => {
              tabPaneActiveKey = 1
            }
          "
        >
          Home
        </CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink
          href="javascript:void(0);"
          :active="tabPaneActiveKey === 2"
          @click="
            () => {
              tabPaneActiveKey = 2
            }
          "
        >
          Profile
        </CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink
          href="javascript:void(0);"
          :active="tabPaneActiveKey === 3"
          @click="
            () => {
              tabPaneActiveKey = 3
            }
          "
        >
          Contact
        </CNavLink>
      </CNavItem>
    </CNav>
    <CTabContent>
      <CTabPane role="tabpanel" aria-labelledby="home-tab" :visible="tabPaneActiveKey === 1">
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown
        aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan
        helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi,
        qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis
        cardigan american apparel, butcher voluptate nisi qui.
      </CTabPane>
      <CTabPane role="tabpanel" aria-labelledby="profile-tab" :visible="tabPaneActiveKey === 2">
        Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid.
        Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four
        loko farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer
        mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore
        aesthetic magna delectus mollit. Keytar helvetica VHS salvia yr, vero magna velit sapiente
        labore stumptown. Vegan fanny pack odio cillum wes anderson 8-bit, sustainable jean shorts
        beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester stumptown, tumblr
        butcher vero sint qui sapiente accusamus tattooed echo park.
      </CTabPane>
      <CTabPane role="tabpanel" aria-labelledby="contact-tab" :visible="tabPaneActiveKey === 3">
        Etsy mixtape wayfarers, ethical wes anderson tofu before they sold out mcsweeney's organic
        lomo retro fanny pack lo-fi farm-to-table readymade. Messenger bag gentrify pitchfork tattooed
        craft beer, iphone skateboard locavore carles etsy salvia banksy hoodie helvetica. DIY synth
        PBR banksy irony. Leggings gentrify squid 8-bit cred pitchfork. Williamsburg banh mi whatever
        gluten-free, carles pitchfork biodiesel fixie etsy retro mlkshk vice blog. Scenester cred you
        probably haven't heard of them, vinyl craft beer blog stumptown. Pitchfork sustainable tofu
        synth chambray yr.
      </CTabPane>
    </CTabContent>
  </TestDocCard>
  <TestDocCard :code="example18Code" :pug-code="example18PugCode">
    <CNav variant="pills" role="tablist">
      <CNavItem>
        <CNavLink
          href="javascript:void(0);"
          :active="tabPanePillsActiveKey === 1"
          @click="
            () => {
              tabPanePillsActiveKey = 1
            }
          "
        >
          Home
        </CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink
          href="javascript:void(0);"
          :active="tabPanePillsActiveKey === 2"
          @click="
            () => {
              tabPanePillsActiveKey = 2
            }
          "
        >
          Profile
        </CNavLink>
      </CNavItem>
      <CNavItem>
        <CNavLink
          href="javascript:void(0);"
          :active="tabPanePillsActiveKey === 3"
          @click="
            () => {
              tabPanePillsActiveKey = 3
            }
          "
        >
          Contact
        </CNavLink>
      </CNavItem>
    </CNav>
    <CTabContent>
      <CTabPane role="tabpanel" aria-labelledby="home-tab" :visible="tabPanePillsActiveKey === 1">
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown
        aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan
        helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi,
        qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis
        cardigan american apparel, butcher voluptate nisi qui.
      </CTabPane>
      <CTabPane role="tabpanel" aria-labelledby="profile-tab" :visible="tabPanePillsActiveKey === 2">
        Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid.
        Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four
        loko farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer
        mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore
        aesthetic magna delectus mollit. Keytar helvetica VHS salvia yr, vero magna velit sapiente
        labore stumptown. Vegan fanny pack odio cillum wes anderson 8-bit, sustainable jean shorts
        beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester stumptown, tumblr
        butcher vero sint qui sapiente accusamus tattooed echo park.
      </CTabPane>
      <CTabPane role="tabpanel" aria-labelledby="contact-tab" :visible="tabPanePillsActiveKey === 3">
        Etsy mixtape wayfarers, ethical wes anderson tofu before they sold out mcsweeney's organic
        lomo retro fanny pack lo-fi farm-to-table readymade. Messenger bag gentrify pitchfork tattooed
        craft beer, iphone skateboard locavore carles etsy salvia banksy hoodie helvetica. DIY synth
        PBR banksy irony. Leggings gentrify squid 8-bit cred pitchfork. Williamsburg banh mi whatever
        gluten-free, carles pitchfork biodiesel fixie etsy retro mlkshk vice blog. Scenester cred you
        probably haven't heard of them, vinyl craft beer blog stumptown. Pitchfork sustainable tofu
        synth chambray yr.
      </CTabPane>
    </CTabContent>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import CNav from '@/coreui/components/CNav.vue'
import CNavItem from '@/coreui/components/CNavItem.vue'
import CNavLink from '@/coreui/components/CNavLink.vue'
import CDropdown from '@/coreui/components/CDropdown.vue'
import CDropdownToggle from '@/coreui/components/CDropdownToggle.vue'
import CDropdownMenu from '@/coreui/components/CDropdownMenu.vue'
import CDropdownItem from '@/coreui/components/CDropdownItem.vue'
import CTabContent from '@/coreui/components/CTabContent.vue'
import CTabPane from '@/coreui/components/CTabPane.vue'

// example 17
const tabPaneActiveKey = ref(1)

// example 18
const tabPanePillsActiveKey = ref(1)

// ---- example code: generated verbatim from doc/navs-tabs.md; do not edit by hand ----
const example1Code = `<template>
  <CNav>
    <CNavItem>
      <CNavLink href="#" active> Active </CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#" disabled> Disabled </CNavLink>
    </CNavItem>
  </CNav>
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CNav
    CNavItem
      CNavLink(href="#" active) Active
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#" disabled) Disabled
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CNav as="nav">
    <CNavLink href="#" active> Active </CNavLink>
    <CNavLink href="#">Link</CNavLink>
    <CNavLink href="#">Link</CNavLink>
    <CNavLink href="#" disabled> Disabled </CNavLink>
  </CNav>
</template>

<script setup>
import { CNav, CNavLink } from '@coreui/vue'
<\/script>`

const example2PugCode = `<template lang="pug">
  CNav(as="nav")
    CNavLink(href="#" active) Active
    CNavLink(href="#") Link
    CNavLink(href="#") Link
    CNavLink(href="#" disabled) Disabled
</template>

<script setup>
import { CNav, CNavLink } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <CNav class="justify-content-center">
    <CNavItem>
      <CNavLink href="#" active> Active </CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#" disabled> Disabled </CNavLink>
    </CNavItem>
  </CNav>
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  CNav.justify-content-center
    CNavItem
      CNavLink(href="#" active) Active
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#" disabled) Disabled
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CNav class="justify-content-end">
    <CNavItem>
      <CNavLink href="#" active> Active </CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#" disabled> Disabled </CNavLink>
    </CNavItem>
  </CNav>
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  CNav.justify-content-end
    CNavItem
      CNavLink(href="#" active) Active
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#" disabled) Disabled
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CNav class="flex-column">
    <CNavItem>
      <CNavLink href="#" active> Active </CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#" disabled> Disabled </CNavLink>
    </CNavItem>
  </CNav>
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example5PugCode = `<template lang="pug">
  CNav.flex-column
    CNavItem
      CNavLink(href="#" active) Active
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#" disabled) Disabled
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <CNav variant="tabs">
    <CNavItem>
      <CNavLink href="#" active> Active </CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#" disabled> Disabled </CNavLink>
    </CNavItem>
  </CNav>
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example6PugCode = `<template lang="pug">
  CNav(variant="tabs")
    CNavItem
      CNavLink(href="#" active) Active
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#" disabled) Disabled
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example7Code = `<template>
  <CNav variant="pills">
    <CNavItem>
      <CNavLink href="#" active> Active </CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#" disabled> Disabled </CNavLink>
    </CNavItem>
  </CNav>
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example7PugCode = `<template lang="pug">
  CNav(variant="pills")
    CNavItem
      CNavLink(href="#" active) Active
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#" disabled) Disabled
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example8Code = `<template>
  <CNav variant="underline">
    <CNavItem>
      <CNavLink href="#" active> Active </CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#" disabled> Disabled </CNavLink>
    </CNavItem>
  </CNav>
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example8PugCode = `<template lang="pug">
  CNav(variant="underline")
    CNavItem
      CNavLink(href="#" active) Active
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#" disabled) Disabled
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example9Code = `<template>
  <CNav variant="underline-border">
    <CNavItem>
      <CNavLink href="#" active> Active </CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#" disabled> Disabled </CNavLink>
    </CNavItem>
  </CNav>
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example9PugCode = `<template lang="pug">
  CNav(variant="underline-border")
    CNavItem
      CNavLink(href="#" active) Active
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#" disabled) Disabled
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example10Code = `<template>
  <CNav variant="enclosed">
    <CNavItem>
      <CNavLink href="#" active> Active </CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#" disabled> Disabled </CNavLink>
    </CNavItem>
  </CNav>
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example10PugCode = `<template lang="pug">
  CNav(variant="enclosed")
    CNavItem
      CNavLink(href="#" active) Active
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#" disabled) Disabled
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example11Code = `<template>
  <CNav variant="enclosed-pills">
    <CNavItem>
      <CNavLink href="#" active> Active </CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#" disabled> Disabled </CNavLink>
    </CNavItem>
  </CNav>
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example11PugCode = `<template lang="pug">
  CNav(variant="enclosed-pills")
    CNavItem
      CNavLink(href="#" active) Active
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#" disabled) Disabled
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example12Code = `<template>
  <CNav variant="pills" layout="fill">
    <CNavItem>
      <CNavLink href="#" active> Active </CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#" disabled> Disabled </CNavLink>
    </CNavItem>
  </CNav>
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example12PugCode = `<template lang="pug">
  CNav(variant="pills" layout="fill")
    CNavItem
      CNavLink(href="#" active) Active
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#" disabled) Disabled
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example13Code = `<template>
  <CNav variant="pills" layout="justified">
    <CNavItem>
      <CNavLink href="#" active> Active </CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#" disabled> Disabled </CNavLink>
    </CNavItem>
  </CNav>
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example13PugCode = `<template lang="pug">
  CNav(variant="pills" layout="justified")
    CNavItem
      CNavLink(href="#" active) Active
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#" disabled) Disabled
</template>

<script setup>
import { CNav, CNavItem, CNavLink } from '@coreui/vue'
<\/script>`

const example14Code = `<template>
  <CNav as="nav" variant="pills" class="flex-column flex-sm-row">
    <CNavLink href="#" active> Active </CNavLink>
    <CNavLink href="#">Link</CNavLink>
    <CNavLink href="#">Link</CNavLink>
    <CNavLink href="#" disabled> Disabled </CNavLink>
  </CNav>
</template>

<script setup>
import { CNav, CNavLink } from '@coreui/vue'
<\/script>`

const example14PugCode = `<template lang="pug">
  CNav.flex-column.flex-sm-row(as="nav" variant="pills")
    CNavLink(href="#" active) Active
    CNavLink(href="#") Link
    CNavLink(href="#") Link
    CNavLink(href="#" disabled) Disabled
</template>

<script setup>
import { CNav, CNavLink } from '@coreui/vue'
<\/script>`

const example15Code = `<template>
  <CNav>
    <CNavItem>
      <CNavLink href="#" active> Active </CNavLink>
    </CNavItem>
    <CDropdown variant="nav-item">
      <CDropdownToggle color="secondary">Dropdown button</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#" disabled> Disabled </CNavLink>
    </CNavItem>
  </CNav>
</template>

<script setup>
import {
  CNav,
  CNavItem,
  CNavLink,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
} from '@coreui/vue'
<\/script>`

const example15PugCode = `<template lang="pug">
  CNav
    CNavItem
      CNavLink(href="#" active) Active
    CDropdown(variant="nav-item")
      CDropdownToggle(color="secondary") Dropdown button
      CDropdownMenu
        CDropdownItem(href="#") Action
        CDropdownItem(href="#") Another action
        CDropdownItem(href="#") Something else here
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#" disabled) Disabled
</template>

<script setup>
import {
  CNav,
  CNavItem,
  CNavLink,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
} from '@coreui/vue'
<\/script>`

const example16Code = `<template>
  <CNav variant="pills">
    <CNavItem>
      <CNavLink href="#" active> Active </CNavLink>
    </CNavItem>
    <CDropdown variant="nav-item">
      <CDropdownToggle color="secondary">Dropdown button</CDropdownToggle>
      <CDropdownMenu>
        <CDropdownItem href="#">Action</CDropdownItem>
        <CDropdownItem href="#">Another action</CDropdownItem>
        <CDropdownItem href="#">Something else here</CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
    <CNavItem>
      <CNavLink href="#">Link</CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink href="#" disabled> Disabled </CNavLink>
    </CNavItem>
  </CNav>
</template>

<script setup>
import {
  CNav,
  CNavItem,
  CNavLink,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
} from '@coreui/vue'
<\/script>`

const example16PugCode = `<template lang="pug">
  CNav(variant="pills")
    CNavItem
      CNavLink(href="#" active) Active
    CDropdown(variant="nav-item")
      CDropdownToggle(color="secondary") Dropdown button
      CDropdownMenu
        CDropdownItem(href="#") Action
        CDropdownItem(href="#") Another action
        CDropdownItem(href="#") Something else here
    CNavItem
      CNavLink(href="#") Link
    CNavItem
      CNavLink(href="#" disabled) Disabled
</template>

<script setup>
import {
  CNav,
  CNavItem,
  CNavLink,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
} from '@coreui/vue'
<\/script>`

const example17Code = `<template>
  <CNav variant="tabs" role="tablist">
    <CNavItem>
      <CNavLink
        href="javascript:void(0);"
        :active="tabPaneActiveKey === 1"
        @click="
          () => {
            tabPaneActiveKey = 1
          }
        "
      >
        Home
      </CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink
        href="javascript:void(0);"
        :active="tabPaneActiveKey === 2"
        @click="
          () => {
            tabPaneActiveKey = 2
          }
        "
      >
        Profile
      </CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink
        href="javascript:void(0);"
        :active="tabPaneActiveKey === 3"
        @click="
          () => {
            tabPaneActiveKey = 3
          }
        "
      >
        Contact
      </CNavLink>
    </CNavItem>
  </CNav>
  <CTabContent>
    <CTabPane role="tabpanel" aria-labelledby="home-tab" :visible="tabPaneActiveKey === 1">
      Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown
      aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan
      helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi,
      qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis
      cardigan american apparel, butcher voluptate nisi qui.
    </CTabPane>
    <CTabPane role="tabpanel" aria-labelledby="profile-tab" :visible="tabPaneActiveKey === 2">
      Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid.
      Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four
      loko farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer
      mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore
      aesthetic magna delectus mollit. Keytar helvetica VHS salvia yr, vero magna velit sapiente
      labore stumptown. Vegan fanny pack odio cillum wes anderson 8-bit, sustainable jean shorts
      beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester stumptown, tumblr
      butcher vero sint qui sapiente accusamus tattooed echo park.
    </CTabPane>
    <CTabPane role="tabpanel" aria-labelledby="contact-tab" :visible="tabPaneActiveKey === 3">
      Etsy mixtape wayfarers, ethical wes anderson tofu before they sold out mcsweeney's organic
      lomo retro fanny pack lo-fi farm-to-table readymade. Messenger bag gentrify pitchfork tattooed
      craft beer, iphone skateboard locavore carles etsy salvia banksy hoodie helvetica. DIY synth
      PBR banksy irony. Leggings gentrify squid 8-bit cred pitchfork. Williamsburg banh mi whatever
      gluten-free, carles pitchfork biodiesel fixie etsy retro mlkshk vice blog. Scenester cred you
      probably haven't heard of them, vinyl craft beer blog stumptown. Pitchfork sustainable tofu
      synth chambray yr.
    </CTabPane>
  </CTabContent>
</template>

<script setup>
import { CNav, CNavItem, CNavLink, CTabContent, CTabPane } from '@coreui/vue'
import { ref } from 'vue'
const tabPaneActiveKey = ref(1)
<\/script>`

const example17PugCode = `<template lang="pug">
  CNav(variant="tabs" role="tablist")
    CNavItem
      CNavLink(
        href="javascript:void(0);"
        :active="tabPaneActiveKey === 1"
        @click=\`
              () => {
                tabPaneActiveKey = 1
              }
            \`
      )
        | Home
    CNavItem
      CNavLink(
        href="javascript:void(0);"
        :active="tabPaneActiveKey === 2"
        @click=\`
              () => {
                tabPaneActiveKey = 2
              }
            \`
      )
        | Profile
    CNavItem
      CNavLink(
        href="javascript:void(0);"
        :active="tabPaneActiveKey === 3"
        @click=\`
              () => {
                tabPaneActiveKey = 3
              }
            \`
      )
        | Contact
  CTabContent
    CTabPane(role="tabpanel" aria-labelledby="home-tab" :visible="tabPaneActiveKey === 1")
      | Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
    CTabPane(role="tabpanel" aria-labelledby="profile-tab" :visible="tabPaneActiveKey === 2")
      | Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid. Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four loko farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore aesthetic magna delectus mollit. Keytar helvetica VHS salvia yr, vero magna velit sapiente labore stumptown. Vegan fanny pack odio cillum wes anderson 8-bit, sustainable jean shorts beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester stumptown, tumblr butcher vero sint qui sapiente accusamus tattooed echo park.
    CTabPane(role="tabpanel" aria-labelledby="contact-tab" :visible="tabPaneActiveKey === 3")
      | Etsy mixtape wayfarers, ethical wes anderson tofu before they sold out mcsweeney's organic lomo retro fanny pack lo-fi farm-to-table readymade. Messenger bag gentrify pitchfork tattooed craft beer, iphone skateboard locavore carles etsy salvia banksy hoodie helvetica. DIY synth PBR banksy irony. Leggings gentrify squid 8-bit cred pitchfork. Williamsburg banh mi whatever gluten-free, carles pitchfork biodiesel fixie etsy retro mlkshk vice blog. Scenester cred you probably haven't heard of them, vinyl craft beer blog stumptown. Pitchfork sustainable tofu synth chambray yr.
</template>

<script setup>
import { CNav, CNavItem, CNavLink, CTabContent, CTabPane } from '@coreui/vue'
import { ref } from 'vue'
const tabPaneActiveKey = ref(1)
<\/script>`

const example18Code = `<template>
  <CNav variant="pills" role="tablist">
    <CNavItem>
      <CNavLink
        href="javascript:void(0);"
        :active="tabPanePillsActiveKey === 1"
        @click="
          () => {
            tabPanePillsActiveKey = 1
          }
        "
      >
        Home
      </CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink
        href="javascript:void(0);"
        :active="tabPanePillsActiveKey === 2"
        @click="
          () => {
            tabPanePillsActiveKey = 2
          }
        "
      >
        Profile
      </CNavLink>
    </CNavItem>
    <CNavItem>
      <CNavLink
        href="javascript:void(0);"
        :active="tabPanePillsActiveKey === 3"
        @click="
          () => {
            tabPanePillsActiveKey = 3
          }
        "
      >
        Contact
      </CNavLink>
    </CNavItem>
  </CNav>
  <CTabContent>
    <CTabPane role="tabpanel" aria-labelledby="home-tab" :visible="tabPanePillsActiveKey === 1">
      Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown
      aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan
      helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi,
      qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis
      cardigan american apparel, butcher voluptate nisi qui.
    </CTabPane>
    <CTabPane role="tabpanel" aria-labelledby="profile-tab" :visible="tabPanePillsActiveKey === 2">
      Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid.
      Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four
      loko farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer
      mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore
      aesthetic magna delectus mollit. Keytar helvetica VHS salvia yr, vero magna velit sapiente
      labore stumptown. Vegan fanny pack odio cillum wes anderson 8-bit, sustainable jean shorts
      beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester stumptown, tumblr
      butcher vero sint qui sapiente accusamus tattooed echo park.
    </CTabPane>
    <CTabPane role="tabpanel" aria-labelledby="contact-tab" :visible="tabPanePillsActiveKey === 3">
      Etsy mixtape wayfarers, ethical wes anderson tofu before they sold out mcsweeney's organic
      lomo retro fanny pack lo-fi farm-to-table readymade. Messenger bag gentrify pitchfork tattooed
      craft beer, iphone skateboard locavore carles etsy salvia banksy hoodie helvetica. DIY synth
      PBR banksy irony. Leggings gentrify squid 8-bit cred pitchfork. Williamsburg banh mi whatever
      gluten-free, carles pitchfork biodiesel fixie etsy retro mlkshk vice blog. Scenester cred you
      probably haven't heard of them, vinyl craft beer blog stumptown. Pitchfork sustainable tofu
      synth chambray yr.
    </CTabPane>
  </CTabContent>
</template>

<script setup>
import { CNav, CNavItem, CNavLink, CTabContent, CTabPane } from '@coreui/vue'
import { ref } from 'vue'
const tabPanePillsActiveKey = ref(1)
<\/script>`

const example18PugCode = `<template lang="pug">
  CNav(variant="pills" role="tablist")
    CNavItem
      CNavLink(
        href="javascript:void(0);"
        :active="tabPanePillsActiveKey === 1"
        @click=\`
              () => {
                tabPanePillsActiveKey = 1
              }
            \`
      )
        | Home
    CNavItem
      CNavLink(
        href="javascript:void(0);"
        :active="tabPanePillsActiveKey === 2"
        @click=\`
              () => {
                tabPanePillsActiveKey = 2
              }
            \`
      )
        | Profile
    CNavItem
      CNavLink(
        href="javascript:void(0);"
        :active="tabPanePillsActiveKey === 3"
        @click=\`
              () => {
                tabPanePillsActiveKey = 3
              }
            \`
      )
        | Contact
  CTabContent
    CTabPane(
      role="tabpanel"
      aria-labelledby="home-tab"
      :visible="tabPanePillsActiveKey === 1"
    )
      | Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
    CTabPane(
      role="tabpanel"
      aria-labelledby="profile-tab"
      :visible="tabPanePillsActiveKey === 2"
    )
      | Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid. Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four loko farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore aesthetic magna delectus mollit. Keytar helvetica VHS salvia yr, vero magna velit sapiente labore stumptown. Vegan fanny pack odio cillum wes anderson 8-bit, sustainable jean shorts beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester stumptown, tumblr butcher vero sint qui sapiente accusamus tattooed echo park.
    CTabPane(
      role="tabpanel"
      aria-labelledby="contact-tab"
      :visible="tabPanePillsActiveKey === 3"
    )
      | Etsy mixtape wayfarers, ethical wes anderson tofu before they sold out mcsweeney's organic lomo retro fanny pack lo-fi farm-to-table readymade. Messenger bag gentrify pitchfork tattooed craft beer, iphone skateboard locavore carles etsy salvia banksy hoodie helvetica. DIY synth PBR banksy irony. Leggings gentrify squid 8-bit cred pitchfork. Williamsburg banh mi whatever gluten-free, carles pitchfork biodiesel fixie etsy retro mlkshk vice blog. Scenester cred you probably haven't heard of them, vinyl craft beer blog stumptown. Pitchfork sustainable tofu synth chambray yr.
</template>

<script setup>
import { CNav, CNavItem, CNavLink, CTabContent, CTabPane } from '@coreui/vue'
import { ref } from 'vue'
const tabPanePillsActiveKey = ref(1)
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CNav',
    props: [
      { name: 'as', type: 'string', default: "'ul'", desc: '要渲染的 HTML 標籤。' },
      {
        name: 'layout',
        type: "'fill' | 'justified'",
        desc: '排列方式：fill 依內容撐滿整列，justified 等寬撐滿整列。'
      },
      {
        name: 'variant',
        type: "'enclosed' | 'enclosed-pills' | 'pills' | 'tabs' | 'underline' | 'underline-border'",
        desc: '導覽樣式；enclosed-pills 會同時套用 nav-enclosed 與 nav-enclosed-pills。'
      }
    ]
  },
  {
    name: 'CNavItem',
    note: 'inheritAttrs 為 false：根元素（as，預設 li）只會套用 class prop；其餘屬性與事件不會落在 li，僅在有設定 href 時才轉給內層的 CNavLink（a），沒有 href 時會被丟棄。active、disabled 同樣只在有 href 時才傳給 CNavLink。',
    props: [
      { name: 'active', type: 'boolean', default: 'false', desc: '是否為啟用狀態；僅在設定 href 時傳給內層 CNavLink。' },
      { name: 'as', type: 'string', default: "'li'", desc: '根元素的 HTML 標籤。' },
      { name: 'class', type: 'string', desc: '附加在 nav-item 根元素上的 class。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '是否停用；僅在設定 href 時傳給內層 CNavLink。' },
      { name: 'href', type: 'string', desc: '設定後會在 nav-item 內自動渲染 CNavLink，並以 default slot 作為連結內容；未設定則 default slot 直接渲染在 nav-item 內。' }
    ]
  },
  {
    name: 'CNavLink',
    props: [
      { name: 'active', type: 'boolean', default: 'false', desc: '是否為啟用狀態，套用 active class 與 aria-current="page"。' },
      { name: 'as', type: 'string', default: "'a'", desc: '要渲染的 HTML 標籤。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '是否停用，套用 disabled class；as 為 a 時另加 aria-disabled 並移出 Tab 順序。' },
      { name: 'href', type: 'string', desc: '連結網址；值為空字串或 # 時點擊會阻止預設跳轉。' }
    ]
  },
  {
    name: 'CTabPane',
    props: [
      { name: 'transition', type: 'boolean', default: 'true', desc: '切換時是否使用淡入淡出動畫。' },
      { name: 'visible', type: 'boolean', default: 'false', desc: '是否顯示此分頁面板，由父層自行控制。' }
    ],
    events: [
      { name: 'show', desc: '面板開始顯示時觸發。' },
      { name: 'hide', desc: '面板開始隱藏時觸發。' }
    ]
  }
]

</script>
