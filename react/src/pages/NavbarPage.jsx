/**
 * 導覽列組件文檔與實體驗證頁面 (NavbarPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import signetImg from '@/assets/coreui-signet.svg'
import { Navbar } from '@/coreui/components/Navbar.jsx'
import { Container } from '@/coreui/components/Container.jsx'
import { NavbarBrand } from '@/coreui/components/NavbarBrand.jsx'
import { NavbarToggler } from '@/coreui/components/NavbarToggler.jsx'
import { Collapse } from '@/coreui/components/Collapse.jsx'
import { NavbarNav } from '@/coreui/components/NavbarNav.jsx'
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
import { InputGroup } from '@/coreui/components/InputGroup.jsx'
import { InputGroupText } from '@/coreui/components/InputGroupText.jsx'
import { NavbarText } from '@/coreui/components/NavbarText.jsx'
import { Offcanvas } from '@/coreui/components/Offcanvas.jsx'
import { OffcanvasHeader } from '@/coreui/components/OffcanvasHeader.jsx'
import { OffcanvasTitle } from '@/coreui/components/OffcanvasTitle.jsx'
import { CloseButton } from '@/coreui/components/CloseButton.jsx'
import { OffcanvasBody } from '@/coreui/components/OffcanvasBody.jsx'

const c = [
  'Navbar',
  'Container',
  'NavbarBrand',
  'NavbarToggler',
  'Collapse',
  'NavbarNav',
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
  'InputGroup',
  'InputGroupText',
  'NavbarText',
  'Offcanvas',
  'OffcanvasHeader',
  'OffcanvasTitle',
  'CloseButton',
  'OffcanvasBody',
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
  '/assets/brand/signet.svg',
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
    `      <NavbarToggler\n        aria-label="Toggle navigation"\n        aria-expanded={visible}\n        onClick={() => setVisible(!visible)}\n      />`,
    `      NavbarToggler(\n        aria-label="Toggle navigation"\n        aria-expanded={visible}\n        onClick=() => setVisible(!visible)\n      )`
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
        desc: '導覽列配色主題，以 data-theme 屬性套用到根元素。'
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
      <TestDocCard htm={ex[0][0]} pug={ex[0][1]}>
        <Navbar expand="lg" colorScheme="light" className="bg-light">
          <Container fluid>
            <NavbarBrand href="#">{c[24]}</NavbarBrand>
            <NavbarToggler onClick={() => toggleVis(0)} />
            <Collapse className="navbar-collapse" visible={vis[0]}>
              <NavbarNav>
                <NavItem>
                  <NavLink href="#" active>
                    {' '}
                    {c[25]}{' '}
                  </NavLink>
                </NavItem>
                <NavItem>
                  <NavLink href="#">{c[26]}</NavLink>
                </NavItem>
                <Dropdown variant="nav-item" popper={false}>
                  <DropdownToggle color="secondary">{c[27]}</DropdownToggle>
                  <DropdownMenu>
                    {dropdownItems.map((t) => (
                      <DropdownItem key={t} href="#">
                        {t}
                      </DropdownItem>
                    ))}
                    <DropdownDivider />
                    <DropdownItem href="#">{c[30]}</DropdownItem>
                  </DropdownMenu>
                </Dropdown>
                <NavItem>
                  <NavLink href="#" disabled>
                    {' '}
                    {c[31]}{' '}
                  </NavLink>
                </NavItem>
              </NavbarNav>
              <Form className="d-flex" onSubmit={(e) => e.preventDefault()}>
                <FormInput type="search" className="me-2" placeholder={c[32]} />
                <Button type="submit" color="success" variant="outline">
                  {c[32]}
                </Button>
              </Form>
            </Collapse>
          </Container>
        </Navbar>
      </TestDocCard>

      <h3 id="brand">Brand</h3>
      <TestDocCard htm={ex[1][0]} pug={ex[1][1]}>
        <Navbar colorScheme="light" className="bg-light">
          <Container fluid>
            <NavbarBrand href="#">{c[24]}</NavbarBrand>
          </Container>
        </Navbar>
        <br />
        <Navbar colorScheme="light" className="bg-light">
          <Container fluid>
            <NavbarBrand className="mb-0 h1">{c[24]}</NavbarBrand>
          </Container>
        </Navbar>
      </TestDocCard>

      {brandImgs.map((b) => (
        <TestDocCard key={b.exIdx} htm={ex[b.exIdx][0]} pug={ex[b.exIdx][1]}>
          <Navbar colorScheme="light" className="bg-light">
            <Container fluid>
              <NavbarBrand href="#">
                <img src={signetImg} alt="" width="22" height="24" className={b.cls} />
                {b.text}
              </NavbarBrand>
            </Container>
          </Navbar>
        </TestDocCard>
      ))}

      <h3 id="nav">Nav</h3>
      <TestDocCard htm={ex[4][0]} pug={ex[4][1]}>
        <Navbar expand="lg" colorScheme="light" className="bg-light">
          <Container fluid>
            <NavbarBrand href="#">{c[24]}</NavbarBrand>
            <NavbarToggler
              aria-label={c[34]}
              aria-expanded={vis[1]}
              onClick={() => toggleVis(1)}
            />
            <Collapse className="navbar-collapse" visible={vis[1]}>
              <NavbarNav>
                {navLinks.map((item) => (
                  <NavItem key={item.text}>
                    <NavLink href="#" active={item.active} disabled={item.disabled}>
                      {item.hText}
                    </NavLink>
                  </NavItem>
                ))}
              </NavbarNav>
            </Collapse>
          </Container>
        </Navbar>
      </TestDocCard>

      <TestDocCard htm={ex[5][0]} pug={ex[5][1]}>
        <Navbar expand="lg" colorScheme="light" className="bg-light">
          <Container fluid>
            <NavbarBrand href="#">{c[24]}</NavbarBrand>
            <NavbarToggler
              aria-label={c[34]}
              aria-expanded={vis[2]}
              onClick={() => toggleVis(2)}
            />
            <Collapse className="navbar-collapse" visible={vis[2]}>
              <NavbarNav as="nav">
                {navLinks.map((item) => (
                  <NavLink
                    key={item.text}
                    href="#"
                    active={item.active}
                    disabled={item.disabled}
                  >
                    {item.hText}
                  </NavLink>
                ))}
              </NavbarNav>
            </Collapse>
          </Container>
        </Navbar>
      </TestDocCard>

      <TestDocCard htm={ex[6][0]} pug={ex[6][1]}>
        <Navbar expand="lg" colorScheme="light" className="bg-light">
          <Container fluid>
            <NavbarBrand href="#">{c[24]}</NavbarBrand>
            <NavbarToggler
              aria-label={c[34]}
              aria-expanded={vis[3]}
              onClick={() => toggleVis(3)}
            />
            <Collapse className="navbar-collapse" visible={vis[3]}>
              <NavbarNav>
                {navLinks.slice(0, 3).map((item) => (
                  <NavItem key={item.text}>
                    <NavLink href="#" active={item.active}>
                      {item.hText}
                    </NavLink>
                  </NavItem>
                ))}
                <Dropdown variant="nav-item" popper={false}>
                  <DropdownToggle>{c[37]}</DropdownToggle>
                  <DropdownMenu>
                    {dropdownItems.map((t) => (
                      <DropdownItem key={t} href="#">
                        {t}
                      </DropdownItem>
                    ))}
                    <DropdownDivider />
                    <DropdownItem href="#">{c[30]}</DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              </NavbarNav>
            </Collapse>
          </Container>
        </Navbar>
      </TestDocCard>

      <h3 id="forms">Forms</h3>
      {[7, 8].map((f) => (
        <TestDocCard key={f} htm={ex[f][0]} pug={ex[f][1]}>
          <Navbar colorScheme="light" className="bg-light">
            <Container fluid>
              {f === 8 && <NavbarBrand href="#">{c[24]}</NavbarBrand>}
              <Form className="d-flex" onSubmit={(e) => e.preventDefault()}>
                <FormInput type="search" className="me-2" placeholder={c[32]} />
                <Button type="submit" color="success" variant="outline">
                  {c[32]}
                </Button>
              </Form>
            </Container>
          </Navbar>
        </TestDocCard>
      ))}

      <TestDocCard htm={ex[9][0]} pug={ex[9][1]}>
        <Navbar colorScheme="light" className="bg-light">
          <Form className="container-fluid" onSubmit={(e) => e.preventDefault()}>
            <InputGroup>
              <InputGroupText id="basic-addon1">@</InputGroupText>
              <FormInput placeholder={c[38]} aria-label={c[38]} aria-describedby="basic-addon1" />
            </InputGroup>
          </Form>
        </Navbar>
      </TestDocCard>

      <TestDocCard htm={ex[10][0]} pug={ex[10][1]}>
        <Navbar colorScheme="light" className="bg-light">
          <Form className="container-fluid justify-content-start" onSubmit={(e) => e.preventDefault()}>
            <Button type="button" color="success" variant="outline" className="me-2">
              {c[39]}
            </Button>
            <Button type="button" color="secondary" variant="outline" size="sm">
              {c[40]}
            </Button>
          </Form>
        </Navbar>
      </TestDocCard>

      <h3 id="text">Text</h3>
      <TestDocCard htm={ex[11][0]} pug={ex[11][1]}>
        <Navbar colorScheme="light" className="bg-light">
          <Container fluid>
            <NavbarText>{c[41]}</NavbarText>
          </Container>
        </Navbar>
      </TestDocCard>

      <h2 id="color-schemes">Color schemes</h2>
      <TestDocCard htm={ex[12][0]} pug={ex[12][1]}>
        {colorSchemes.map((cs, idx) => (
          <React.Fragment key={cs.cls || idx}>
            {idx > 0 && <br />}
            <Navbar expand="lg" colorScheme={cs.scheme} className={cs.cls} style={cs.style}>
              <Container fluid>
                <NavbarBrand href="#">{c[24]}</NavbarBrand>
                <NavbarToggler
                  aria-label={c[34]}
                  aria-expanded={vis[4]}
                  onClick={() => toggleVis(4)}
                />
                <Collapse className="navbar-collapse" visible={vis[4]}>
                  <NavbarNav>
                    <NavItem>
                      <NavLink href="#" active>
                        {' '}
                        {c[25]}{' '}
                      </NavLink>
                    </NavItem>
                    <NavItem>
                      <NavLink href="#">{c[26]}</NavLink>
                    </NavItem>
                    <Dropdown variant="nav-item" popper={false}>
                      <DropdownToggle color="secondary">{c[27]}</DropdownToggle>
                      <DropdownMenu>
                        {dropdownItems.map((t) => (
                          <DropdownItem key={t} href="#">
                            {t}
                          </DropdownItem>
                        ))}
                        <DropdownDivider />
                        <DropdownItem href="#">{c[30]}</DropdownItem>
                      </DropdownMenu>
                    </Dropdown>
                    <NavItem>
                      <NavLink href="#" disabled>
                        {' '}
                        {c[31]}{' '}
                      </NavLink>
                    </NavItem>
                  </NavbarNav>
                  <Form className="d-flex" onSubmit={(e) => e.preventDefault()}>
                    <FormInput type="search" className="me-2" placeholder={c[32]} />
                    <Button type="submit" color={cs.btn} variant="outline">
                      {c[32]}
                    </Button>
                  </Form>
                </Collapse>
              </Container>
            </Navbar>
          </React.Fragment>
        ))}
      </TestDocCard>

      <h2 id="containers">Containers</h2>
      <TestDocCard htm={ex[13][0]} pug={ex[13][1]}>
        <Container>
          <Navbar colorScheme="light" className="bg-light">
            <Container fluid>
              <NavbarBrand href="#">{c[24]}</NavbarBrand>
            </Container>
          </Navbar>
        </Container>
      </TestDocCard>

      <TestDocCard htm={ex[14][0]} pug={ex[14][1]}>
        <Navbar colorScheme="light" className="bg-light">
          <Container breakpoint="md">
            <NavbarBrand href="#">{c[24]}</NavbarBrand>
          </Container>
        </Navbar>
      </TestDocCard>

      <h2 id="placement">Placement</h2>
      {placements.map((p) => (
        <TestDocCard
          key={p.exIdx}
          htm={ex[p.exIdx][0]}
          pug={ex[p.exIdx][1]}
        >
          {p.wrap ? (
            <div
              className="position-relative overflow-hidden"
              style={{ height: '60px', transform: 'translate(0)' }}
            >
              <Navbar colorScheme="light" className="bg-light" placement={p.placement}>
                <Container fluid>
                  <NavbarBrand href="#">{p.text}</NavbarBrand>
                </Container>
              </Navbar>
            </div>
          ) : (
            <Navbar colorScheme="light" className="bg-light" placement={p.placement}>
              <Container fluid>
                <NavbarBrand href="#">{p.text}</NavbarBrand>
              </Container>
            </Navbar>
          )}
        </TestDocCard>
      ))}

      <h2 id="responsive-behaviors">Responsive behaviors</h2>
      <h3 id="toggler">Toggler</h3>
      {togglers.map((t) => (
        <TestDocCard
          key={t.exIdx}
          htm={ex[t.exIdx][0]}
          pug={ex[t.exIdx][1]}
        >
          <Navbar expand="lg" colorScheme="light" className="bg-light">
            <Container fluid>
              {t.pos === 1 && <NavbarBrand href="#">{c[24]}</NavbarBrand>}
              <NavbarToggler
                aria-label={c[34]}
                aria-expanded={vis[t.visIdx]}
                onClick={() => toggleVis(t.visIdx)}
              />
              {t.pos === 2 && <NavbarBrand href="#">{c[24]}</NavbarBrand>}
              <Collapse className="navbar-collapse" visible={vis[t.visIdx]}>
                {t.pos === 0 && <NavbarBrand href="#">{c[46]}</NavbarBrand>}
                <NavbarNav className="me-auto mb-2 mb-lg-0">
                  {basicNavLinks.map((item) => (
                    <NavItem key={item.text}>
                      <NavLink href="#" active={item.active} disabled={item.disabled}>
                        {item.hText}
                      </NavLink>
                    </NavItem>
                  ))}
                </NavbarNav>
                <Form className="d-flex" onSubmit={(e) => e.preventDefault()}>
                  <FormInput type="search" className="me-2" placeholder={c[32]} />
                  <Button type="submit" color="success" variant="outline">
                    {c[32]}
                  </Button>
                </Form>
              </Collapse>
            </Container>
          </Navbar>
        </TestDocCard>
      ))}

      <h3 id="external-content">External content</h3>
      <TestDocCard htm={ex[22][0]} pug={ex[22][1]}>
        <Collapse id="navbarToggleExternalContent" visible={vis[8]} data-theme="dark">
          <div className="bg-dark p-4">
            <h5 className="text-body-emphasis h4">{c[47]}</h5>
            <span className="text-body-secondary">{c[48]}</span>
          </div>
        </Collapse>
        <Navbar colorScheme="dark" className="bg-dark">
          <Container fluid>
            <NavbarToggler
              aria-controls="navbarToggleExternalContent"
              aria-label={c[34]}
              onClick={() => toggleVis(8)}
            />
          </Container>
        </Navbar>
      </TestDocCard>

      <h3 id="offcanvas">Offcanvas</h3>
      {offcanvases.map((o) => (
        <TestDocCard
          key={o.exIdx}
          htm={ex[o.exIdx][0]}
          pug={ex[o.exIdx][1]}
        >
          <Navbar colorScheme="light" className="bg-light" expand={o.expand}>
            <Container fluid>
              <NavbarBrand>{c[49]}</NavbarBrand>
              <NavbarToggler
                aria-controls={o.id}
                aria-label={c[34]}
                onClick={() => toggleVis(o.visIdx)}
              />
              <Offcanvas
                id={o.id}
                placement="end"
                visible={vis[o.visIdx]}
                onHide={() => setVisVal(o.visIdx, false)}
              >
                <OffcanvasHeader>
                  <OffcanvasTitle>{c[50]}</OffcanvasTitle>
                  <CloseButton className="text-reset" onClick={() => setVisVal(o.visIdx, false)} />
                </OffcanvasHeader>
                <OffcanvasBody>
                  <NavbarNav>
                    <NavItem>
                      <NavLink href="#" active>
                        {' '}
                        {c[25]}{' '}
                      </NavLink>
                    </NavItem>
                    <NavItem>
                      <NavLink href="#">{c[26]}</NavLink>
                    </NavItem>
                    <Dropdown variant="nav-item" popper={false}>
                      <DropdownToggle color="secondary">{c[27]}</DropdownToggle>
                      <DropdownMenu>
                        {dropdownItems.map((t) => (
                          <DropdownItem key={t} href="#">
                            {t}
                          </DropdownItem>
                        ))}
                        <DropdownDivider />
                        <DropdownItem href="#">{c[30]}</DropdownItem>
                      </DropdownMenu>
                    </Dropdown>
                    <NavItem>
                      <NavLink href="#" disabled>
                        {' '}
                        {c[31]}{' '}
                      </NavLink>
                    </NavItem>
                  </NavbarNav>
                  <Form className="d-flex" onSubmit={(e) => e.preventDefault()}>
                    <FormInput type="search" className="me-2" placeholder={c[32]} />
                    <Button type="submit" color="success" variant="outline">
                      {' '}
                      {c[32]}{' '}
                    </Button>
                  </Form>
                </OffcanvasBody>
              </Offcanvas>
            </Container>
          </Navbar>
        </TestDocCard>
      ))}

      <ApiTable items={apiItems} />
    </>
  )
}

export default NavbarPage
