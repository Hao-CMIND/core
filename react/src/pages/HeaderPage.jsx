/**
 * 頁首組件文檔與實體驗證頁面 (HeaderPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CHeader } from '@/coreui/components/CHeader.jsx'
import { CContainer } from '@/coreui/components/CContainer.jsx'
import { CHeaderBrand } from '@/coreui/components/CHeaderBrand.jsx'
import { CHeaderToggler } from '@/coreui/components/CHeaderToggler.jsx'
import { CCollapse } from '@/coreui/components/CCollapse.jsx'
import { CHeaderNav } from '@/coreui/components/CHeaderNav.jsx'
import { CNavItem } from '@/coreui/components/CNavItem.jsx'
import { CNavLink } from '@/coreui/components/CNavLink.jsx'
import { CDropdown } from '@/coreui/components/CDropdown.jsx'
import { CDropdownToggle } from '@/coreui/components/CDropdownToggle.jsx'
import { CDropdownMenu } from '@/coreui/components/CDropdownMenu.jsx'
import { CDropdownItem } from '@/coreui/components/CDropdownItem.jsx'
import { CDropdownDivider } from '@/coreui/components/CDropdownDivider.jsx'
import { CForm } from '@/coreui/components/CForm.jsx'
import { CFormInput } from '@/coreui/components/CFormInput.jsx'
import { CButton } from '@/coreui/components/CButton.jsx'

const c = [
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
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CHeader>
          <CContainer fluid>
            <CHeaderBrand href="#">{c[16]}</CHeaderBrand>
            <CHeaderToggler onClick={() => setVisible(!visible)} />
            <CCollapse className="header-collapse" visible={visible}>
              <CHeaderNav>
                <CNavItem>
                  <CNavLink href="#" active>
                    {c[19]}
                  </CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">{c[20]}</CNavLink>
                </CNavItem>
                <CDropdown variant="nav-item">
                  <CDropdownToggle color="secondary">{c[17]}</CDropdownToggle>
                  <CDropdownMenu>
                    <CDropdownItem href="#">{dropItems[0]}</CDropdownItem>
                    <CDropdownItem href="#">{dropItems[1]}</CDropdownItem>
                    <CDropdownDivider />
                    <CDropdownItem href="#">{dropItems[2]}</CDropdownItem>
                  </CDropdownMenu>
                </CDropdown>
                <CNavItem>
                  <CNavLink href="#" disabled>
                    {c[21]}
                  </CNavLink>
                </CNavItem>
              </CHeaderNav>
              <CForm className="d-flex" onSubmit={(e) => e.preventDefault()}>
                <CFormInput className="me-2" type="search" placeholder={c[18]} />
                <CButton type="submit" color="success" variant="outline">
                  {c[18]}
                </CButton>
              </CForm>
            </CCollapse>
          </CContainer>
        </CHeader>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default HeaderPage
