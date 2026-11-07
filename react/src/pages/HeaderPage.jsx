/**
 * 頁首組件文檔與實體驗證頁面 (HeaderPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { Header } from '@/coreui/components/Header.jsx'
import { Container } from '@/coreui/components/Container.jsx'
import { HeaderBrand } from '@/coreui/components/HeaderBrand.jsx'
import { HeaderToggler } from '@/coreui/components/HeaderToggler.jsx'
import { Collapse } from '@/coreui/components/Collapse.jsx'
import { HeaderNav } from '@/coreui/components/HeaderNav.jsx'
import { NavItem } from '@/coreui/components/NavItem.jsx'
import { NavLink } from '@/coreui/components/NavLink.jsx'
import { Dropdown } from '@/coreui/components/Dropdown.jsx'
import { DropdownToggle } from '@/coreui/components/DropdownToggle.jsx'
import { DropdownMenu } from '@/coreui/components/DropdownMenu.jsx'
import { DropdownItem } from '@/coreui/components/DropdownItem.jsx'
import { DropdownDivider } from '@/coreui/components/DropdownDivider.jsx'
import { Form } from '@/coreui/components/Form.jsx'
import { FormInput } from '@/coreui/components/FormInput.jsx'
import { Button } from '@/coreui/components/Button.jsx'

const c = [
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
  (list, extra = '', hooks = 'useState') =>
    `import React${hooks ? `, { ${hooks} }` : ''} from 'react'\nimport {\n  ${list.join(',\n  ')},\n} from '@coreui/react'${extra ? `\n${extra}` : ''}`,
]

const headerComponents = [
  c[0],
  c[1],
  c[2],
  c[3],
  c[4],
  c[5],
  c[6],
  c[7],
  c[8],
  c[9],
  c[10],
  c[11],
  c[12],
  c[13],
  c[14],
  c[15],
]

const sc = [c[22](headerComponents)]

const dropItems = ['Action', 'Another action', 'Something else here']

const ex = [
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(true)\n\n  return (\n    <${c[0]}>\n      <${c[1]} fluid>\n        <${c[2]} href="#">${c[16]}</${c[2]}>\n        <${c[3]} onClick={() => setVisible(!visible)} />\n        <${c[4]} className="header-collapse" visible={visible}>\n          <${c[5]}>\n            <${c[6]}>\n              <${c[7]} href="#" active>\n                ${c[19]}\n              </${c[7]}>\n            </${c[6]}>\n            <${c[6]}>\n              <${c[7]} href="#">${c[20]}</${c[7]}>\n            </${c[6]}>\n            <${c[8]} variant="nav-item">\n              <${c[9]} color="secondary">${c[17]}</${c[9]}>\n              <${c[10]}>\n                <${c[11]} href="#">${dropItems[0]}</${c[11]}>\n                <${c[11]} href="#">${dropItems[1]}</${c[11]}>\n                <${c[12]} />\n                <${c[11]} href="#">${dropItems[2]}</${c[11]}>\n              </${c[10]}>\n            </${c[8]}>\n            <${c[6]}>\n              <${c[7]} href="#" disabled>\n                ${c[21]}\n              </${c[7]}>\n            </${c[6]}>\n          </${c[5]}>\n          <${c[13]} className="d-flex" onSubmit={(e) => e.preventDefault()}>\n            <${c[14]} className="me-2" type="search" placeholder="${c[18]}" />\n            <${c[15]} type="submit" color="success" variant="outline">\n              ${c[18]}\n            </${c[15]}>\n          </${c[13]}>\n        </${c[4]}>\n      </${c[1]}>\n    </${c[0]}>\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(true)\n\n  return pug\`\n    ${c[0]}\n      ${c[1]}(fluid)\n        ${c[2]}(href="#") ${c[16]}\n        ${c[3]}(onClick=() => setVisible(!visible))\n        ${c[4]}.header-collapse(visible=visible)\n          ${c[5]}\n            ${c[6]}\n              ${c[7]}(href="#", active) ${c[19]}\n            ${c[6]}\n              ${c[7]}(href="#") ${c[20]}\n            ${c[8]}(variant="nav-item")\n              ${c[9]}(color="secondary") ${c[17]}\n              ${c[10]}\n                ${c[11]}(href="#") ${dropItems[0]}\n                ${c[11]}(href="#") ${dropItems[1]}\n                ${c[12]}\n                ${c[11]}(href="#") ${dropItems[2]}\n            ${c[6]}\n              ${c[7]}(href="#", disabled) ${c[21]}\n          ${c[13]}.d-flex(onSubmit=(e) => e.preventDefault())\n            ${c[14]}.me-2(type="search", placeholder="${c[18]}")\n            ${c[15]}(type="submit", color="success", variant="outline") ${c[18]}\n  \`\n}`,
  ],
]

const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂 CSS 類別名稱。',
      },
      {
        name: 'container',
        type: "boolean | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'fluid'",
        desc: '在頁首內自動包覆容器元件：傳入 true 為 .container，傳入斷點字串則為 .container-{值}。',
      },
      {
        name: 'position',
        type: "'fixed' | 'sticky'",
        desc: '定位方式：fixed 加上 .header-fixed 固定在頂部，sticky 加上 .header-sticky。',
      },
    ],
  },
  {
    name: c[2],
    props: [
      {
        name: 'as',
        type: 'ElementType',
        default: "'a'",
        desc: '渲染的 HTML 標籤或元件；預設為 a，可搭配 href 等原生屬性。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂 CSS 類別名稱。',
      },
      {
        name: 'href',
        type: 'string',
        desc: '品牌連結網址。',
      },
    ],
  },
  {
    name: c[5],
    props: [
      {
        name: 'as',
        type: 'ElementType',
        default: "'ul'",
        desc: '渲染的 HTML 標籤或元件，並自帶 role="navigation"。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂 CSS 類別名稱。',
      },
    ],
  },
  {
    name: c[3],
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂 CSS 類別名稱。',
      },
      {
        name: 'onClick',
        type: '() => void',
        desc: '點擊摺疊按鈕時觸發的事件處理函式。',
      },
    ],
  },
]

export function HeaderPage() {
  const [visible, setVisible] = useState(true)

  return (
    <>
      <h2 id="supported-content">Supported content</h2>
      <TestDocCard htm={ex[0][0]} pug={ex[0][1]}>
        <Header>
          <Container fluid>
            <HeaderBrand href="#">{c[16]}</HeaderBrand>
            <HeaderToggler onClick={() => setVisible(!visible)} />
            <Collapse className="header-collapse" visible={visible}>
              <HeaderNav>
                <NavItem>
                  <NavLink href="#" active>
                    {c[19]}
                  </NavLink>
                </NavItem>
                <NavItem>
                  <NavLink href="#">{c[20]}</NavLink>
                </NavItem>
                <Dropdown variant="nav-item">
                  <DropdownToggle color="secondary">{c[17]}</DropdownToggle>
                  <DropdownMenu>
                    <DropdownItem href="#">{dropItems[0]}</DropdownItem>
                    <DropdownItem href="#">{dropItems[1]}</DropdownItem>
                    <DropdownDivider />
                    <DropdownItem href="#">{dropItems[2]}</DropdownItem>
                  </DropdownMenu>
                </Dropdown>
                <NavItem>
                  <NavLink href="#" disabled>
                    {c[21]}
                  </NavLink>
                </NavItem>
              </HeaderNav>
              <Form className="d-flex" onSubmit={(e) => e.preventDefault()}>
                <FormInput className="me-2" type="search" placeholder={c[18]} />
                <Button type="submit" color="success" variant="outline">
                  {c[18]}
                </Button>
              </Form>
            </Collapse>
          </Container>
        </Header>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default HeaderPage
