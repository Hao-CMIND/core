<template>
  <h2 id="example">Example</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CTabs active-item-key="profile">
      <CTabList variant="tabs">
        <CTab item-key="home">Home</CTab>
        <CTab item-key="profile">Profile</CTab>
        <CTab item-key="contact">Contact</CTab>
        <CTab disabled item-key="disabled">Disabled</CTab>
      </CTabList>
      <CTabContent>
        <CTabPanel class="p-3" item-key="home"> Home tab content </CTabPanel>
        <CTabPanel class="p-3" item-key="profile"> Profile tab content </CTabPanel>
        <CTabPanel class="p-3" item-key="contact"> Contact tab content </CTabPanel>
        <CTabPanel class="p-3" item-key="disabled"> Disabled tab content </CTabPanel>
      </CTabContent>
    </CTabs>
  </TestDocCard>
  <h2 id="available-styles">Available styles</h2>
  <h3 id="unstyled">Unstyled</h3>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CTabs active-item-key="profile">
      <CTabList>
        <CTab item-key="home">Home</CTab>
        <CTab item-key="profile">Profile</CTab>
        <CTab item-key="contact">Contact</CTab>
        <CTab disabled item-key="disabled">Disabled</CTab>
      </CTabList>
      <CTabContent>
        <CTabPanel class="p-3" item-key="home"> Home tab content </CTabPanel>
        <CTabPanel class="p-3" item-key="profile"> Profile tab content </CTabPanel>
        <CTabPanel class="p-3" item-key="contact"> Contact tab content </CTabPanel>
        <CTabPanel class="p-3" item-key="disabled"> Disabled tab content </CTabPanel>
      </CTabContent>
    </CTabs>
  </TestDocCard>
  <h3 id="pills">Pills</h3>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CTabs :active-item-key="2">
      <CTabList variant="pills">
        <CTab aria-controls="home-tab-pane" :item-key="1">Home</CTab>
        <CTab aria-controls="profile-tab-pane" :item-key="2">Profile</CTab>
        <CTab aria-controls="contact-tab-pane" :item-key="3">Contact</CTab>
        <CTab aria-controls="disabled-tab-pane" disabled :item-key="4">Disabled</CTab>
      </CTabList>
      <CTabContent>
        <CTabPanel class="p-3" aria-labelledby="home-tab-pane" :item-key="1">
          Home tab content
        </CTabPanel>
        <CTabPanel class="p-3" aria-labelledby="profile-tab-pane" :item-key="2">
          Profile tab content
        </CTabPanel>
        <CTabPanel class="p-3" aria-labelledby="contact-tab-pane" :item-key="3">
          Contact tab content
        </CTabPanel>
        <CTabPanel class="p-3" aria-labelledby="disabled-tab-pane" :item-key="4">
          Disabled tab content
        </CTabPanel>
      </CTabContent>
    </CTabs>
  </TestDocCard>
  <h3 id="underline">Underline</h3>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CTabs :active-item-key="2">
      <CTabList variant="underline">
        <CTab aria-controls="home-tab-pane" :item-key="1">Home</CTab>
        <CTab aria-controls="profile-tab-pane" :item-key="2">Profile</CTab>
        <CTab aria-controls="contact-tab-pane" :item-key="3">Contact</CTab>
        <CTab aria-controls="disabled-tab-pane" disabled :item-key="4">Disabled</CTab>
      </CTabList>
      <CTabContent>
        <CTabPanel class="py-3" aria-labelledby="home-tab-pane" :item-key="1">
          Home tab content
        </CTabPanel>
        <CTabPanel class="py-3" aria-labelledby="profile-tab-pane" :item-key="2">
          Profile tab content
        </CTabPanel>
        <CTabPanel class="py-3" aria-labelledby="contact-tab-pane" :item-key="3">
          Contact tab content
        </CTabPanel>
        <CTabPanel class="py-3" aria-labelledby="disabled-tab-pane" :item-key="4">
          Disabled tab content
        </CTabPanel>
      </CTabContent>
    </CTabs>
  </TestDocCard>
  <h3 id="underline-border">Underline border</h3>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CTabs :active-item-key="2">
      <CTabList variant="underline-border">
        <CTab aria-controls="home-tab-pane" :item-key="1">Home</CTab>
        <CTab aria-controls="profile-tab-pane" :item-key="2">Profile</CTab>
        <CTab aria-controls="contact-tab-pane" :item-key="3">Contact</CTab>
        <CTab aria-controls="disabled-tab-pane" disabled :item-key="4">Disabled</CTab>
      </CTabList>
      <CTabContent>
        <CTabPanel class="py-3" aria-labelledby="home-tab-pane" :item-key="1">
          Home tab content
        </CTabPanel>
        <CTabPanel class="py-3" aria-labelledby="profile-tab-pane" :item-key="2">
          Profile tab content
        </CTabPanel>
        <CTabPanel class="py-3" aria-labelledby="contact-tab-pane" :item-key="3">
          Contact tab content
        </CTabPanel>
        <CTabPanel class="py-3" aria-labelledby="disabled-tab-pane" :item-key="4">
          Disabled tab content
        </CTabPanel>
      </CTabContent>
    </CTabs>
  </TestDocCard>
  <h3 id="enclosed">Enclosed</h3>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CTabs :active-item-key="1">
      <CTabList variant="enclosed">
        <CTab aria-controls="home-tab-pane" :item-key="1">Home</CTab>
        <CTab aria-controls="profile-tab-pane" :item-key="2">Profile</CTab>
        <CTab aria-controls="contact-tab-pane" :item-key="3">Contact</CTab>
        <CTab aria-controls="disabled-tab-pane" disabled :item-key="4">Disabled</CTab>
      </CTabList>
      <CTabContent>
        <CTabPanel class="py-3" aria-labelledby="home-tab-pane" :item-key="1">
          Home tab content
        </CTabPanel>
        <CTabPanel class="py-3" aria-labelledby="profile-tab-pane" :item-key="2">
          Profile tab content
        </CTabPanel>
        <CTabPanel class="py-3" aria-labelledby="contact-tab-pane" :item-key="3">
          Contact tab content
        </CTabPanel>
        <CTabPanel class="py-3" aria-labelledby="disabled-tab-pane" :item-key="4">
          Disabled tab content
        </CTabPanel>
      </CTabContent>
    </CTabs>
  </TestDocCard>
  <h3 id="enclosed-pills">Enclosed pills</h3>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CTabs :active-item-key="1">
      <CTabList variant="enclosed-pills">
        <CTab aria-controls="home-tab-pane" :item-key="1">Home</CTab>
        <CTab aria-controls="profile-tab-pane" :item-key="2">Profile</CTab>
        <CTab aria-controls="contact-tab-pane" :item-key="3">Contact</CTab>
        <CTab aria-controls="disabled-tab-pane" disabled :item-key="4">Disabled</CTab>
      </CTabList>
      <CTabContent>
        <CTabPanel class="py-3" aria-labelledby="home-tab-pane" :item-key="1">
          Home tab content
        </CTabPanel>
        <CTabPanel class="py-3" aria-labelledby="profile-tab-pane" :item-key="2">
          Profile tab content
        </CTabPanel>
        <CTabPanel class="py-3" aria-labelledby="contact-tab-pane" :item-key="3">
          Contact tab content
        </CTabPanel>
        <CTabPanel class="py-3" aria-labelledby="disabled-tab-pane" :item-key="4">
          Disabled tab content
        </CTabPanel>
      </CTabContent>
    </CTabs>
  </TestDocCard>
  <h3 id="fill-and-justify">Fill and justify</h3>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <CTabs :active-item-key="2">
      <CTabList variant="tabs" layout="fill">
        <CTab aria-controls="home-tab-pane" :item-key="1">Home</CTab>
        <CTab aria-controls="profile-tab-pane" :item-key="2">Profile tab with longer content</CTab>
        <CTab aria-controls="contact-tab-pane" :item-key="3">Contact</CTab>
        <CTab aria-controls="disabled-tab-pane" disabled :item-key="4">Disabled</CTab>
      </CTabList>
      <CTabContent>
        <CTabPanel class="py-3" aria-labelledby="home-tab-pane" :item-key="1">
          Home tab content
        </CTabPanel>
        <CTabPanel class="py-3" aria-labelledby="profile-tab-pane" :item-key="2">
          Profile tab content
        </CTabPanel>
        <CTabPanel class="py-3" aria-labelledby="contact-tab-pane" :item-key="3">
          Contact tab content
        </CTabPanel>
        <CTabPanel class="py-3" aria-labelledby="disabled-tab-pane" :item-key="4">
          Disabled tab content
        </CTabPanel>
      </CTabContent>
    </CTabs>
  </TestDocCard>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <CTabs :active-item-key="2">
      <CTabList variant="tabs" layout="justified">
        <CTab aria-controls="home-tab-pane" :item-key="1">Home</CTab>
        <CTab aria-controls="profile-tab-pane" :item-key="2">Profile</CTab>
        <CTab aria-controls="contact-tab-pane" :item-key="3">Contact</CTab>
        <CTab aria-controls="disabled-tab-pane" disabled :item-key="4">Disabled</CTab>
      </CTabList>
      <CTabContent>
        <CTabPanel class="py-3" aria-labelledby="home-tab-pane" :item-key="1">
          Home tab content
        </CTabPanel>
        <CTabPanel class="py-3" aria-labelledby="profile-tab-pane" :item-key="2">
          Profile tab content
        </CTabPanel>
        <CTabPanel class="py-3" aria-labelledby="contact-tab-pane" :item-key="3">
          Contact tab content
        </CTabPanel>
        <CTabPanel class="py-3" aria-labelledby="disabled-tab-pane" :item-key="4">
          Disabled tab content
        </CTabPanel>
      </CTabContent>
    </CTabs>
  </TestDocCard>
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import CTabs from '@/coreui/components/CTabs.vue'
import CTabList from '@/coreui/components/CTabList.vue'
import CTab from '@/coreui/components/CTab.vue'
import CTabContent from '@/coreui/components/CTabContent.vue'
import CTabPanel from '@/coreui/components/CTabPanel.vue'

