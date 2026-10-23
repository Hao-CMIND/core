<template>
  <h2 id="supported-content">Supported content</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CHeader>
      <CContainer fluid>
        <CHeaderBrand href="#">{{ c[17] }}</CHeaderBrand>
        <CHeaderToggler @click="visible = !visible" />
        <CCollapse class="header-collapse" :visible="visible">
          <CHeaderNav>
            <CNavItem>
              <CNavLink href="#" active> {{ c[20] }} </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">{{ c[21] }}</CNavLink>
            </CNavItem>
            <CDropdown variant="nav-item">
              <CDropdownToggle color="secondary">{{ c[18] }}</CDropdownToggle>
              <CDropdownMenu>
                <CDropdownItem v-for="d in dropItems.slice(0, 2)" :key="d" href="#">{{ d }}</CDropdownItem>
                <CDropdownDivider />
                <CDropdownItem href="#">{{ dropItems[2] }}</CDropdownItem>
              </CDropdownMenu>
            </CDropdown>
            <CNavItem>
              <CNavLink href="#" disabled> {{ c[22] }} </CNavLink>
            </CNavItem>
          </CHeaderNav>
          <CForm class="d-flex" @submit.prevent>
            <CFormInput class="me-2" type="search" :placeholder="c[19]" />
            <CButton type="submit" color="success" variant="outline">{{ c[19] }}</CButton>
          </CForm>
        </CCollapse>
      </CContainer>
    </CHeader>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import CHeader from '@/coreui/components/CHeader.vue'
import CContainer from '@/coreui/components/CContainer.vue'
import CHeaderBrand from '@/coreui/components/CHeaderBrand.vue'
import CHeaderToggler from '@/coreui/components/CHeaderToggler.vue'
import CCollapse from '@/coreui/components/CCollapse.vue'
import CHeaderNav from '@/coreui/components/CHeaderNav.vue'
import CNavItem from '@/coreui/components/CNavItem.vue'
import CNavLink from '@/coreui/components/CNavLink.vue'
import CDropdown from '@/coreui/components/CDropdown.vue'
import CDropdownToggle from '@/coreui/components/CDropdownToggle.vue'
import CDropdownMenu from '@/coreui/components/CDropdownMenu.vue'
import CDropdownItem from '@/coreui/components/CDropdownItem.vue'
import CDropdownDivider from '@/coreui/components/CDropdownDivider.vue'
import CForm from '@/coreui/components/CForm.vue'
import CFormInput from '@/coreui/components/CFormInput.vue'
import CButton from '@/coreui/components/CButton.vue'

const visible = ref(true)
const dropItems = ['Action', 'Another action', 'Something else here']

const c = [
  'template',
  'CHeader',
  'CContainer',
  'CHeaderBrand',
  'CHeaderToggler',
  'CCollapse',
  'CHeaderNav',
  'CNavItem',
  'CNavLink',
  'CDropdown',
  'CDropdownToggle',
  'CDropdownMenu',
  'CDropdownItem',
  'CDropdownDivider',
  'CForm',
  'CFormInput',
  'CButton',
  'Header',
  'Dropdown button',
  'Search',
  'Home',
  'Link',
  'Disabled',
  (list, extra) =>
    `<script setup>\nimport {\n${list.map((x) => `  ${x},`).join('\n')}\n} from '@coreui/vue'\n${extra}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [c[23](c.slice(1, 17), "import { ref } from 'vue'\nconst visible = ref(true)")]

const s = ['', '']
for (let i = 0; i < dropItems.length; i++) {
  if (i === 2) {
    s[0] += `\n              <${c[13]} />`
    s[1] += `\n              ${c[13]}`
  }
  s[0] += `\n              <${c[12]} href="#">${dropItems[i]}</${c[12]}>`
  s[1] += `\n              ${c[12]}(href="#") ${dropItems[i]}`
}

const ex = [
  [
    `  <${c[1]}>
    <${c[2]} fluid>
      <${c[3]} href="#">${c[17]}</${c[3]}>
      <${c[4]} @click="visible = !visible" />
      <${c[5]} class="header-collapse" :visible="visible">
        <${c[6]}>
          <${c[7]}>
            <${c[8]} href="#" active> ${c[20]} </${c[8]}>
          </${c[7]}>
          <${c[7]}>
            <${c[8]} href="#">${c[21]}</${c[8]}>
          </${c[7]}>
          <${c[9]} variant="nav-item">
            <${c[10]} color="secondary">${c[18]}</${c[10]}>
            <${c[11]}>${s[0]}
            </${c[11]}>
          </${c[9]}>
          <${c[7]}>
            <${c[8]} href="#" disabled> ${c[22]} </${c[8]}>
          </${c[7]}>
        </${c[6]}>
        <${c[14]} class="d-flex">
          <${c[15]} class="me-2" type="search" placeholder="${c[19]}" />
          <${c[16]} type="submit" color="success" variant="outline">${c[19]}</${c[16]}>
        </${c[14]}>
      </${c[5]}>
    </${c[2]}>
  </${c[1]}>`,
    `  ${c[1]}
    ${c[2]}(fluid)
      ${c[3]}(href="#") ${c[17]}
      ${c[4]}(@click="visible = !visible")
      ${c[5]}.header-collapse(:visible="visible")
        ${c[6]}
          ${c[7]}
            ${c[8]}(href="#" active) ${c[20]}
          ${c[7]}
            ${c[8]}(href="#") ${c[21]}
          ${c[9]}(variant="nav-item")
            ${c[10]}(color="secondary") ${c[18]}
            ${c[11]}${s[1]}
          ${c[7]}
            ${c[8]}(href="#" disabled) ${c[22]}
        ${c[14]}.d-flex
          ${c[15]}.me-2(type="search" placeholder="${c[19]}")
          ${c[16]}(type="submit" color="success" variant="outline") ${c[19]}`,
    0
  ]
].map(([h, p, i]) => [c[24](h, sc[i]), c[25](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    props: [
      { name: 'as', type: 'string', default: "'div'", desc: '渲染的 HTML 標籤。' },
      {
        name: 'container',
        type: "boolean | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'fluid'",
        desc: '在 header 內多包一層容器：傳入 true（或僅寫屬性名）為 .container，傳入字串則為 .container-{值}；未設定時內容直接放在 header 內。'
      },
      {
        name: 'position',
        type: "'fixed' | 'sticky'",
        desc: '定位方式：fixed 加上 .header-fixed 固定在頁面頂部，sticky 加上 .header-sticky；未設定則不加定位 class。'
      }
    ]
  },
  {
    name: c[3],
    props: [{ name: 'as', type: 'string', default: "'a'", desc: '渲染的 HTML 標籤；預設為 a，可搭配 href 等原生屬性使用。' }]
  },
  {
    name: c[6],
    props: [{ name: 'as', type: 'string', default: "'ul'", desc: '渲染的 HTML 標籤，並固定帶有 role="navigation"。' }]
  }
]
</script>
