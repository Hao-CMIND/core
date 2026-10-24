/**
 * 導覽列組件文檔與實體驗證頁面 (NavbarPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import signetImg from '@/assets/coreui-signet.svg'
import { CNavbar } from '@/coreui/components/CNavbar.jsx'
import { CContainer } from '@/coreui/components/CContainer.jsx'
import { CNavbarBrand } from '@/coreui/components/CNavbarBrand.jsx'
import { CNavbarToggler } from '@/coreui/components/CNavbarToggler.jsx'
import { CCollapse } from '@/coreui/components/CCollapse.jsx'
import { CNavbarNav } from '@/coreui/components/CNavbarNav.jsx'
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
import { CInputGroup } from '@/coreui/components/CInputGroup.jsx'
import { CInputGroupText } from '@/coreui/components/CInputGroupText.jsx'
import { CNavbarText } from '@/coreui/components/CNavbarText.jsx'
import { COffcanvas } from '@/coreui/components/COffcanvas.jsx'
import { COffcanvasHeader } from '@/coreui/components/COffcanvasHeader.jsx'
import { COffcanvasTitle } from '@/coreui/components/COffcanvasTitle.jsx'
import { CCloseButton } from '@/coreui/components/CCloseButton.jsx'
import { COffcanvasBody } from '@/coreui/components/COffcanvasBody.jsx'

const c = [
  'CNavbar',
  'CContainer',
  'CNavbarBrand',
  'CNavbarToggler',
  'CCollapse',
  'CNavbarNav',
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
  'CInputGroup',
  'CInputGroupText',
  'CNavbarText',
  'COffcanvas',
  'COffcanvasHeader',
  'COffcanvasTitle',
  'CCloseButton',
  'COffcanvasBody',
  'Navbar',
  'Home',
  'Link',
  'Dropdown button',
  'Action',
  'Another action',
  'Something else here',
  'Disabled',
  'Search',
  'CoreUI',
  'Toggle navigation',
  'Features',
  'Pricing',
  'Dropdown link',
  'Username',
  'Main button',
  'Smaller button',
  'Navbar text with an inline element',
  'Default',
  'Fixed top',
  'Fixed bottom',
  'Sticky top',
  'Hidden brand',
  'Collapsed content',
  'Toggleable via the navbar brand.',
  'Offcanvas navbar',
  'Offcanvas',
  '/assets/brand/coreui-signet.svg',
  (list, stateDecl = '') => {
    const imp = list.length > 6 ? `{\n  ${list.join(',\n  ')},\n}` : `{ ${list.join(', ')} }`
    const hook = stateDecl ? ', { useState }' : ''
    return `import React${hook} from 'react'\nimport ${imp} from '@coreui/react'`
  },
  (body, script, stateDecl = '') => {
    if (stateDecl) {
      return `${script}\n\nexport const NavbarExample = () => {\n  const ${stateDecl}\n  return (\n${body}\n  )\n}`
    }
    return `${script}\n\nexport const NavbarExample = () => (\n${body}\n)`
  },
  (body, script, stateDecl = '') => {
    if (stateDecl) {
      return `${script}\n\nexport const NavbarExample = () => {\n  const ${stateDecl}\n  return pug\`\n${body}\n  \`\n}`
    }
    return `${script}\n\nexport const NavbarExample = () => pug\`\n${body}\n\``
  },
  (pad, color = 'success', btnText = c[32]) => [
    `${pad}<${c[13]} className="d-flex">\n${pad}  <${c[14]} type="search" className="me-2" placeholder="${c[32]}" />\n${pad}  <${c[15]} type="submit" color="${color}" variant="outline">${btnText}</${c[15]}>\n${pad}</${c[13]}>`,
    `${pad}${c[13]}.d-flex\n${pad}  ${c[14]}.me-2(type="search" placeholder="${c[32]}")\n${pad}  ${c[15]}(type="submit" color="${color}" variant="outline") ${btnText.trim()}`
  ],
  (pad, toggleAttr = ' color="secondary"', togglePugAttr = '(color="secondary")', label = c[27]) => [
    `${pad}<${c[8]} variant="nav-item" popper={false}>\n${pad}  <${c[9]}${toggleAttr}>${label}</${c[9]}>\n${pad}  <${c[10]}>\n${pad}    <${c[11]} href="#">${c[28]}</${c[11]}>\n${pad}    <${c[11]} href="#">${c[29]}</${c[11]}>\n${pad}    <${c[12]} />\n${pad}    <${c[11]} href="#">${c[30]}</${c[11]}>\n${pad}  </${c[10]}>\n${pad}</${c[8]}>`,
    `${pad}${c[8]}(variant="nav-item" popper={false})\n${pad}  ${c[9]}${togglePugAttr} ${label}\n${pad}  ${c[10]}\n${pad}    ${c[11]}(href="#") ${c[28]}\n${pad}    ${c[11]}(href="#") ${c[29]}\n${pad}    ${c[12]}\n${pad}    ${c[11]}(href="#") ${c[30]}`
  ],
  [
    `      <CNavbarToggler\n        aria-label="Toggle navigation"\n        aria-expanded={visible}\n        onClick={() => setVisible(!visible)}\n      />`,
    `      CNavbarToggler(\n        aria-label="Toggle navigation"\n        aria-expanded={visible}\n        onClick=() => setVisible(!visible)\n      )`
  ],
  (hPlacement = '', pPlacement = '', brand = c[24], hCont = 'fluid', pCont = 'fluid') => [
    `  <${c[0]} colorScheme="light" className="bg-light"${hPlacement}>\n    <${c[1]} ${hCont}>\n      <${c[2]} href="#">${brand}</${c[2]}>\n    </${c[1]}>\n  </${c[0]}>`,
    `  ${c[0]}.bg-light(colorScheme="light"${pPlacement})\n    ${c[1]}(${pCont})\n      ${c[2]}(href="#") ${brand}`
  ],
  (pad = '        ') => [
    `${pad}<${c[5]}>\n${pad}  <${c[6]}>\n${pad}    <${c[7]} href="#" active> ${c[25]} </${c[7]}>\n${pad}  </${c[6]}>\n${pad}  <${c[6]}>\n${pad}    <${c[7]} href="#">${c[26]}</${c[7]}>\n${pad}  </${c[6]}>\n${c[56](pad + '  ')[0]}\n${pad}  <${c[6]}>\n${pad}    <${c[7]} href="#" disabled> ${c[31]} </${c[7]}>\n${pad}  </${c[6]}>\n${pad}</${c[5]}>`,
    `${pad}${c[5]}\n${pad}  ${c[6]}\n${pad}    ${c[7]}(href="#" active) ${c[25]}\n${pad}  ${c[6]}\n${pad}    ${c[7]}(href="#") ${c[26]}\n${c[56](pad + '  ')[1]}\n${pad}  ${c[6]}\n${pad}    ${c[7]}(href="#" disabled) ${c[31]}`
  ],
  (hExp = '', pExp = '', sfx = '') => [
    `  <${c[0]} colorScheme="light" className="bg-light"${hExp}>\n    <${c[1]} fluid>\n      <${c[2]}>${c[49]}</${c[2]}>\n      <${c[3]}\n        aria-controls="offcanvasNavbar${sfx}"\n        aria-label="${c[34]}"\n        onClick={() => setVisibleOffcanvas${sfx}(!visibleOffcanvas${sfx})}\n      />\n      <${c[19]}\n        id="offcanvasNavbar${sfx}"\n        placement="end"\n        visible={visibleOffcanvas${sfx}}\n        onHide={() => setVisibleOffcanvas${sfx}(false)}\n      >\n        <${c[20]}>\n          <${c[21]}>${c[50]}</${c[21]}>\n          <${c[22]} className="text-reset" onClick={() => setVisibleOffcanvas${sfx}(false)} />\n        </${c[20]}>\n        <${c[23]}>\n${c[59]('          ')[0]}\n${c[55]('          ', 'success', ` ${c[32]} `)[0]}\n        </${c[23]}>\n      </${c[19]}>\n    </${c[1]}>\n  </${c[0]}>`,
    `  ${c[0]}.bg-light(colorScheme="light"${pExp})\n    ${c[1]}(fluid)\n      ${c[2]} ${c[49]}\n      ${c[3]}(\n        aria-controls="offcanvasNavbar${sfx}"\n        aria-label="${c[34]}"\n        onClick=() => setVisibleOffcanvas${sfx}(!visibleOffcanvas${sfx})\n      )\n      ${c[19]}#offcanvasNavbar${sfx}(\n        placement="end"\n        visible={visibleOffcanvas${sfx}}\n        onHide=() => setVisibleOffcanvas${sfx}(false)\n      )\n        ${c[20]}\n          ${c[21]} ${c[50]}\n          ${c[22]}.text-reset(onClick=() => setVisibleOffcanvas${sfx}(false))\n        ${c[23]}\n${c[59]('          ')[1]}\n${c[55]('          ')[1]}`
  ],
  (pos) => {
    const b6H = `      <${c[2]} href="#">${c[24]}</${c[2]}>`
    const b6P = `      ${c[2]}(href="#") ${c[24]}`
    const b8H = `        <${c[2]} href="#">${c[46]}</${c[2]}>\n`
    const b8P = `        ${c[2]}(href="#") ${c[46]}\n`
    return [
      `  <${c[0]} expand="lg" colorScheme="light" className="bg-light">\n    <${c[1]} fluid>\n${pos === 1 ? `${b6H}\n` : ''}${c[57][0]}${pos === 2 ? `\n${b6H}` : ''}\n      <${c[4]} className="navbar-collapse" visible={visible}>\n${pos === 0 ? b8H : ''}        <${c[5]} className="me-auto mb-2 mb-lg-0">${s[8]}\n        </${c[5]}>\n${c[55]('        ')[0]}\n      </${c[4]}>\n    </${c[1]}>\n  </${c[0]}>`,
      `  ${c[0]}.bg-light(expand="lg" colorScheme="light")\n    ${c[1]}(fluid)\n${pos === 1 ? `${b6P}\n` : ''}${c[57][1]}${pos === 2 ? `\n${b6P}` : ''}\n      ${c[4]}.navbar-collapse(visible=visible)\n${pos === 0 ? b8P : ''}        ${c[5]}.me-auto.mb-2.mb-lg-0${s[9]}\n${c[55]('        ')[1]}`
    ]
  },
  (navH, navP) => [
    `  <${c[0]} expand="lg" colorScheme="light" className="bg-light">\n    <${c[1]} fluid>\n      <${c[2]} href="#">${c[24]}</${c[2]}>\n${c[57][0]}\n      <${c[4]} className="navbar-collapse" visible={visible}>\n${navH}\n      </${c[4]}>\n    </${c[1]}>\n  </${c[0]}>`,
    `  ${c[0]}.bg-light(expand="lg" colorScheme="light")\n    ${c[1]}(fluid)\n      ${c[2]}(href="#") ${c[24]}\n${c[57][1]}\n      ${c[4]}.navbar-collapse(visible=visible)\n${navP}`
  ]
]

const dropdownItems = [c[28], c[29]]

const brandImgs = [
  { exIdx: 2 },
  { exIdx: 3, cls: 'd-inline-block align-top', text: c[33] }
]

const navLinks = [
  { text: c[25], hText: ` ${c[25]} `, active: true },
  { text: c[35], hText: c[35] },
  { text: c[36], hText: c[36] },
  { text: c[31], hText: c[31], disabled: true }
]

const basicNavLinks = [
  { text: c[25], hText: ` ${c[25]} `, active: true },
  { text: c[26], hText: c[26] },
  { text: c[31], hText: ` ${c[31]} `, disabled: true }
]

const colorSchemes = [
  {
    scheme: 'dark',
    cls: 'bg-dark',
    btn: 'light',
    hAttr: 'colorScheme="dark" className="bg-dark"',
    pAttr: '.bg-dark(expand="lg" colorScheme="dark")'
  },
  {
    scheme: 'dark',
    cls: 'bg-primary',
    btn: 'light',
    hAttr: 'colorScheme="dark" className="bg-primary"',
    pAttr: '.bg-primary(expand="lg" colorScheme="dark")'
  },
  {
    scheme: 'light',
    style: { backgroundColor: '#e3f2fd' },
    btn: 'primary',
    hAttr: 'colorScheme="light" style={{ backgroundColor: "#e3f2fd" }}',
    pAttr: '(expand="lg" colorScheme="light" style={{ backgroundColor: "#e3f2fd" }})'
  }
]

const placements = [
  { exIdx: 15, text: c[42] },
  { exIdx: 16, placement: 'fixed-top', text: c[43], wrap: true },
  { exIdx: 17, placement: 'fixed-bottom', text: c[44], wrap: true },
  { exIdx: 18, placement: 'sticky-top', text: c[45] }
]

const togglers = [
  { exIdx: 19, visIdx: 5, pos: 0 },
  { exIdx: 20, visIdx: 6, pos: 1 },
  { exIdx: 21, visIdx: 7, pos: 2 }
]

const offcanvases = [
  { exIdx: 23, visIdx: 9, id: 'offcanvasNavbar' },
  { exIdx: 24, visIdx: 10, id: 'offcanvasNavbar2', expand: 'xxl' }
]

const sc = [
  c[52](c.slice(0, 16), '[visible, setVisible] = useState(true)'),
  c[52](c.slice(0, 3)),
  c[52](c.slice(0, 8), '[visible, setVisible] = useState(true)'),
  c[52]([...c.slice(0, 6), c[7]], '[visible, setVisible] = useState(true)'),
  c[52](c.slice(0, 13), '[visible, setVisible] = useState(true)'),
  c[52]([c[0], c[1], c[13], c[14], c[15]]),
  c[52]([...c.slice(0, 3), c[13], c[14], c[15]]),
  c[52]([c[0], c[13], c[16], c[17], c[14]]),
  c[52]([c[0], c[13], c[15]]),
  c[52]([c[0], c[1], c[18]]),
  c[52]([c[1], c[0], c[2]]),
  c[52]([c[0], c[1], c[3], c[4], c[2], ...c.slice(5, 8), ...c.slice(13, 16)], '[visible, setVisible] = useState(true)'),
  c[52]([...c.slice(0, 8), ...c.slice(13, 16)], '[visible, setVisible] = useState(true)'),
  c[52]([c[0], c[1], c[3], c[2], ...c.slice(4, 8), ...c.slice(13, 16)], '[visible, setVisible] = useState(true)'),
  c[52]([c[4], c[0], c[1], c[3]], '[visibleExternalContent, setVisibleExternalContent] = useState(false)'),
  c[52]([...c.slice(0, 4), ...c.slice(19, 24), ...c.slice(5, 16)], '[visibleOffcanvas, setVisibleOffcanvas] = useState(false)'),
  c[52]([...c.slice(0, 4), ...c.slice(19, 24), ...c.slice(5, 16)], '[visibleOffcanvas2, setVisibleOffcanvas2] = useState(false)')
]

const s = Array(10).fill('')

for (const item of navLinks) {
  const attr = item.active ? ' active' : item.disabled ? ' disabled' : ''
  s[0] += `\n          <${c[6]}>\n            <${c[7]} href="#"${attr}>${item.hText}</${c[7]}>\n          </${c[6]}>`
  s[1] += `\n          ${c[6]}\n            ${c[7]}(href="#"${attr}) ${item.text}`
  s[2] += `\n          <${c[7]} href="#"${attr}>${item.hText}</${c[7]}>`
  s[3] += `\n          ${c[7]}(href="#"${attr}) ${item.text}`
  if (!item.disabled) {
    s[4] = s[0]
    s[5] = s[1]
  }
}

for (const [idx, cs] of colorSchemes.entries()) {
  s[6] += `${idx ? '\n  <br />\n' : ''}  <${c[0]} expand="lg" ${cs.hAttr}>\n    <${c[1]} fluid>\n      <${c[2]} href="#">${c[24]}</${c[2]}>\n${c[57][0]}\n      <${c[4]} className="navbar-collapse" visible={visible}>\n${c[59]()[0]}\n${c[55]('        ', cs.btn)[0]}\n      </${c[4]}>\n    </${c[1]}>\n  </${c[0]}>`
  s[7] += `${idx ? '\n  br\n' : ''}  ${c[0]}${cs.pAttr}\n    ${c[1]}(fluid)\n      ${c[2]}(href="#") ${c[24]}\n${c[57][1]}\n      ${c[4]}.navbar-collapse(visible=visible)\n${c[59]()[1]}\n${c[55]('        ', cs.btn)[1]}`
}

for (const item of basicNavLinks) {
  const attr = item.active ? ' active' : item.disabled ? ' disabled' : ''
  s[8] += `\n          <${c[6]}>\n            <${c[7]} href="#"${attr}>${item.hText}</${c[7]}>\n          </${c[6]}>`
  s[9] += `\n          ${c[6]}\n            ${c[7]}(href="#"${attr}) ${item.text}`
}

const ex = [
  [
    `  <${c[0]} expand="lg" colorScheme="light" className="bg-light">\n    <${c[1]} fluid>\n      <${c[2]} href="#">${c[24]}</${c[2]}>\n      <${c[3]} onClick={() => setVisible(!visible)} />\n      <${c[4]} className="navbar-collapse" visible={visible}>\n${c[59]()[0]}\n${c[55]('        ')[0]}\n      </${c[4]}>\n    </${c[1]}>\n  </${c[0]}>`,
    `  ${c[0]}.bg-light(expand="lg" colorScheme="light")\n    ${c[1]}(fluid)\n      ${c[2]}(href="#") ${c[24]}\n      ${c[3]}(onClick=() => setVisible(!visible))\n      ${c[4]}.navbar-collapse(visible=visible)\n${c[59]()[1]}\n${c[55]('        ')[1]}`,
    0,
    '[visible, setVisible] = useState(true)'
  ],
  [
    `${c[58]()[0]}\n  <br />\n  <${c[0]} colorScheme="light" className="bg-light">\n    <${c[1]} fluid>\n      <${c[2]} className="mb-0 h1">${c[24]}</${c[2]}>\n    </${c[1]}>\n  </${c[0]}>`,
    `${c[58]()[1]}\n  br\n  ${c[0]}.bg-light(colorScheme="light")\n    ${c[1]}(fluid)\n      ${c[2]}.mb-0.h1 ${c[24]}`,
    1,
    ''
  ],
  [
    `  <${c[0]} colorScheme="light" className="bg-light">\n    <${c[1]} fluid>\n      <${c[2]} href="#">\n        <img src="${c[51]}" alt="" width="22" height="24" />\n      </${c[2]}>\n    </${c[1]}>\n  </${c[0]}>`,
    `  ${c[0]}.bg-light(colorScheme="light")\n    ${c[1]}(fluid)\n      ${c[2]}(href="#")\n        img(src="${c[51]}" alt="" width="22" height="24")`,
    1,
    ''
  ],
  [
    `  <${c[0]} colorScheme="light" className="bg-light">\n    <${c[1]} fluid>\n      <${c[2]} href="#">\n        <img\n          src="${c[51]}"\n          alt=""\n          width="22"\n          height="24"\n          className="d-inline-block align-top"\n        />\n        ${c[33]}\n      </${c[2]}>\n    </${c[1]}>\n  </${c[0]}>`,
    `  ${c[0]}.bg-light(colorScheme="light")\n    ${c[1]}(fluid)\n      ${c[2]}(href="#")\n        img.d-inline-block.align-top(\n          src="${c[51]}"\n          alt=""\n          width="22"\n          height="24"\n        )\n        |  ${c[33]}`,
    1,
    ''
  ],
  [...c[62](`        <${c[5]}>${s[0]}\n        </${c[5]}>`, `        ${c[5]}${s[1]}`), 2, '[visible, setVisible] = useState(true)'],
  [...c[62](`        <${c[5]} as="nav">${s[2]}\n        </${c[5]}>`, `        ${c[5]}(as="nav")${s[3]}`), 3, '[visible, setVisible] = useState(true)'],
  [
    ...c[62](
      `        <${c[5]}>${s[4]}\n${c[56]('          ', '', '', c[37])[0]}\n        </${c[5]}>`,
      `        ${c[5]}${s[5]}\n${c[56]('          ', '', '', c[37])[1]}`
    ),
    4,
    '[visible, setVisible] = useState(true)'
  ],
  [
    `  <${c[0]} colorScheme="light" className="bg-light">\n    <${c[1]} fluid>\n${c[55]('      ')[0]}\n    </${c[1]}>\n  </${c[0]}>`,
    `  ${c[0]}.bg-light(colorScheme="light")\n    ${c[1]}(fluid)\n${c[55]('      ')[1]}`,
    5,
    ''
  ],
  [
    `  <${c[0]} colorScheme="light" className="bg-light">\n    <${c[1]} fluid>\n      <${c[2]} href="#">${c[24]}</${c[2]}>\n${c[55]('      ')[0]}\n    </${c[1]}>\n  </${c[0]}>`,
    `  ${c[0]}.bg-light(colorScheme="light")\n    ${c[1]}(fluid)\n      ${c[2]}(href="#") ${c[24]}\n${c[55]('      ')[1]}`,
    6,
    ''
  ],
  [
    `  <${c[0]} colorScheme="light" className="bg-light">\n    <${c[13]} className="container-fluid">\n      <${c[16]}>\n        <${c[17]} id="basic-addon1">@</${c[17]}>\n        <${c[14]} placeholder="${c[38]}" aria-label="${c[38]}" aria-describedby="basic-addon1" />\n      </${c[16]}>\n    </${c[13]}>\n  </${c[0]}>`,
    `  ${c[0]}.bg-light(colorScheme="light")\n    ${c[13]}.container-fluid\n      ${c[16]}\n        ${c[17]}#basic-addon1 @\n        ${c[14]}(placeholder="${c[38]}" aria-label="${c[38]}" aria-describedby="basic-addon1")`,
    7,
    ''
  ],
  [
    `  <${c[0]} colorScheme="light" className="bg-light">\n    <${c[13]} className="container-fluid justify-content-start">\n      <${c[15]} type="button" color="success" variant="outline" className="me-2">${c[39]}</${c[15]}>\n      <${c[15]} type="button" color="secondary" variant="outline" size="sm">${c[40]}</${c[15]}>\n    </${c[13]}>\n  </${c[0]}>`,
    `  ${c[0]}.bg-light(colorScheme="light")\n    ${c[13]}.container-fluid.justify-content-start\n      ${c[15]}.me-2(type="button" color="success" variant="outline") ${c[39]}\n      ${c[15]}(type="button" color="secondary" variant="outline" size="sm") ${c[40]}`,
    8,
    ''
  ],
  [
    `  <${c[0]} colorScheme="light" className="bg-light">\n    <${c[1]} fluid>\n      <${c[18]}>${c[41]}</${c[18]}>\n    </${c[1]}>\n  </${c[0]}>`,
    `  ${c[0]}.bg-light(colorScheme="light")\n    ${c[1]}(fluid)\n      ${c[18]} ${c[41]}`,
    9,
    ''
  ],
  [s[6], s[7], 0, '[visible, setVisible] = useState(true)'],
  [
    `  <${c[1]}>\n    <${c[0]} colorScheme="light" className="bg-light">\n      <${c[1]} fluid>\n        <${c[2]} href="#">${c[24]}</${c[2]}>\n      </${c[1]}>\n    </${c[0]}>\n  </${c[1]}>`,
    `  ${c[1]}\n    ${c[0]}.bg-light(colorScheme="light")\n      ${c[1]}(fluid)\n        ${c[2]}(href="#") ${c[24]}`,
    10,
    ''
  ],
  [...c[58]('', '', c[24], 'breakpoint="md"', 'breakpoint="md"'), 1, ''],
  [...c[58]('', '', c[42]), 1, ''],
  [...c[58](' placement="fixed-top"', ' placement="fixed-top"', c[43]), 1, ''],
  [...c[58](' placement="fixed-bottom"', ' placement="fixed-bottom"', c[44]), 1, ''],
  [...c[58](' placement="sticky-top"', ' placement="sticky-top"', c[45]), 1, ''],
  [...c[61](0), 11, '[visible, setVisible] = useState(true)'],
  [...c[61](1), 12, '[visible, setVisible] = useState(true)'],
  [...c[61](2), 13, '[visible, setVisible] = useState(true)'],
  [
    `  <${c[4]}\n    id="navbarToggleExternalContent"\n    visible={visibleExternalContent}\n    data-theme="dark"\n  >\n    <div className="bg-dark p-4">\n      <h5 className="text-body-emphasis h4">${c[47]}</h5>\n      <span className="text-body-secondary">${c[48]}</span>\n    </div>\n  </${c[4]}>\n  <${c[0]} colorScheme="dark" className="bg-dark">\n    <${c[1]} fluid>\n      <${c[3]}\n        aria-controls="navbarToggleExternalContent"\n        aria-label="${c[34]}"\n        onClick={() => setVisibleExternalContent(!visibleExternalContent)}\n      />\n    </${c[1]}>\n  </${c[0]}>`,
    `  ${c[4]}#navbarToggleExternalContent(visible=visibleExternalContent data-theme="dark")\n    div.bg-dark.p-4\n      h5.text-body-emphasis.h4 ${c[47]}\n      span.text-body-secondary ${c[48]}\n  ${c[0]}.bg-dark(colorScheme="dark")\n    ${c[1]}(fluid)\n      ${c[3]}(\n        aria-controls="navbarToggleExternalContent"\n        aria-label="${c[34]}"\n        onClick=() => setVisibleExternalContent(!visibleExternalContent)\n      )`,
    14,
    '[visibleExternalContent, setVisibleExternalContent] = useState(false)'
  ],
  [...c[60](), 15, '[visibleOffcanvas, setVisibleOffcanvas] = useState(false)'],
  [...c[60](' expand="xxl"', ' expand="xxl"', '2'), 16, '[visibleOffcanvas2, setVisibleOffcanvas2] = useState(false)']
].map(([h, p, i, stateDecl]) => [c[53](h, sc[i], stateDecl), c[54](p, sc[i], stateDecl)])

const apiItems = [
  {
    name: c[0],
    props: [
      { name: 'as', type: 'string', default: "'nav'", desc: '要渲染的 HTML 標籤。' },
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        desc: '導覽列背景色，套用 bg-{color} class。'
      },
      {
        name: 'colorScheme',
        type: "'dark' | 'light'",
        desc: '導覽列配色主題，以 data-coreui-theme 屬性套用到根元素。'
      },
      {
        name: 'container',
        type: "boolean | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'fluid'",
        desc: '在導覽列內層包一個容器 div：true 為 container，字串為 container-{值}；未設定則不包。'
      },
      {
        name: 'expand',
        type: "boolean | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'",
        desc: '導覽列展開的響應式斷點：true 為 navbar-expand（永遠展開），字串為 navbar-expand-{值}。'
      },
      {
        name: 'placement',
        type: "'fixed-top' | 'fixed-bottom' | 'sticky-top'",
        desc: '導覽列定位方式，直接作為 class 套用。'
      }
    ]
  },
  {
    name: c[2],
    props: [
      { name: 'as', type: 'string', default: "'a'", desc: '要渲染的 HTML 標籤。' },
      { name: 'href', type: 'string', desc: '連結網址，作為 href 屬性輸出。' }
    ]
  },
  {
    name: c[5],
    props: [{ name: 'as', type: 'string', default: "'ul'", desc: '要渲染的 HTML 標籤。' }]
  }
]

export function NavbarPage() {
  const [vis, setVis] = useState([true, true, true, true, true, true, true, true, false, false, false])

  const toggleVis = (idx) => {
    setVis((prev) => prev.map((v, i) => (i === idx ? !v : v)))
  }

  const setVisVal = (idx, val) => {
    setVis((prev) => prev.map((v, i) => (i === idx ? val : v)))
  }

  return (
    <>
      <h2 id="basic-usage">Basic usage</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CNavbar expand="lg" colorScheme="light" className="bg-light">
          <CContainer fluid>
            <CNavbarBrand href="#">{c[24]}</CNavbarBrand>
            <CNavbarToggler onClick={() => toggleVis(0)} />
            <CCollapse className="navbar-collapse" visible={vis[0]}>
              <CNavbarNav>
                <CNavItem>
                  <CNavLink href="#" active>
                    {' '}
                    {c[25]}{' '}
                  </CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">{c[26]}</CNavLink>
                </CNavItem>
                <CDropdown variant="nav-item" popper={false}>
                  <CDropdownToggle color="secondary">{c[27]}</CDropdownToggle>
                  <CDropdownMenu>
                    {dropdownItems.map((t) => (
                      <CDropdownItem key={t} href="#">
                        {t}
                      </CDropdownItem>
                    ))}
                    <CDropdownDivider />
                    <CDropdownItem href="#">{c[30]}</CDropdownItem>
                  </CDropdownMenu>
                </CDropdown>
                <CNavItem>
                  <CNavLink href="#" disabled>
                    {' '}
                    {c[31]}{' '}
                  </CNavLink>
                </CNavItem>
              </CNavbarNav>
              <CForm className="d-flex" onSubmit={(e) => e.preventDefault()}>
                <CFormInput type="search" className="me-2" placeholder={c[32]} />
                <CButton type="submit" color="success" variant="outline">
                  {c[32]}
                </CButton>
              </CForm>
            </CCollapse>
          </CContainer>
        </CNavbar>
      </TestDocCard>

      <h3 id="brand">Brand</h3>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CNavbar colorScheme="light" className="bg-light">
          <CContainer fluid>
            <CNavbarBrand href="#">{c[24]}</CNavbarBrand>
          </CContainer>
        </CNavbar>
        <br />
        <CNavbar colorScheme="light" className="bg-light">
          <CContainer fluid>
            <CNavbarBrand className="mb-0 h1">{c[24]}</CNavbarBrand>
          </CContainer>
        </CNavbar>
      </TestDocCard>

      {brandImgs.map((b) => (
        <TestDocCard key={b.exIdx} code={ex[b.exIdx][0]} jsxCode={ex[b.exIdx][0]} pugCode={ex[b.exIdx][1]}>
          <CNavbar colorScheme="light" className="bg-light">
            <CContainer fluid>
              <CNavbarBrand href="#">
                <img src={signetImg} alt="" width="22" height="24" className={b.cls} />
                {b.text}
              </CNavbarBrand>
            </CContainer>
          </CNavbar>
        </TestDocCard>
      ))}

      <h3 id="nav">Nav</h3>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <CNavbar expand="lg" colorScheme="light" className="bg-light">
          <CContainer fluid>
            <CNavbarBrand href="#">{c[24]}</CNavbarBrand>
            <CNavbarToggler
              aria-label={c[34]}
              aria-expanded={vis[1]}
              onClick={() => toggleVis(1)}
            />
            <CCollapse className="navbar-collapse" visible={vis[1]}>
              <CNavbarNav>
                {navLinks.map((item) => (
                  <CNavItem key={item.text}>
                    <CNavLink href="#" active={item.active} disabled={item.disabled}>
                      {item.hText}
                    </CNavLink>
                  </CNavItem>
                ))}
              </CNavbarNav>
            </CCollapse>
          </CContainer>
        </CNavbar>
      </TestDocCard>

      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        <CNavbar expand="lg" colorScheme="light" className="bg-light">
          <CContainer fluid>
            <CNavbarBrand href="#">{c[24]}</CNavbarBrand>
            <CNavbarToggler
              aria-label={c[34]}
              aria-expanded={vis[2]}
              onClick={() => toggleVis(2)}
            />
            <CCollapse className="navbar-collapse" visible={vis[2]}>
              <CNavbarNav as="nav">
                {navLinks.map((item) => (
                  <CNavLink
                    key={item.text}
                    href="#"
                    active={item.active}
                    disabled={item.disabled}
                  >
                    {item.hText}
                  </CNavLink>
                ))}
              </CNavbarNav>
            </CCollapse>
          </CContainer>
        </CNavbar>
      </TestDocCard>

      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        <CNavbar expand="lg" colorScheme="light" className="bg-light">
          <CContainer fluid>
            <CNavbarBrand href="#">{c[24]}</CNavbarBrand>
            <CNavbarToggler
              aria-label={c[34]}
              aria-expanded={vis[3]}
              onClick={() => toggleVis(3)}
            />
            <CCollapse className="navbar-collapse" visible={vis[3]}>
              <CNavbarNav>
                {navLinks.slice(0, 3).map((item) => (
                  <CNavItem key={item.text}>
                    <CNavLink href="#" active={item.active}>
                      {item.hText}
                    </CNavLink>
                  </CNavItem>
                ))}
                <CDropdown variant="nav-item" popper={false}>
                  <CDropdownToggle>{c[37]}</CDropdownToggle>
                  <CDropdownMenu>
                    {dropdownItems.map((t) => (
                      <CDropdownItem key={t} href="#">
                        {t}
                      </CDropdownItem>
                    ))}
                    <CDropdownDivider />
                    <CDropdownItem href="#">{c[30]}</CDropdownItem>
                  </CDropdownMenu>
                </CDropdown>
              </CNavbarNav>
            </CCollapse>
          </CContainer>
        </CNavbar>
      </TestDocCard>

      <h3 id="forms">Forms</h3>
      {[7, 8].map((f) => (
        <TestDocCard key={f} code={ex[f][0]} jsxCode={ex[f][0]} pugCode={ex[f][1]}>
          <CNavbar colorScheme="light" className="bg-light">
            <CContainer fluid>
              {f === 8 && <CNavbarBrand href="#">{c[24]}</CNavbarBrand>}
              <CForm className="d-flex" onSubmit={(e) => e.preventDefault()}>
                <CFormInput type="search" className="me-2" placeholder={c[32]} />
                <CButton type="submit" color="success" variant="outline">
                  {c[32]}
                </CButton>
              </CForm>
            </CContainer>
          </CNavbar>
        </TestDocCard>
      ))}

      <TestDocCard code={ex[9][0]} jsxCode={ex[9][0]} pugCode={ex[9][1]}>
        <CNavbar colorScheme="light" className="bg-light">
          <CForm className="container-fluid" onSubmit={(e) => e.preventDefault()}>
            <CInputGroup>
              <CInputGroupText id="basic-addon1">@</CInputGroupText>
              <CFormInput placeholder={c[38]} aria-label={c[38]} aria-describedby="basic-addon1" />
            </CInputGroup>
          </CForm>
        </CNavbar>
      </TestDocCard>

      <TestDocCard code={ex[10][0]} jsxCode={ex[10][0]} pugCode={ex[10][1]}>
        <CNavbar colorScheme="light" className="bg-light">
          <CForm className="container-fluid justify-content-start" onSubmit={(e) => e.preventDefault()}>
            <CButton type="button" color="success" variant="outline" className="me-2">
              {c[39]}
            </CButton>
            <CButton type="button" color="secondary" variant="outline" size="sm">
              {c[40]}
            </CButton>
          </CForm>
        </CNavbar>
      </TestDocCard>

      <h3 id="text">Text</h3>
      <TestDocCard code={ex[11][0]} jsxCode={ex[11][0]} pugCode={ex[11][1]}>
        <CNavbar colorScheme="light" className="bg-light">
          <CContainer fluid>
            <CNavbarText>{c[41]}</CNavbarText>
          </CContainer>
        </CNavbar>
      </TestDocCard>

      <h2 id="color-schemes">Color schemes</h2>
      <TestDocCard code={ex[12][0]} jsxCode={ex[12][0]} pugCode={ex[12][1]}>
        {colorSchemes.map((cs, idx) => (
          <React.Fragment key={cs.cls || idx}>
            {idx > 0 && <br />}
            <CNavbar expand="lg" colorScheme={cs.scheme} className={cs.cls} style={cs.style}>
              <CContainer fluid>
                <CNavbarBrand href="#">{c[24]}</CNavbarBrand>
                <CNavbarToggler
                  aria-label={c[34]}
                  aria-expanded={vis[4]}
                  onClick={() => toggleVis(4)}
                />
                <CCollapse className="navbar-collapse" visible={vis[4]}>
                  <CNavbarNav>
                    <CNavItem>
                      <CNavLink href="#" active>
                        {' '}
                        {c[25]}{' '}
                      </CNavLink>
                    </CNavItem>
                    <CNavItem>
                      <CNavLink href="#">{c[26]}</CNavLink>
                    </CNavItem>
                    <CDropdown variant="nav-item" popper={false}>
                      <CDropdownToggle color="secondary">{c[27]}</CDropdownToggle>
                      <CDropdownMenu>
                        {dropdownItems.map((t) => (
                          <CDropdownItem key={t} href="#">
                            {t}
                          </CDropdownItem>
                        ))}
                        <CDropdownDivider />
                        <CDropdownItem href="#">{c[30]}</CDropdownItem>
                      </CDropdownMenu>
                    </CDropdown>
                    <CNavItem>
                      <CNavLink href="#" disabled>
                        {' '}
                        {c[31]}{' '}
                      </CNavLink>
                    </CNavItem>
                  </CNavbarNav>
                  <CForm className="d-flex" onSubmit={(e) => e.preventDefault()}>
                    <CFormInput type="search" className="me-2" placeholder={c[32]} />
                    <CButton type="submit" color={cs.btn} variant="outline">
                      {c[32]}
                    </CButton>
                  </CForm>
                </CCollapse>
              </CContainer>
            </CNavbar>
          </React.Fragment>
        ))}
      </TestDocCard>

      <h2 id="containers">Containers</h2>
      <TestDocCard code={ex[13][0]} jsxCode={ex[13][0]} pugCode={ex[13][1]}>
        <CContainer>
          <CNavbar colorScheme="light" className="bg-light">
            <CContainer fluid>
              <CNavbarBrand href="#">{c[24]}</CNavbarBrand>
            </CContainer>
          </CNavbar>
        </CContainer>
      </TestDocCard>

      <TestDocCard code={ex[14][0]} jsxCode={ex[14][0]} pugCode={ex[14][1]}>
        <CNavbar colorScheme="light" className="bg-light">
          <CContainer breakpoint="md">
            <CNavbarBrand href="#">{c[24]}</CNavbarBrand>
          </CContainer>
        </CNavbar>
      </TestDocCard>

      <h2 id="placement">Placement</h2>
      {placements.map((p) => (
        <TestDocCard
          key={p.exIdx}
          code={ex[p.exIdx][0]}
          jsxCode={ex[p.exIdx][0]}
          pugCode={ex[p.exIdx][1]}
        >
          {p.wrap ? (
            <div
              className="position-relative overflow-hidden"
              style={{ height: '60px', transform: 'translate(0)' }}
            >
              <CNavbar colorScheme="light" className="bg-light" placement={p.placement}>
                <CContainer fluid>
                  <CNavbarBrand href="#">{p.text}</CNavbarBrand>
                </CContainer>
              </CNavbar>
            </div>
          ) : (
            <CNavbar colorScheme="light" className="bg-light" placement={p.placement}>
              <CContainer fluid>
                <CNavbarBrand href="#">{p.text}</CNavbarBrand>
              </CContainer>
            </CNavbar>
          )}
        </TestDocCard>
      ))}

      <h2 id="responsive-behaviors">Responsive behaviors</h2>
      <h3 id="toggler">Toggler</h3>
      {togglers.map((t) => (
        <TestDocCard
          key={t.exIdx}
          code={ex[t.exIdx][0]}
          jsxCode={ex[t.exIdx][0]}
          pugCode={ex[t.exIdx][1]}
        >
          <CNavbar expand="lg" colorScheme="light" className="bg-light">
            <CContainer fluid>
              {t.pos === 1 && <CNavbarBrand href="#">{c[24]}</CNavbarBrand>}
              <CNavbarToggler
                aria-label={c[34]}
                aria-expanded={vis[t.visIdx]}
                onClick={() => toggleVis(t.visIdx)}
              />
              {t.pos === 2 && <CNavbarBrand href="#">{c[24]}</CNavbarBrand>}
              <CCollapse className="navbar-collapse" visible={vis[t.visIdx]}>
                {t.pos === 0 && <CNavbarBrand href="#">{c[46]}</CNavbarBrand>}
                <CNavbarNav className="me-auto mb-2 mb-lg-0">
                  {basicNavLinks.map((item) => (
                    <CNavItem key={item.text}>
                      <CNavLink href="#" active={item.active} disabled={item.disabled}>
                        {item.hText}
                      </CNavLink>
                    </CNavItem>
                  ))}
                </CNavbarNav>
                <CForm className="d-flex" onSubmit={(e) => e.preventDefault()}>
                  <CFormInput type="search" className="me-2" placeholder={c[32]} />
                  <CButton type="submit" color="success" variant="outline">
                    {c[32]}
                  </CButton>
                </CForm>
              </CCollapse>
            </CContainer>
          </CNavbar>
        </TestDocCard>
      ))}

      <h3 id="external-content">External content</h3>
      <TestDocCard code={ex[22][0]} jsxCode={ex[22][0]} pugCode={ex[22][1]}>
        <CCollapse id="navbarToggleExternalContent" visible={vis[8]} data-theme="dark">
          <div className="bg-dark p-4">
            <h5 className="text-body-emphasis h4">{c[47]}</h5>
            <span className="text-body-secondary">{c[48]}</span>
          </div>
        </CCollapse>
        <CNavbar colorScheme="dark" className="bg-dark">
          <CContainer fluid>
            <CNavbarToggler
              aria-controls="navbarToggleExternalContent"
              aria-label={c[34]}
              onClick={() => toggleVis(8)}
            />
          </CContainer>
        </CNavbar>
      </TestDocCard>

      <h3 id="offcanvas">Offcanvas</h3>
      {offcanvases.map((o) => (
        <TestDocCard
          key={o.exIdx}
          code={ex[o.exIdx][0]}
          jsxCode={ex[o.exIdx][0]}
          pugCode={ex[o.exIdx][1]}
        >
          <CNavbar colorScheme="light" className="bg-light" expand={o.expand}>
            <CContainer fluid>
              <CNavbarBrand>{c[49]}</CNavbarBrand>
              <CNavbarToggler
                aria-controls={o.id}
                aria-label={c[34]}
                onClick={() => toggleVis(o.visIdx)}
              />
              <COffcanvas
                id={o.id}
                placement="end"
                visible={vis[o.visIdx]}
                onHide={() => setVisVal(o.visIdx, false)}
              >
                <COffcanvasHeader>
                  <COffcanvasTitle>{c[50]}</COffcanvasTitle>
                  <CCloseButton className="text-reset" onClick={() => setVisVal(o.visIdx, false)} />
                </COffcanvasHeader>
                <COffcanvasBody>
                  <CNavbarNav>
                    <CNavItem>
                      <CNavLink href="#" active>
                        {' '}
                        {c[25]}{' '}
                      </CNavLink>
                    </CNavItem>
                    <CNavItem>
                      <CNavLink href="#">{c[26]}</CNavLink>
                    </CNavItem>
                    <CDropdown variant="nav-item" popper={false}>
                      <CDropdownToggle color="secondary">{c[27]}</CDropdownToggle>
                      <CDropdownMenu>
                        {dropdownItems.map((t) => (
                          <CDropdownItem key={t} href="#">
                            {t}
                          </CDropdownItem>
                        ))}
                        <CDropdownDivider />
                        <CDropdownItem href="#">{c[30]}</CDropdownItem>
                      </CDropdownMenu>
                    </CDropdown>
                    <CNavItem>
                      <CNavLink href="#" disabled>
                        {' '}
                        {c[31]}{' '}
                      </CNavLink>
                    </CNavItem>
                  </CNavbarNav>
                  <CForm className="d-flex" onSubmit={(e) => e.preventDefault()}>
                    <CFormInput type="search" className="me-2" placeholder={c[32]} />
                    <CButton type="submit" color="success" variant="outline">
                      {' '}
                      {c[32]}{' '}
                    </CButton>
                  </CForm>
                </COffcanvasBody>
              </COffcanvas>
            </CContainer>
          </CNavbar>
        </TestDocCard>
      ))}

      <ApiTable items={apiItems} />
    </>
  )
}

export default NavbarPage