// ---- example code: generated verbatim from doc/tabs.md; do not edit by hand ----
const example1Code = `<template>
  <CTabs active-item-key="profile">
    <CTabList variant="tabs">
      <CTab item-key="home">Home</CTab>
      <CTab item-key="profile">Profile</CTab>
      <CTab item-key="contact">Contact</CTab>
      <CTab disabled item-key="disabled">Disabled</CTab>
    </CTabList>
    <CTabContent>
      <CTabPanel class="p-3" item-key="home"> Home tab content </CTabPanel>
      <CTabPanel class="p-3" item-key="profile"> Profile tab content </CTabPanel>
      <CTabPanel class="p-3" item-key="contact"> Contact tab content </CTabPanel>
      <CTabPanel class="p-3" item-key="disabled"> Disabled tab content </CTabPanel>
    </CTabContent>
  </CTabs>
</template>

<script setup>
import { CTabs, CTabList, CTab, CTabContent, CTabPanel } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example1PugCode = `<template lang="pug">
  CTabs(active-item-key="profile")
    CTabList(variant="tabs")
      CTab(item-key="home") Home
      CTab(item-key="profile") Profile
      CTab(item-key="contact") Contact
      CTab(disabled item-key="disabled") Disabled
    CTabContent
      CTabPanel.p-3(item-key="home") Home tab content
      CTabPanel.p-3(item-key="profile") Profile tab content
      CTabPanel.p-3(item-key="contact") Contact tab content
      CTabPanel.p-3(item-key="disabled") Disabled tab content
