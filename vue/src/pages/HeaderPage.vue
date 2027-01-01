<template>
  <h2 id="supported-content">Supported content</h2>
  <TestDocCard :htm="ex[0][0]" :pug="ex[0][1]">
    <Header>
      <Container fluid>
        <HeaderBrand href="#">{{ c[17] }}</HeaderBrand>
        <HeaderToggler @click="visible = !visible" />
        <Collapse class="header-collapse" :visible="visible">
          <HeaderNav>
            <NavItem>
              <NavLink href="#" active> {{ c[20] }} </NavLink>
            </NavItem>
            <NavItem>
              <NavLink href="#">{{ c[21] }}</NavLink>
            </NavItem>
            <Dropdown variant="nav-item">
              <DropdownToggle color="secondary">{{ c[18] }}</DropdownToggle>
              <DropdownMenu>
                <DropdownItem v-for="d in dropItems.slice(0, 2)" :key="d" href="#">{{ d }}</DropdownItem>
                <DropdownDivider />
                <DropdownItem href="#">{{ dropItems[2] }}</DropdownItem>
              </DropdownMenu>
            </Dropdown>
            <NavItem>
              <NavLink href="#" disabled> {{ c[22] }} </NavLink>
            </NavItem>
          </HeaderNav>
          <Form class="d-flex" @submit.prevent>
            <FormInput class="me-2" type="search" :placeholder="c[19]" />
            <Button type="submit" color="success" variant="outline">{{ c[19] }}</Button>
          </Form>
        </Collapse>
      </Container>
    </Header>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import Header from '@/coreui/components/Header.vue'
import Container from '@/coreui/components/Container.vue'
import HeaderBrand from '@/coreui/components/HeaderBrand.vue'
import HeaderToggler from '@/coreui/components/HeaderToggler.vue'
import Collapse from '@/coreui/components/Collapse.vue'
import HeaderNav from '@/coreui/components/HeaderNav.vue'
import NavItem from '@/coreui/components/NavItem.vue'
import NavLink from '@/coreui/components/NavLink.vue'
import Dropdown from '@/coreui/components/Dropdown.vue'
import DropdownToggle from '@/coreui/components/DropdownToggle.vue'
import DropdownMenu from '@/coreui/components/DropdownMenu.vue'
import DropdownItem from '@/coreui/components/DropdownItem.vue'
import DropdownDivider from '@/coreui/components/DropdownDivider.vue'
import Form from '@/coreui/components/Form.vue'
import FormInput from '@/coreui/components/FormInput.vue'
import Button from '@/coreui/components/Button.vue'

const visible = ref(true)
const dropItems = ['Action', 'Another action', 'Something else here']

const c = [
  'template',
  'Header',
  'Container',
  'HeaderBrand',
  'HeaderToggler',
  'Collapse',
  'HeaderNav',
  'NavItem',
  'NavLink',
  'Dropdown',
  'DropdownToggle',
  'DropdownMenu',
  'DropdownItem',
  'DropdownDivider',
  'Form',
  'FormInput',
  'Button',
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
