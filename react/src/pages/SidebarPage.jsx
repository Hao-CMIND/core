/**
 * 側邊欄組件文檔與實體驗證頁面 (SidebarPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState } from 'react'
import {
  cilAccountLogout,
  cilCloudDownload,
  cilCreditCard,
  cilFolder,
  cilLayers,
  cilMinus,
  cilOptions,
  cilPlus,
  cilPuzzle,
  cilSettings,
  cilSidebarClose,
  cilSidebarOpen,
  cilSpeedometer,
  cilUser,
} from '@coreui/icons'
import avatar1 from '@/assets/1.jpg'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CSidebar } from '@/coreui/components/CSidebar.jsx'
import { CSidebarBrand } from '@/coreui/components/CSidebarBrand.jsx'
import { CSidebarHeader } from '@/coreui/components/CSidebarHeader.jsx'
import { CSidebarNav } from '@/coreui/components/CSidebarNav.jsx'
import { CSidebarFooter } from '@/coreui/components/CSidebarFooter.jsx'
import { CNavTitle } from '@/coreui/components/CNavTitle.jsx'
import { CNavItem } from '@/coreui/components/CNavItem.jsx'
import { CNavGroup } from '@/coreui/components/CNavGroup.jsx'
import { CBadge } from '@/coreui/components/CBadge.jsx'
import { CAvatar } from '@/coreui/components/CAvatar.jsx'
import { CButton } from '@/coreui/components/CButton.jsx'
import { CDropdown } from '@/coreui/components/CDropdown.jsx'
import { CDropdownToggle } from '@/coreui/components/CDropdownToggle.jsx'
import { CDropdownMenu } from '@/coreui/components/CDropdownMenu.jsx'
import { CDropdownItem } from '@/coreui/components/CDropdownItem.jsx'
import { CDropdownDivider } from '@/coreui/components/CDropdownDivider.jsx'

const CIcon = ({ icon, className = '', customClassName = '', width = 24, height = 24 }) => {
  const [rawBox, svgContent] = Array.isArray(icon) ? icon : ['0 0 64 64', icon || '']
  const viewBox = rawBox && String(rawBox).trim().split(/\s+/).length === 2 ? '0 0 ' + String(rawBox).trim() : rawBox
  return (
    <svg
      className={customClassName || `icon${className ? ` ${className}` : ''}`}
      viewBox={viewBox}
      width={width}
      height={height}
      dangerouslySetInnerHTML={{ __html: svgContent }}
      role="img"
    />
  )
}

const c = [
  'CSidebar',
  'CSidebarBrand',
  'CSidebarHeader',
  'CSidebarNav',
  'CSidebarFooter',
  'CSidebarToggler',
  'CNavTitle',
  'CNavItem',
  'CNavGroup',
  'CNavLink',
  'CBadge',
  'CAvatar',
  'CButton',
  'CDropdown',
  'CDropdownToggle',
  'CDropdownMenu',
  'CDropdownItem',
  'CDropdownDivider',
  'CoreUI Logo Full',
  'CoreUI Logo Signet',
  'Nav Title',
  'M96 24.124 57 1.608a12 12 0 0 0-12 0L6 24.124a12.034 12.034 0 0 0-6 10.393V79.55a12.033 12.033 0 0 0 6 10.392l39 22.517a12 12 0 0 0 12 0l39-22.517a12.033 12.033 0 0 0 6-10.392V34.517a12.034 12.034 0 0 0-6-10.393ZM94 79.55a4 4 0 0 1-2 3.464l-39 22.517a4 4 0 0 1-4 0L10 83.014a4 4 0 0 1-2-3.464V34.517a4 4 0 0 1 2-3.464L49 8.536a4 4 0 0 1 4 0l39 22.517a4 4 0 0 1 2 3.464V79.55Z',
  'M74.022 70.071h-2.866a4 4 0 0 0-1.925.494L51.95 80.05 32 68.531V45.554l19.95-11.519 17.29 9.455a4 4 0 0 0 1.919.49h2.863a2 2 0 0 0 2-2v-2.71a2 2 0 0 0-1.04-1.756L55.793 27.02a8.04 8.04 0 0 0-7.843.09L28 38.626a8.025 8.025 0 0 0-4 6.929V68.53a8 8 0 0 0 4 6.928l19.95 11.519a8.043 8.043 0 0 0 7.843.088l19.19-10.532a2 2 0 0 0 1.038-1.753v-2.71a2 2 0 0 0-2-2Z',
  'M50.745.428c-8.28.01-14.99 6.72-15 15v17.277c0 8.285 6.715 15 15 15 8.284 0 15-6.715 15-15V15.428c-.01-8.28-6.72-14.99-15-15Zm7 32.277a7 7 0 0 1-14 0V15.428a7 7 0 0 1 14 0v17.277ZM14.079 8.488a7.01 7.01 0 0 1 7.868 6.075.99.99 0 0 0 .984.865h6.03a1.01 1.01 0 0 0 1-1.097C29.354 6.206 22.38.046 14.243.447 6.161 1-.086 7.762 0 15.864V32.27c-.087 8.101 6.161 14.864 14.244 15.416 8.137.401 15.11-5.759 15.716-13.883a1.01 1.01 0 0 0-.999-1.098h-6.03a.99.99 0 0 0-.985.865 7.01 7.01 0 0 1-7.868 6.076A7.164 7.164 0 0 1 8 32.461V15.672a7.164 7.164 0 0 1 6.079-7.184ZM96.922 27.994a12.158 12.158 0 0 0 7.184-11.077v-3.7c0-6.71-5.44-12.15-12.149-12.15H75a1 1 0 0 0-1 1v44a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-17h6.621l7.916 17.413a1 1 0 0 0 .91.587h6.591a1 1 0 0 0 .91-1.414l-8.026-17.659Zm-.816-11.077a4.154 4.154 0 0 1-4.148 4.15h-9.852v-12h9.852a4.154 4.154 0 0 1 4.148 4.15v3.7ZM139 1.067h-26a1 1 0 0 0-1 1v44a1 1 0 0 0 1 1h26a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-19v-12h13a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-13v-10h19a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1ZM177 1.067h-6a1 1 0 0 0-1 1v22.647a7.007 7.007 0 1 1-14 0V2.067a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v22.647a15.003 15.003 0 1 0 30 0V2.067a1 1 0 0 0-1-1Z',
  'Dashboard',
  'Download CoreUI',
  'https://coreui.io',
  'https://coreui.io/pro/',
  'Jane Doe',
  'janedoe@example.com',
  'Unlock Group',
  'Lock Group',
  (list, extra = '', hooks = '') =>
    `import React${hooks ? `, { ${hooks} }` : ''} from 'react'\nimport {\n  ${list.join(',\n  ')},\n} from '@coreui/react'${extra ? `\n${extra}` : ''}`,
]

const CoreUILogo = ({ full = true, className = '' }) => (
  <svg
    role="img"
    aria-label={full ? c[18] : c[19]}
    className={className}
    width="88"
    height="32"
    xmlns="http://www.w3.org/2000/svg"
    viewBox={full ? '0 0 312 115' : '0 0 102 115'}
  >
    <g style={{ fill: 'currentColor' }}>
      <path d={c[21]} />
      <path d={c[22]} />
      {full && (
        <g transform="translate(118 33)">
          <path d={c[23]} />
          <rect width="8" height="38" x="186" y="1.067" rx="1" />
        </g>
      )}
    </g>
  </svg>
)

const userDropdownItems = [
  { text: 'Profile', icon: cilUser },
  { text: 'Settings', icon: cilSettings },
  { text: 'Payments', icon: cilCreditCard },
]

const sc = [
  c[32](
    [c[11], c[10], c[13], c[17], c[16], c[15], c[14], c[0], c[1], c[4], c[2], c[3], c[8], c[7], c[6], c[12]],
    "\nimport CIcon from '@coreui/icons-react'\nimport {\n  cilAccountLogout, cilCloudDownload, cilCreditCard, cilMinus, cilOptions, cilPlus, cilPuzzle, cilSettings, cilSidebarClose, cilSidebarOpen, cilSpeedometer, cilUser\n} from '@coreui/icons'",
    'useState'
  ),
  c[32]([c[0], c[1], c[2], c[3], c[7]], "\nimport CIcon from '@coreui/icons-react'\nimport { cilSpeedometer, cilCloudDownload } from '@coreui/icons'"),
  c[32]([c[10], c[0], c[1], c[2], c[3], c[8], c[7], c[6]], "\nimport CIcon from '@coreui/icons-react'\nimport { cilCloudDownload, cilLayers, cilPuzzle, cilSpeedometer } from '@coreui/icons'"),
  c[32]([c[0], c[3], c[8], c[7], c[6]], "\nimport CIcon from '@coreui/icons-react'\nimport { cilLayers, cilPuzzle, cilSpeedometer } from '@coreui/icons'"),
  c[32]([c[0], c[3], c[8], c[7]], "\nimport CIcon from '@coreui/icons-react'\nimport { cilFolder } from '@coreui/icons'"),
  c[32]([c[0], c[3], c[8], c[7]], "\nimport CIcon from '@coreui/icons-react'\nimport { cilPuzzle } from '@coreui/icons'"),
  c[32]([c[0], c[3], c[8], c[7]], "\nimport CIcon from '@coreui/icons-react'\nimport { cilMinus, cilPlus, cilPuzzle } from '@coreui/icons'"),
  c[32](
    [c[12], c[8], c[7], c[0], c[4], c[3]],
    "\nimport CIcon from '@coreui/icons-react'\nimport { cilCloudDownload, cilLayers, cilPuzzle, cilSettings, cilSpeedometer } from '@coreui/icons'",
    'useState'
  ),
  c[32]([c[10], c[0], c[1], c[2], c[3], c[8], c[7], c[6]], "\nimport CIcon from '@coreui/icons-react'\nimport { cilCloudDownload, cilLayers, cilPuzzle, cilSpeedometer } from '@coreui/icons'"),
]

const ex = [
  // 0: Examples (full desktop)
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const [unfoldable, setUnfoldable] = useState(false)\n\n  return (\n    <div className="position-relative overflow-hidden" style={{ height: '900px', transform: 'translate(0)' }}>\n      <${c[0]} className="border-end h-100" unfoldable={unfoldable}>\n        <${c[2]} className="position-relative">\n          <${c[1]}>\n            <CoreUILogo full className="d-sidebar-narrow-none" />\n            <CoreUILogo full={false} className="d-sidebar-narrow" />\n          </${c[1]}>\n          <${c[12]}\n            className="d-flex d-sidebar-narrow-none"\n            size="sm"\n            variant="ghost"\n            onClick={() => setUnfoldable(!unfoldable)}\n          >\n            <CIcon className="icon icon-lg d-sidebar-narrow-unfoldable" icon={cilSidebarOpen} />\n            <CIcon className="icon icon-lg d-sidebar-narrow-unfoldable-none" icon={cilSidebarClose} />\n          </${c[12]}>\n        </${c[2]}>\n        <${c[3]} variant="tree">\n          <${c[6]}>${c[20]}</${c[6]}>\n          <${c[7]} href="#">\n            <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> Nav item\n          </${c[7]}>\n          <${c[7]} disabled href="#">\n            <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> Nav item\n          </${c[7]}>\n          <${c[7]} href="#">\n            <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> With badge{' '}\n            <${c[10]} color="primary ms-auto">NEW</${c[10]}>\n          </${c[7]}>\n          <${c[8]}\n            toggler={({ visible }) => (\n              <>\n                <CIcon customClassName="nav-icon" icon={cilPuzzle} /> Items group\n                <span className="nav-group-toggle-indicator">\n                  <CIcon className="icon icon-sm" icon={visible ? cilMinus : cilPlus} />\n                </span>\n              </>\n            )}\n            compact\n            visible\n          >\n            <${c[7]} href="#">Item</${c[7]}>\n            <${c[7]} href="#">Item</${c[7]}>\n          </${c[8]}>\n        </${c[3]}>\n      </${c[0]}>\n    </div>\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const [unfoldable, setUnfoldable] = useState(false)\n\n  return pug\`\n    div.position-relative.overflow-hidden(style={ height: '900px', transform: 'translate(0)' })\n      ${c[0]}.border-end.h-100(unfoldable=unfoldable)\n        ${c[2]}.position-relative\n          ${c[1]}\n            CoreUILogo(full, className="d-sidebar-narrow-none")\n            CoreUILogo(full=false, className="d-sidebar-narrow")\n          ${c[12]}.d-flex.d-sidebar-narrow-none(\n            size="sm",\n            variant="ghost",\n            onClick=() => setUnfoldable(!unfoldable)\n          )\n            CIcon.icon.icon-lg.d-sidebar-narrow-unfoldable(icon=cilSidebarOpen)\n            CIcon.icon.icon-lg.d-sidebar-narrow-unfoldable-none(icon=cilSidebarClose)\n        ${c[3]}(variant="tree")\n          ${c[6]} ${c[20]}\n          ${c[7]}(href="#")\n            CIcon(customClassName="nav-icon", icon=cilSpeedometer)\n            |  Nav item\n          ${c[7]}(disabled, href="#")\n            CIcon(customClassName="nav-icon", icon=cilSpeedometer)\n            |  Nav item\n          ${c[7]}(href="#")\n            CIcon(customClassName="nav-icon", icon=cilSpeedometer)\n            |  With badge\n            ${c[10]}(color="primary ms-auto") NEW\n  \`\n}`,
  ],
  // 1: Narrow sidebar
  [
    `${sc[1]}\n\nexport const Example = () => (\n  <${c[0]} className="border-end" narrow>\n    <${c[2]} className="border-bottom">\n      <${c[1]}>\n        <CoreUILogo full={false} />\n      </${c[1]}>\n    </${c[2]}>\n    <${c[3]}>\n      <${c[7]} href="#">\n        <CIcon customClassName="nav-icon" icon={cilSpeedometer} />\n      </${c[7]}>\n      <${c[7]} href="#">\n        <CIcon customClassName="nav-icon" icon={cilCloudDownload} />\n      </${c[7]}>\n    </${c[3]}>\n  </${c[0]}>\n)`,
    `${sc[1]}\n\nexport const Example = () => pug\`\n  ${c[0]}.border-end(narrow)\n    ${c[2]}.border-bottom\n      ${c[1]}\n        CoreUILogo(full=false)\n    ${c[3]}\n      ${c[7]}(href="#")\n        CIcon(customClassName="nav-icon", icon=cilSpeedometer)\n      ${c[7]}(href="#")\n        CIcon(customClassName="nav-icon", icon=cilCloudDownload)\n\``,
  ],
  // 2: Unfoldable sidebar
  [
    `${sc[2]}\n\nexport const Example = () => (\n  <${c[0]} className="border-end" unfoldable>\n    <${c[2]} className="border-bottom">\n      <${c[1]}>\n        <CoreUILogo full className="d-sidebar-narrow-none" />\n        <CoreUILogo full={false} className="d-sidebar-narrow" />\n      </${c[1]}>\n    </${c[2]}>\n    <${c[3]}>\n      <${c[6]}>${c[20]}</${c[6]}>\n      <${c[7]} href="#">\n        <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> Nav item\n      </${c[7]}>\n      <${c[8]} toggler={<><CIcon customClassName="nav-icon" icon={cilPuzzle} /> Nav dropdown</>} visible>\n        <${c[7]} href="#">Nav dropdown item</${c[7]}>\n      </${c[8]}>\n    </${c[3]}>\n  </${c[0]}>\n)`,
    `${sc[2]}\n\nexport const Example = () => pug\`\n  ${c[0]}.border-end(unfoldable)\n    ${c[2]}.border-bottom\n      ${c[1]}\n        CoreUILogo(full, className="d-sidebar-narrow-none")\n        CoreUILogo(full=false, className="d-sidebar-narrow")\n    ${c[3]}\n      ${c[6]} ${c[20]}\n      ${c[7]}(href="#")\n        CIcon(customClassName="nav-icon", icon=cilSpeedometer)\n        |  Nav item\n      ${c[8]}(visible)\n        ${c[7]}(href="#") Nav dropdown item\n\``,
  ],
  // 3: Compact navigation
  [
    `${sc[3]}\n\nexport const Example = () => (\n  <${c[0]} className="border-end">\n    <${c[3]} compact>\n      <${c[6]}>Compact nav</${c[6]}>\n      <${c[7]} href="#">\n        <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> ${c[24]}\n      </${c[7]}>\n      <${c[7]} href="#">\n        <CIcon customClassName="nav-icon" icon={cilLayers} /> Components\n      </${c[7]}>\n      <${c[8]} toggler={<><CIcon customClassName="nav-icon" icon={cilPuzzle} /> Nested group</>} visible>\n        <${c[7]} href="#">Item 1</${c[7]}>\n        <${c[7]} href="#">Item 2</${c[7]}>\n      </${c[8]}>\n    </${c[3]}>\n  </${c[0]}>\n)`,
    `${sc[3]}\n\nexport const Example = () => pug\`\n  ${c[0]}.border-end\n    ${c[3]}(compact)\n      ${c[6]} Compact nav\n      ${c[7]}(href="#")\n        CIcon(customClassName="nav-icon", icon=cilSpeedometer)\n        |  ${c[24]}\n      ${c[7]}(href="#")\n        CIcon(customClassName="nav-icon", icon=cilLayers)\n        |  Components\n      ${c[8]}(visible)\n        ${c[7]}(href="#") Item 1\n        ${c[7]}(href="#") Item 2\n\``,
  ],
  // 4: Tree navigation
  [
    `${sc[4]}\n\nexport const Example = () => (\n  <${c[0]} className="border-end">\n    <${c[3]} variant="tree">\n      <${c[8]} toggler={<><CIcon customClassName="nav-icon" icon={cilFolder} /> Parent item</>} visible>\n        <${c[7]} href="#">\n          <span className="nav-icon"><span className="nav-icon-bullet" /></span> Child item\n        </${c[7]}>\n        <${c[8]} toggler={<><span className="nav-icon"><span className="nav-icon-bullet" /></span> Nested group</>} visible>\n          <${c[7]} href="#">\n            <span className="nav-icon"><span className="nav-icon-bullet" /></span> Nested child\n          </${c[7]}>\n        </${c[8]}>\n      </${c[8]}>\n    </${c[3]}>\n  </${c[0]}>\n)`,
    `${sc[4]}\n\nexport const Example = () => pug\`\n  ${c[0]}.border-end\n    ${c[3]}(variant="tree")\n      ${c[8]}(visible)\n        ${c[7]}(href="#")\n          span.nav-icon\n            span.nav-icon-bullet\n          |  Child item\n        ${c[8]}(visible)\n          ${c[7]}(href="#")\n            span.nav-icon\n              span.nav-icon-bullet\n            |  Nested child\n\``,
  ],
  // 5: Group indicator
  [
    `${sc[5]}\n\nexport const Example = () => (\n  <${c[0]} className="border-end">\n    <${c[3]}>\n      <${c[8]} toggler={<><CIcon customClassName="nav-icon" icon={cilPuzzle} /> Items group</>} visible>\n        <${c[7]} href="#">Items group item</${c[7]}>\n        <${c[7]} href="#">Items group item</${c[7]}>\n      </${c[8]}>\n    </${c[3]}>\n  </${c[0]}>\n)`,
    `${sc[5]}\n\nexport const Example = () => pug\`\n  ${c[0]}.border-end\n    ${c[3]}\n      ${c[8]}(visible)\n        ${c[7]}(href="#") Items group item\n        ${c[7]}(href="#") Items group item\n\``,
  ],
  // 6: Custom group indicator
  [
    `${sc[6]}\n\nexport const Example = () => (\n  <${c[0]} className="border-end">\n    <${c[3]}>\n      <${c[8]}\n        toggler={({ visible }) => (\n          <>\n            <CIcon customClassName="nav-icon" icon={cilPuzzle} /> Items group\n            <span className="nav-group-toggle-indicator">\n              <CIcon className="icon icon-sm" icon={visible ? cilMinus : cilPlus} />\n            </span>\n          </>\n        )}\n        visible\n      >\n        <${c[7]} href="#">Items group item</${c[7]}>\n        <${c[7]} href="#">Items group item</${c[7]}>\n      </${c[8]}>\n    </${c[3]}>\n  </${c[0]}>\n)`,
    `${sc[6]}\n\nexport const Example = () => pug\`\n  ${c[0]}.border-end\n    ${c[3]}\n      ${c[8]}(\n        toggler=({ visible }) => pug\`\n          CIcon(customClassName="nav-icon", icon=cilPuzzle)\n          |  Items group\n          span.nav-group-toggle-indicator\n            CIcon.icon.icon-sm(icon=visible ? cilMinus : cilPlus)\n        \`,\n        visible\n      )\n        ${c[7]}(href="#") Items group item\n        ${c[7]}(href="#") Items group item\n\``,
  ],
  // 7: Controlled navigation group
  [
    `${sc[7]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(true)\n  const [locked, setLocked] = useState(true)\n\n  const handleVisibleChange = (value) => {\n    if (!value && locked) return\n    setVisible(value)\n  }\n\n  return (\n    <${c[0]} className="border-end">\n      <${c[3]}>\n        <${c[7]} href="#">\n          <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> ${c[24]}\n        </${c[7]}>\n        <${c[8]}\n          toggler={<><CIcon customClassName="nav-icon" icon={cilPuzzle} /> Active section</>}\n          visible={visible}\n          onVisibleChange={handleVisibleChange}\n        >\n          <${c[7]} href="#">Overview</${c[7]}>\n          <${c[7]} href="#">Settings</${c[7]}>\n        </${c[8]}>\n      </${c[3]}>\n      <${c[4]} className="border-top">\n        <${c[12]} color="primary" size="sm" onClick={() => setLocked(!locked)}>\n          {locked ? '${c[29]}' : '${c[30]}'}\n        </${c[12]}>\n      </${c[4]}>\n    </${c[0]}>\n  )\n}`,
    `${sc[7]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(true)\n  const [locked, setLocked] = useState(true)\n\n  const handleVisibleChange = (value) => {\n    if (!value && locked) return\n    setVisible(value)\n  }\n\n  return pug\`\n    ${c[0]}.border-end\n      ${c[3]}\n        ${c[7]}(href="#")\n          CIcon(customClassName="nav-icon", icon=cilSpeedometer)\n          |  ${c[24]}\n        ${c[8]}(\n          visible=visible,\n          onVisibleChange=handleVisibleChange\n        )\n          ${c[7]}(href="#") Overview\n          ${c[7]}(href="#") Settings\n      ${c[4]}.border-top\n        ${c[12]}(color="primary", size="sm", onClick=() => setLocked(!locked))\n          | #{locked ? '${c[29]}' : '${c[30]}'}\n  \`\n}`,
  ],
  // 8: Dark sidebar
  [
    `${sc[8]}\n\nexport const Example = () => (\n  <${c[0]} className="border-end" colorScheme="dark">\n    <${c[2]} className="border-bottom">\n      <${c[1]}>\n        <CoreUILogo full />\n      </${c[1]}>\n    </${c[2]}>\n    <${c[3]}>\n      <${c[6]}>${c[20]}</${c[6]}>\n      <${c[7]} href="#">\n        <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> Nav item\n      </${c[7]}>\n      <${c[7]} href="#">\n        <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> With badge{' '}\n        <${c[10]} color="primary ms-auto">NEW</${c[10]}>\n      </${c[7]}>\n      <${c[8]} toggler={<><CIcon customClassName="nav-icon" icon={cilPuzzle} /> Nav dropdown</>} visible>\n        <${c[7]} href="#">Nav dropdown item</${c[7]}>\n      </${c[8]}>\n    </${c[3]}>\n  </${c[0]}>\n)`,
    `${sc[8]}\n\nexport const Example = () => pug\`\n  ${c[0]}.border-end(colorScheme="dark")\n    ${c[2]}.border-bottom\n      ${c[1]}\n        CoreUILogo(full)\n    ${c[3]}\n      ${c[6]} ${c[20]}\n      ${c[7]}(href="#")\n        CIcon(customClassName="nav-icon", icon=cilSpeedometer)\n        |  Nav item\n      ${c[7]}(href="#")\n        CIcon(customClassName="nav-icon", icon=cilSpeedometer)\n        |  With badge\n        ${c[10]}(color="primary ms-auto") NEW\n      ${c[8]}(visible)\n        ${c[7]}(href="#") Nav dropdown item\n\``,
  ],
]

const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'colorScheme',
        type: "'dark' | 'light'",
        desc: '側邊欄配色方案，套用 .sidebar-dark 或 .sidebar-light。',
      },
      {
        name: 'narrow',
        type: 'boolean',
        default: 'false',
        desc: '是否啟用縮窄模式，僅顯示圖示（.sidebar-narrow）。',
      },
      {
        name: 'overlaid',
        type: 'boolean',
        default: 'false',
        desc: '是否以浮動遮罩模式顯示（.sidebar-overlaid）。',
      },
      {
        name: 'placement',
        type: "'start' | 'end'",
        desc: '側邊欄顯示於畫面起始側或結束側（.sidebar-start / .sidebar-end）。',
      },
      {
        name: 'position',
        type: "'fixed'",
        desc: '定位方式；設為 fixed 加上 .sidebar-fixed 固定側邊欄。',
      },
      {
        name: 'size',
        type: "'sm' | 'lg' | 'xl'",
        desc: '側邊欄寬度尺寸（.sidebar-sm / .sidebar-lg / .sidebar-xl）。',
      },
      {
        name: 'unfoldable',
        type: 'boolean',
        default: 'false',
        desc: '縮窄模式下滑鼠移入是否自動展開（.sidebar-narrow-unfoldable）。',
      },
      {
        name: 'visible',
        type: 'boolean',
        desc: '控制側邊欄展開或隱藏狀態。未設定時預設顯示。',
      },
      {
        name: 'onHide',
        type: '() => void',
        desc: '側邊欄開始隱藏時觸發的回呼函式。',
      },
      {
        name: 'onShow',
        type: '() => void',
        desc: '側邊欄開始展開時觸發的回呼函式。',
      },
      {
        name: 'onVisibleChange',
        type: '(visible: boolean) => void',
        desc: '側邊欄顯示狀態變更時觸發的回呼函式。',
      },
    ],
  },
  {
    name: c[1],
    props: [
      {
        name: 'as',
        type: 'ElementType',
        default: "'a'",
        desc: '渲染的 HTML 標籤或元件；預設為 a。',
      },
      {
        name: 'href',
        type: 'string',
        desc: '品牌超連結網址。',
      },
    ],
  },
  {
    name: c[3],
    props: [
      {
        name: 'as',
        type: 'ElementType',
        default: "'ul'",
        desc: '渲染的 HTML 標籤或元件。',
      },
      {
        name: 'compact',
        type: 'boolean',
        default: 'false',
        desc: '是否啟用緊湊模式，縮小導航項目垂直間距（.compact）。',
      },
      {
        name: 'variant',
        type: "'tree'",
        desc: '設為 "tree" 時套用樹狀層級樣式（.sidebar-nav-tree）。',
      },
    ],
  },
  {
    name: c[8],
    props: [
      {
        name: 'compact',
        type: 'boolean',
        default: 'false',
        desc: '該群組是否採用緊湊排版。',
      },
      {
        name: 'toggler',
        type: 'ReactNode | (({ visible }) => ReactNode)',
        desc: '展開收合切換觸發元素，可傳入節點或支援接收 visible 狀態的函式。',
      },
      {
        name: 'visible',
        type: 'boolean',
        desc: '控制該群組展開狀態（受控模式）。',
      },
      {
        name: 'onVisibleChange',
        type: '(visible: boolean) => void',
        desc: '群組展開或收合狀態變更時觸發的回呼函式。',
      },
    ],
  },
]

export function SidebarPage() {
  const [unfoldable, setUnfoldable] = useState(false)
  const [controlledVisible, setControlledVisible] = useState(true)
  const [locked, setLocked] = useState(true)

  const handleVisibleChange = (value) => {
    if (!value && locked) {
      return
    }
    setControlledVisible(value)
  }

  return (
    <>
      <h2 id="examples">Examples</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <div className="position-relative overflow-hidden" style={{ height: '900px', transform: 'translate(0)' }}>
          <CSidebar className="border-end h-100" unfoldable={unfoldable}>
            <CSidebarHeader className="position-relative">
              <CSidebarBrand>
                <CoreUILogo full className="d-sidebar-narrow-none" />
                <CoreUILogo full={false} className="d-sidebar-narrow" />
              </CSidebarBrand>
              <CButton
                className="d-flex d-sidebar-narrow-none"
                size="sm"
                variant="ghost"
                onClick={() => setUnfoldable(!unfoldable)}
              >
                <CIcon className="icon icon-lg d-sidebar-narrow-unfoldable" icon={cilSidebarOpen} />
                <CIcon className="icon icon-lg d-sidebar-narrow-unfoldable-none" icon={cilSidebarClose} />
              </CButton>
            </CSidebarHeader>
            <CSidebarNav variant="tree">
              <CNavTitle>{c[20]}</CNavTitle>
              <CNavItem href="#">
                <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> Nav item
              </CNavItem>
              <CNavItem disabled href="#">
                <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> Nav item
              </CNavItem>
              <CNavItem href="#">
                <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> With badge{' '}
                <CBadge color="primary ms-auto">NEW</CBadge>
              </CNavItem>
              <CNavGroup
                toggler={({ visible }) => (
                  <>
                    <CIcon customClassName="nav-icon" icon={cilPuzzle} /> Items group
                    <span className="nav-group-toggle-indicator">
                      <CIcon className="icon icon-sm" icon={visible ? cilMinus : cilPlus} />
                    </span>
                  </>
                )}
                compact
                visible
              >
                <CNavItem href="#">Item</CNavItem>
                <CNavItem href="#">Item</CNavItem>
                <CNavGroup
                  toggler={({ visible }) => (
                    <>
                      <span className="nav-icon">
                        <span className="nav-icon-bullet" />
                      </span>{' '}
                      Items group 2
                      <span className="nav-group-toggle-indicator">
                        <CIcon className="icon icon-sm" icon={visible ? cilMinus : cilPlus} />
                      </span>
                    </>
                  )}
                  visible
                >
                  <CNavItem href="#">Item</CNavItem>
                  <CNavItem href="#">Item</CNavItem>
                </CNavGroup>
              </CNavGroup>
              <CNavItem href={c[26]}>
                <CIcon customClassName="nav-icon" icon={cilCloudDownload} /> {c[25]}
              </CNavItem>
            </CSidebarNav>
            <CSidebarFooter>
              <CDropdown className="w-100" direction="dropup">
                <CDropdownToggle
                  caret={false}
                  className="w-100 d-flex gap-2 p-1 align-items-center"
                  variant="ghost"
                >
                  <CAvatar shape="rounded" size="md" src={avatar1} />
                  <div className="small text-start d-sidebar-narrow-none">
                    <div className="fw-semibold">{c[27]}</div>
                    <div>{c[28]}</div>
                  </div>
                  <CIcon className="nav-icon ms-auto d-sidebar-narrow-none" icon={cilOptions} />
                </CDropdownToggle>
                <CDropdownMenu className="w-100">
                  <div className="d-flex gap-2 px-2">
                    <CAvatar shape="rounded" size="md" src={avatar1} />
                    <div className="small text-start">
                      <div className="fw-semibold">{c[27]}</div>
                      <div>{c[28]}</div>
                    </div>
                  </div>
                  <CDropdownDivider />
                  {userDropdownItems.map((item) => (
                    <CDropdownItem key={item.text} href="#">
                      <div className="d-flex align-items-center gap-2">
                        <CIcon icon={item.icon} />
                        {item.text}
                      </div>
                    </CDropdownItem>
                  ))}
                  <CDropdownDivider />
                  <CDropdownItem href="#">
                    <div className="d-flex align-items-center gap-2">
                      <CIcon icon={cilAccountLogout} />
                      Logout
                    </div>
                  </CDropdownItem>
                </CDropdownMenu>
              </CDropdown>
            </CSidebarFooter>
          </CSidebar>
        </div>
      </TestDocCard>

      <h3 id="narrow-sidebar">Narrow sidebar</h3>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CSidebar className="border-end" narrow>
          <CSidebarHeader className="border-bottom">
            <CSidebarBrand>
              <CoreUILogo full={false} />
            </CSidebarBrand>
          </CSidebarHeader>
          <CSidebarNav>
            <CNavItem href="#">
              <CIcon customClassName="nav-icon" icon={cilSpeedometer} />
            </CNavItem>
            <CNavItem href="#">
              <CIcon customClassName="nav-icon" icon={cilCloudDownload} />
            </CNavItem>
          </CSidebarNav>
        </CSidebar>
      </TestDocCard>

      <h3 id="unfoldable-sidebar">Unfoldable sidebar</h3>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CSidebar className="border-end" unfoldable>
          <CSidebarHeader className="border-bottom">
            <CSidebarBrand>
              <CoreUILogo full className="d-sidebar-narrow-none" />
              <CoreUILogo full={false} className="d-sidebar-narrow" />
            </CSidebarBrand>
          </CSidebarHeader>
          <CSidebarNav>
            <CNavTitle>{c[20]}</CNavTitle>
            <CNavItem href="#">
              <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> Nav item
            </CNavItem>
            <CNavGroup
              toggler={
                <>
                  <CIcon customClassName="nav-icon" icon={cilPuzzle} /> Nav dropdown
                </>
              }
              visible
            >
              <CNavItem href="#">Nav dropdown item</CNavItem>
            </CNavGroup>
          </CSidebarNav>
        </CSidebar>
      </TestDocCard>

      <h2 id="navigation">Navigation</h2>
      <h3 id="compact-navigation">Compact navigation</h3>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CSidebar className="border-end">
          <CSidebarNav compact>
            <CNavTitle>Compact nav</CNavTitle>
            <CNavItem href="#">
              <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> {c[24]}
            </CNavItem>
            <CNavItem href="#">
              <CIcon customClassName="nav-icon" icon={cilLayers} /> Components
            </CNavItem>
            <CNavGroup
              toggler={
                <>
                  <CIcon customClassName="nav-icon" icon={cilPuzzle} /> Nested group
                </>
              }
              visible
            >
              <CNavItem href="#">Item 1</CNavItem>
              <CNavItem href="#">Item 2</CNavItem>
            </CNavGroup>
          </CSidebarNav>
        </CSidebar>
      </TestDocCard>

      <h3 id="tree-navigation">Tree navigation</h3>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <CSidebar className="border-end">
          <CSidebarNav variant="tree">
            <CNavGroup
              toggler={
                <>
                  <CIcon customClassName="nav-icon" icon={cilFolder} /> Parent item
                </>
              }
              visible
            >
              <CNavItem href="#">
                <span className="nav-icon">
                  <span className="nav-icon-bullet" />
                </span>{' '}
                Child item
              </CNavItem>
              <CNavGroup
                toggler={
                  <>
                    <span className="nav-icon">
                      <span className="nav-icon-bullet" />
                    </span>{' '}
                    Nested group
                  </>
                }
                visible
              >
                <CNavItem href="#">
                  <span className="nav-icon">
                    <span className="nav-icon-bullet" />
                  </span>{' '}
                  Nested child
                </CNavItem>
              </CNavGroup>
            </CNavGroup>
          </CSidebarNav>
        </CSidebar>
      </TestDocCard>

      <h3 id="group-indicator">Group indicator</h3>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        <CSidebar className="border-end">
          <CSidebarNav>
            <CNavGroup
              toggler={
                <>
                  <CIcon customClassName="nav-icon" icon={cilPuzzle} /> Items group
                </>
              }
              visible
            >
              <CNavItem href="#">Items group item</CNavItem>
              <CNavItem href="#">Items group item</CNavItem>
            </CNavGroup>
          </CSidebarNav>
        </CSidebar>
      </TestDocCard>

      <h3 id="custom-group-indicator">Custom group indicator</h3>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        <CSidebar className="border-end">
          <CSidebarNav>
            <CNavGroup
              toggler={({ visible }) => (
                <>
                  <CIcon customClassName="nav-icon" icon={cilPuzzle} /> Items group
                  <span className="nav-group-toggle-indicator">
                    <CIcon className="icon icon-sm" icon={visible ? cilMinus : cilPlus} />
                  </span>
                </>
              )}
              visible
            >
              <CNavItem href="#">Items group item</CNavItem>
              <CNavItem href="#">Items group item</CNavItem>
            </CNavGroup>
          </CSidebarNav>
        </CSidebar>
      </TestDocCard>

      <h3 id="controlled-navigation-group">Controlled navigation group</h3>
      <TestDocCard code={ex[7][0]} jsxCode={ex[7][0]} pugCode={ex[7][1]}>
        <CSidebar className="border-end">
          <CSidebarNav>
            <CNavItem href="#">
              <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> {c[24]}
            </CNavItem>
            <CNavGroup
              toggler={
                <>
                  <CIcon customClassName="nav-icon" icon={cilPuzzle} /> Active section
                </>
              }
              visible={controlledVisible}
              onVisibleChange={handleVisibleChange}
            >
              <CNavItem href="#">Overview</CNavItem>
              <CNavItem href="#">Settings</CNavItem>
            </CNavGroup>
          </CSidebarNav>
          <CSidebarFooter className="border-top">
            <CButton color="primary" size="sm" onClick={() => setLocked(!locked)}>
              {locked ? c[29] : c[30]}
            </CButton>
          </CSidebarFooter>
        </CSidebar>
      </TestDocCard>

      <h2 id="dark-sidebar">Dark sidebar</h2>
      <TestDocCard code={ex[8][0]} jsxCode={ex[8][0]} pugCode={ex[8][1]}>
        <CSidebar className="border-end" colorScheme="dark">
          <CSidebarHeader className="border-bottom">
            <CSidebarBrand>
              <CoreUILogo full />
            </CSidebarBrand>
          </CSidebarHeader>
          <CSidebarNav>
            <CNavTitle>{c[20]}</CNavTitle>
            <CNavItem href="#">
              <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> Nav item
            </CNavItem>
            <CNavItem href="#">
              <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> With badge{' '}
              <CBadge color="primary ms-auto">NEW</CBadge>
            </CNavItem>
            <CNavGroup
              toggler={
                <>
                  <CIcon customClassName="nav-icon" icon={cilPuzzle} /> Nav dropdown
                </>
              }
              visible
            >
              <CNavItem href="#">Nav dropdown item</CNavItem>
            </CNavGroup>
          </CSidebarNav>
        </CSidebar>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default SidebarPage