</template>

<script setup>
import { CTabs, CTabList, CTab, CTabContent, CTabPanel } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CTabs active-item-key="profile">
    <CTabList>
      <CTab item-key="home">Home</CTab>
      <CTab item-key="profile">Profile</CTab>
      <CTab item-key="contact">Contact</CTab>
      <CTab disabled item-key="disabled">Disabled</CTab>
    </CTabList>
    <CTabContent>
      <CTabPanel class="p-3" item-key="home"> Home tab content </CTabPanel>
      <CTabPanel class="p-3" item-key="profile"> Profile tab content </CTabPanel>
      <CTabPanel class="p-3" item-key="contact"> Contact tab content </CTabPanel>
      <CTabPanel class="p-3" item-key="disabled"> Disabled tab content </CTabPanel>
    </CTabContent>
  </CTabs>
</template>

<script setup>
import { CTabs, CTabList, CTab, CTabContent, CTabPanel } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example2PugCode = `<template lang="pug">
  CTabs(active-item-key="profile")
    CTabList
      CTab(item-key="home") Home
      CTab(item-key="profile") Profile
      CTab(item-key="contact") Contact
      CTab(disabled item-key="disabled") Disabled
    CTabContent
      CTabPanel.p-3(item-key="home") Home tab content
      CTabPanel.p-3(item-key="profile") Profile tab content
      CTabPanel.p-3(item-key="contact") Contact tab content
      CTabPanel.p-3(item-key="disabled") Disabled tab content
</template>

<script setup>
import { CTabs, CTabList, CTab, CTabContent, CTabPanel } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <CTabs :active-item-key="2">
    <CTabList variant="pills">
      <CTab aria-controls="home-tab-pane" :item-key="1">Home</CTab>
      <CTab aria-controls="profile-tab-pane" :item-key="2">Profile</CTab>
      <CTab aria-controls="contact-tab-pane" :item-key="3">Contact</CTab>
      <CTab aria-controls="disabled-tab-pane" disabled :item-key="4">Disabled</CTab>
    </CTabList>
    <CTabContent>
      <CTabPanel class="p-3" aria-labelledby="home-tab-pane" :item-key="1">
        Home tab content
      </CTabPanel>
      <CTabPanel class="p-3" aria-labelledby="profile-tab-pane" :item-key="2">
        Profile tab content
      </CTabPanel>
      <CTabPanel class="p-3" aria-labelledby="contact-tab-pane" :item-key="3">
        Contact tab content
      </CTabPanel>
      <CTabPanel class="p-3" aria-labelledby="disabled-tab-pane" :item-key="4">
        Disabled tab content
      </CTabPanel>
    </CTabContent>
  </CTabs>
</template>

<script setup>
import { CTabs, CTabList, CTab, CTabContent, CTabPanel } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  CTabs(:active-item-key="2")
    CTabList(variant="pills")
      CTab(aria-controls="home-tab-pane" :item-key="1") Home
      CTab(aria-controls="profile-tab-pane" :item-key="2") Profile
      CTab(aria-controls="contact-tab-pane" :item-key="3") Contact
      CTab(aria-controls="disabled-tab-pane" disabled :item-key="4") Disabled
    CTabContent
      CTabPanel.p-3(aria-labelledby="home-tab-pane" :item-key="1") Home tab content
      CTabPanel.p-3(aria-labelledby="profile-tab-pane" :item-key="2") Profile tab content
      CTabPanel.p-3(aria-labelledby="contact-tab-pane" :item-key="3") Contact tab content
      CTabPanel.p-3(aria-labelledby="disabled-tab-pane" :item-key="4") Disabled tab content
</template>

<script setup>
import { CTabs, CTabList, CTab, CTabContent, CTabPanel } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CTabs :active-item-key="2">
    <CTabList variant="underline">
      <CTab aria-controls="home-tab-pane" :item-key="1">Home</CTab>
      <CTab aria-controls="profile-tab-pane" :item-key="2">Profile</CTab>
      <CTab aria-controls="contact-tab-pane" :item-key="3">Contact</CTab>
      <CTab aria-controls="disabled-tab-pane" disabled :item-key="4">Disabled</CTab>
    </CTabList>
    <CTabContent>
      <CTabPanel class="py-3" aria-labelledby="home-tab-pane" :item-key="1">
        Home tab content
      </CTabPanel>
      <CTabPanel class="py-3" aria-labelledby="profile-tab-pane" :item-key="2">
        Profile tab content
      </CTabPanel>
      <CTabPanel class="py-3" aria-labelledby="contact-tab-pane" :item-key="3">
        Contact tab content
      </CTabPanel>
      <CTabPanel class="py-3" aria-labelledby="disabled-tab-pane" :item-key="4">
        Disabled tab content
      </CTabPanel>
    </CTabContent>
  </CTabs>
</template>

<script setup>
import { CTabs, CTabList, CTab, CTabContent, CTabPanel } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example4PugCode = `<template lang="pug">
  CTabs(:active-item-key="2")
    CTabList(variant="underline")
      CTab(aria-controls="home-tab-pane" :item-key="1") Home
      CTab(aria-controls="profile-tab-pane" :item-key="2") Profile
      CTab(aria-controls="contact-tab-pane" :item-key="3") Contact
      CTab(aria-controls="disabled-tab-pane" disabled :item-key="4") Disabled
    CTabContent
      CTabPanel.py-3(aria-labelledby="home-tab-pane" :item-key="1") Home tab content
      CTabPanel.py-3(aria-labelledby="profile-tab-pane" :item-key="2") Profile tab content
      CTabPanel.py-3(aria-labelledby="contact-tab-pane" :item-key="3") Contact tab content
      CTabPanel.py-3(aria-labelledby="disabled-tab-pane" :item-key="4") Disabled tab content
</template>

<script setup>
import { CTabs, CTabList, CTab, CTabContent, CTabPanel } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CTabs :active-item-key="2">
    <CTabList variant="underline-border">
      <CTab aria-controls="home-tab-pane" :item-key="1">Home</CTab>
      <CTab aria-controls="profile-tab-pane" :item-key="2">Profile</CTab>
      <CTab aria-controls="contact-tab-pane" :item-key="3">Contact</CTab>
      <CTab aria-controls="disabled-tab-pane" disabled :item-key="4">Disabled</CTab>
    </CTabList>
    <CTabContent>
      <CTabPanel class="py-3" aria-labelledby="home-tab-pane" :item-key="1">
        Home tab content
      </CTabPanel>
      <CTabPanel class="py-3" aria-labelledby="profile-tab-pane" :item-key="2">
        Profile tab content
      </CTabPanel>
      <CTabPanel class="py-3" aria-labelledby="contact-tab-pane" :item-key="3">
        Contact tab content
      </CTabPanel>
      <CTabPanel class="py-3" aria-labelledby="disabled-tab-pane" :item-key="4">
        Disabled tab content
      </CTabPanel>
    </CTabContent>
  </CTabs>
</template>

<script setup>
import { CTabs, CTabList, CTab, CTabContent, CTabPanel } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example5PugCode = `<template lang="pug">
  CTabs(:active-item-key="2")
    CTabList(variant="underline-border")
      CTab(aria-controls="home-tab-pane" :item-key="1") Home
      CTab(aria-controls="profile-tab-pane" :item-key="2") Profile
      CTab(aria-controls="contact-tab-pane" :item-key="3") Contact
      CTab(aria-controls="disabled-tab-pane" disabled :item-key="4") Disabled
    CTabContent
      CTabPanel.py-3(aria-labelledby="home-tab-pane" :item-key="1") Home tab content
      CTabPanel.py-3(aria-labelledby="profile-tab-pane" :item-key="2") Profile tab content
      CTabPanel.py-3(aria-labelledby="contact-tab-pane" :item-key="3") Contact tab content
      CTabPanel.py-3(aria-labelledby="disabled-tab-pane" :item-key="4") Disabled tab content
</template>

<script setup>
import { CTabs, CTabList, CTab, CTabContent, CTabPanel } from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <CTabs :active-item-key="1">
    <CTabList variant="enclosed">
      <CTab aria-controls="home-tab-pane" :item-key="1">Home</CTab>
      <CTab aria-controls="profile-tab-pane" :item-key="2">Profile</CTab>
      <CTab aria-controls="contact-tab-pane" :item-key="3">Contact</CTab>
      <CTab aria-controls="disabled-tab-pane" disabled :item-key="4">Disabled</CTab>
    </CTabList>
    <CTabContent>
      <CTabPanel class="py-3" aria-labelledby="home-tab-pane" :item-key="1">
        Home tab content
      </CTabPanel>
      <CTabPanel class="py-3" aria-labelledby="profile-tab-pane" :item-key="2">
        Profile tab content
      </CTabPanel>
      <CTabPanel class="py-3" aria-labelledby="contact-tab-pane" :item-key="3">
        Contact tab content
      </CTabPanel>
      <CTabPanel class="py-3" aria-labelledby="disabled-tab-pane" :item-key="4">
        Disabled tab content
      </CTabPanel>
    </CTabContent>
  </CTabs>
</template>

<script setup>
import { CTabs, CTabList, CTab, CTabContent, CTabPanel } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example6PugCode = `<template lang="pug">
  CTabs(:active-item-key="1")
    CTabList(variant="enclosed")
      CTab(aria-controls="home-tab-pane" :item-key="1") Home
      CTab(aria-controls="profile-tab-pane" :item-key="2") Profile
      CTab(aria-controls="contact-tab-pane" :item-key="3") Contact
      CTab(aria-controls="disabled-tab-pane" disabled :item-key="4") Disabled
    CTabContent
      CTabPanel.py-3(aria-labelledby="home-tab-pane" :item-key="1") Home tab content
      CTabPanel.py-3(aria-labelledby="profile-tab-pane" :item-key="2") Profile tab content
      CTabPanel.py-3(aria-labelledby="contact-tab-pane" :item-key="3") Contact tab content
      CTabPanel.py-3(aria-labelledby="disabled-tab-pane" :item-key="4") Disabled tab content
</template>

<script setup>
import { CTabs, CTabList, CTab, CTabContent, CTabPanel } from '@coreui/vue'
<\/script>`

const example7Code = `<template>
  <CTabs :active-item-key="1">
    <CTabList variant="enclosed-pills">
      <CTab aria-controls="home-tab-pane" :item-key="1">Home</CTab>
      <CTab aria-controls="profile-tab-pane" :item-key="2">Profile</CTab>
      <CTab aria-controls="contact-tab-pane" :item-key="3">Contact</CTab>
      <CTab aria-controls="disabled-tab-pane" disabled :item-key="4">Disabled</CTab>
    </CTabList>
    <CTabContent>
      <CTabPanel class="py-3" aria-labelledby="home-tab-pane" :item-key="1">
        Home tab content
      </CTabPanel>
      <CTabPanel class="py-3" aria-labelledby="profile-tab-pane" :item-key="2">
        Profile tab content
      </CTabPanel>
      <CTabPanel class="py-3" aria-labelledby="contact-tab-pane" :item-key="3">
        Contact tab content
      </CTabPanel>
      <CTabPanel class="py-3" aria-labelledby="disabled-tab-pane" :item-key="4">
        Disabled tab content
      </CTabPanel>
    </CTabContent>
  </CTabs>
</template>

<script setup>
import { CTabs, CTabList, CTab, CTabContent, CTabPanel } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example7PugCode = `<template lang="pug">
  CTabs(:active-item-key="1")
    CTabList(variant="enclosed-pills")
      CTab(aria-controls="home-tab-pane" :item-key="1") Home
      CTab(aria-controls="profile-tab-pane" :item-key="2") Profile
      CTab(aria-controls="contact-tab-pane" :item-key="3") Contact
      CTab(aria-controls="disabled-tab-pane" disabled :item-key="4") Disabled
    CTabContent
      CTabPanel.py-3(aria-labelledby="home-tab-pane" :item-key="1") Home tab content
      CTabPanel.py-3(aria-labelledby="profile-tab-pane" :item-key="2") Profile tab content
      CTabPanel.py-3(aria-labelledby="contact-tab-pane" :item-key="3") Contact tab content
      CTabPanel.py-3(aria-labelledby="disabled-tab-pane" :item-key="4") Disabled tab content
</template>

<script setup>
import { CTabs, CTabList, CTab, CTabContent, CTabPanel } from '@coreui/vue'
<\/script>`

const example8Code = `<template>
  <CTabs :active-item-key="2">
    <CTabList variant="tabs" layout="fill">
      <CTab aria-controls="home-tab-pane" :item-key="1">Home</CTab>
      <CTab aria-controls="profile-tab-pane" :item-key="2">Profile tab with longer content</CTab>
      <CTab aria-controls="contact-tab-pane" :item-key="3">Contact</CTab>
      <CTab aria-controls="disabled-tab-pane" disabled :item-key="4">Disabled</CTab>
    </CTabList>
    <CTabContent>
      <CTabPanel class="py-3" aria-labelledby="home-tab-pane" :item-key="1">
        Home tab content
      </CTabPanel>
      <CTabPanel class="py-3" aria-labelledby="profile-tab-pane" :item-key="2">
        Profile tab content
      </CTabPanel>
      <CTabPanel class="py-3" aria-labelledby="contact-tab-pane" :item-key="3">
        Contact tab content
      </CTabPanel>
      <CTabPanel class="py-3" aria-labelledby="disabled-tab-pane" :item-key="4">
        Disabled tab content
      </CTabPanel>
    </CTabContent>
  </CTabs>
</template>

<script setup>
import { CTabs, CTabList, CTab, CTabContent, CTabPanel } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example8PugCode = `<template lang="pug">
  CTabs(:active-item-key="2")
    CTabList(variant="tabs" layout="fill")
      CTab(aria-controls="home-tab-pane" :item-key="1") Home
      CTab(aria-controls="profile-tab-pane" :item-key="2") Profile tab with longer content
      CTab(aria-controls="contact-tab-pane" :item-key="3") Contact
      CTab(aria-controls="disabled-tab-pane" disabled :item-key="4") Disabled
    CTabContent
      CTabPanel.py-3(aria-labelledby="home-tab-pane" :item-key="1") Home tab content
      CTabPanel.py-3(aria-labelledby="profile-tab-pane" :item-key="2") Profile tab content
      CTabPanel.py-3(aria-labelledby="contact-tab-pane" :item-key="3") Contact tab content
      CTabPanel.py-3(aria-labelledby="disabled-tab-pane" :item-key="4") Disabled tab content
</template>

<script setup>
import { CTabs, CTabList, CTab, CTabContent, CTabPanel } from '@coreui/vue'
<\/script>`

const example9Code = `<template>
  <CTabs :active-item-key="2">
    <CTabList variant="tabs" layout="justified">
      <CTab aria-controls="home-tab-pane" :item-key="1">Home</CTab>
      <CTab aria-controls="profile-tab-pane" :item-key="2">Profile</CTab>
      <CTab aria-controls="contact-tab-pane" :item-key="3">Contact</CTab>
      <CTab aria-controls="disabled-tab-pane" disabled :item-key="4">Disabled</CTab>
    </CTabList>
    <CTabContent>
      <CTabPanel class="py-3" aria-labelledby="home-tab-pane" :item-key="1">
        Home tab content
      </CTabPanel>
      <CTabPanel class="py-3" aria-labelledby="profile-tab-pane" :item-key="2">
        Profile tab content
      </CTabPanel>
      <CTabPanel class="py-3" aria-labelledby="contact-tab-pane" :item-key="3">
        Contact tab content
      </CTabPanel>
      <CTabPanel class="py-3" aria-labelledby="disabled-tab-pane" :item-key="4">
        Disabled tab content
      </CTabPanel>
    </CTabContent>
  </CTabs>
</template>

<script setup>
import { CTabs, CTabList, CTab, CTabContent, CTabPanel } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example9PugCode = `<template lang="pug">
  CTabs(:active-item-key="2")
    CTabList(variant="tabs" layout="justified")
      CTab(aria-controls="home-tab-pane" :item-key="1") Home
      CTab(aria-controls="profile-tab-pane" :item-key="2") Profile
      CTab(aria-controls="contact-tab-pane" :item-key="3") Contact
      CTab(aria-controls="disabled-tab-pane" disabled :item-key="4") Disabled
    CTabContent
      CTabPanel.py-3(aria-labelledby="home-tab-pane" :item-key="1") Home tab content
      CTabPanel.py-3(aria-labelledby="profile-tab-pane" :item-key="2") Profile tab content
      CTabPanel.py-3(aria-labelledby="contact-tab-pane" :item-key="3") Contact tab content
      CTabPanel.py-3(aria-labelledby="disabled-tab-pane" :item-key="4") Disabled tab content
</template>

<script setup>
import { CTabs, CTabList, CTab, CTabContent, CTabPanel } from '@coreui/vue'
<\/script>`

</script>
