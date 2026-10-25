/**
 * 彈出視窗組件文檔與實體驗證頁面 (ModalPage)
 * 遵循規範：變數去重 c 表、雙語法切換 TestDocCard (JSX / PUG)、TOC 錨點與 ApiTable
 */
import React, { useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CModal } from '@/coreui/components/CModal.jsx'
import { CModalHeader } from '@/coreui/components/CModalHeader.jsx'
import { CModalTitle } from '@/coreui/components/CModalTitle.jsx'
import { CModalBody } from '@/coreui/components/CModalBody.jsx'
import { CModalFooter } from '@/coreui/components/CModalFooter.jsx'
import { CButton } from '@/coreui/components/CButton.jsx'
import { CLink } from '@/coreui/components/CLink.jsx'
import { CPopover } from '@/coreui/components/CPopover.jsx'
import { CTooltip } from '@/coreui/components/CTooltip.jsx'

const c = [
  'CModal',
  'CModalHeader',
  'CModalTitle',
  'CModalBody',
  'CModalFooter',
  'CButton',
  'CLink',
  'CPopover',
  'CTooltip',
  'Modal title',
  'Modal body text goes here.',
  'Close',
  'Save changes',
  'Launch demo modal',
  "Woohoo, you're reading this text in a modal!",
  'Launch static backdrop modal',
  [
    'Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.',
    'Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.',
    'Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.',
  ],
  'Vertically centered modal',
  'Vertically centered scrollable modal',
  [
    'Popover in a modal',
    'This',
    'Popover title',
    'Popover body content is set in this property.',
    'button',
    'Tooltips in a modal',
    'Tooltip',
    'This link',
    'that link',
    'have tooltips on hover.',
  ],
  'Open first modal',
  ' ... ',
  (bp) => (bp === true ? 'Full screen' : `Full screen below ${bp}`),
  (list, reactImports = 'React, { useState }') =>
    `import ${reactImports} from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
]

const stdList = [c[5], c[0], c[1], c[2], c[3], c[4]]
const sc = [
  c[23]([c[0], c[1], c[2], c[3], c[4], c[5]], 'React'),
  c[23](stdList),
  c[23](stdList),
  c[23](stdList),
  c[23](stdList),
  c[23](stdList),
  c[23](stdList),
  c[23]([...stdList, c[6], c[7], c[8]]),
  c[23](stdList),
  c[23]([c[5], c[0], c[1], c[2], c[3]]),
  c[23]([c[5], c[0], c[1], c[2], c[3]]),
]

const longText = c[16][0]

const ex = [
  // 0: modal-components
  [
    `${sc[0]}\n\nexport const Example = () => (\n  <${c[0]} className="show d-block position-static" backdrop={false} keyboard={false} visible>\n    <${c[1]}>\n      <${c[2]}>${c[9]}</${c[2]}>\n    </${c[1]}>\n    <${c[3]}>${c[10]}</${c[3]}>\n    <${c[4]}>\n      <${c[5]} color="secondary">${c[11]}</${c[5]}>\n      <${c[5]} color="primary">${c[12]}</${c[5]}>\n    </${c[4]}>\n  </${c[0]}>\n)`,
    `${sc[0]}\n\nexport const Example = () => pug\`\n  ${c[0]}.show.d-block.position-static(backdrop=false, keyboard=false, visible)\n    ${c[1]}\n      ${c[2]} ${c[9]}\n    ${c[3]} ${c[10]}\n    ${c[4]}\n      ${c[5]}(color="secondary") ${c[11]}\n      ${c[5]}(color="primary") ${c[12]}\n\``,
  ],
  // 1: live-demo
  [
    `${sc[1]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return (\n    <>\n      <${c[5]} color="primary" onClick={() => setVisible(!visible)}>\n        ${c[13]}\n      </${c[5]}>\n      <${c[0]} visible={visible} onClose={() => setVisible(false)} aria-labelledby="LiveDemoExampleLabel">\n        <${c[1]}>\n          <${c[2]} id="LiveDemoExampleLabel">${c[9]}</${c[2]}>\n        </${c[1]}>\n        <${c[3]}>${c[14]}</${c[3]}>\n        <${c[4]}>\n          <${c[5]} color="secondary" onClick={() => setVisible(false)}>\n            ${c[11]}\n          </${c[5]}>\n          <${c[5]} color="primary">${c[12]}</${c[5]}>\n        </${c[4]}>\n      </${c[0]}>\n    </>\n  )\n}`,
    `${sc[1]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return pug\`\n    ${c[5]}(color="primary", onClick=() => setVisible(!visible)) ${c[13]}\n    ${c[0]}(visible=visible, onClose=() => setVisible(false), aria-labelledby="LiveDemoExampleLabel")\n      ${c[1]}\n        ${c[2]}#LiveDemoExampleLabel ${c[9]}\n      ${c[3]} ${c[14]}\n      ${c[4]}\n        ${c[5]}(color="secondary", onClick=() => setVisible(false)) ${c[11]}\n        ${c[5]}(color="primary") ${c[12]}\n  \`\n}`,
  ],
  // 2: static-backdrop
  [
    `${sc[2]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return (\n    <>\n      <${c[5]} color="primary" onClick={() => setVisible(!visible)}>\n        ${c[15]}\n      </${c[5]}>\n      <${c[0]} backdrop="static" visible={visible} onClose={() => setVisible(false)} aria-labelledby="StaticBackdropExampleLabel">\n        <${c[1]}>\n          <${c[2]} id="StaticBackdropExampleLabel">${c[9]}</${c[2]}>\n        </${c[1]}>\n        <${c[3]}>${c[14]}</${c[3]}>\n        <${c[4]}>\n          <${c[5]} color="secondary" onClick={() => setVisible(false)}>\n            ${c[11]}\n          </${c[5]}>\n          <${c[5]} color="primary">${c[12]}</${c[5]}>\n        </${c[4]}>\n      </${c[0]}>\n    </>\n  )\n}`,
    `${sc[2]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return pug\`\n    ${c[5]}(color="primary", onClick=() => setVisible(!visible)) ${c[15]}\n    ${c[0]}(backdrop="static", visible=visible, onClose=() => setVisible(false), aria-labelledby="StaticBackdropExampleLabel")\n      ${c[1]}\n        ${c[2]}#StaticBackdropExampleLabel ${c[9]}\n      ${c[3]} ${c[14]}\n      ${c[4]}\n        ${c[5]}(color="secondary", onClick=() => setVisible(false)) ${c[11]}\n        ${c[5]}(color="primary") ${c[12]}\n  \`\n}`,
  ],
  // 3: scrolling-long-content
  [
    `${sc[3]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return (\n    <>\n      <${c[5]} color="primary" onClick={() => setVisible(!visible)}>\n        ${c[15]}\n      </${c[5]}>\n      <${c[0]} visible={visible} onClose={() => setVisible(false)} aria-labelledby="ScrollingLongContentExampleLabel">\n        <${c[1]}>\n          <${c[2]} id="ScrollingLongContentExampleLabel">${c[9]}</${c[2]}>\n        </${c[1]}>\n        <${c[3]}>\n          <p>${longText}</p>\n        </${c[3]}>\n      </${c[0]}>\n    </>\n  )\n}`,
    `${sc[3]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return pug\`\n    ${c[5]}(color="primary", onClick=() => setVisible(!visible)) ${c[15]}\n    ${c[0]}(visible=visible, onClose=() => setVisible(false), aria-labelledby="ScrollingLongContentExampleLabel")\n      ${c[1]}\n        ${c[2]}#ScrollingLongContentExampleLabel ${c[9]}\n      ${c[3]}\n        p ${longText}\n  \`\n}`,
  ],
  // 4: scrolling-long-content-scrollable
  [
    `${sc[4]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return (\n    <>\n      <${c[5]} color="primary" onClick={() => setVisible(!visible)}>\n        ${c[15]}\n      </${c[5]}>\n      <${c[0]} scrollable visible={visible} onClose={() => setVisible(false)} aria-labelledby="ScrollingLongContentExampleLabel2">\n        <${c[1]}>\n          <${c[2]} id="ScrollingLongContentExampleLabel2">${c[9]}</${c[2]}>\n        </${c[1]}>\n        <${c[3]}>\n          <p>${longText}</p>\n        </${c[3]}>\n      </${c[0]}>\n    </>\n  )\n}`,
    `${sc[4]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return pug\`\n    ${c[5]}(color="primary", onClick=() => setVisible(!visible)) ${c[15]}\n    ${c[0]}(scrollable, visible=visible, onClose=() => setVisible(false), aria-labelledby="ScrollingLongContentExampleLabel2")\n      ${c[1]}\n        ${c[2]}#ScrollingLongContentExampleLabel2 ${c[9]}\n      ${c[3]}\n        p ${longText}\n  \`\n}`,
  ],
  // 5: vertically-centered
  [
    `${sc[5]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return (\n    <>\n      <${c[5]} color="primary" onClick={() => setVisible(!visible)}>\n        ${c[17]}\n      </${c[5]}>\n      <${c[0]} alignment="center" visible={visible} onClose={() => setVisible(false)} aria-labelledby="VerticallyCenteredExample">\n        <${c[1]}>\n          <${c[2]} id="VerticallyCenteredExample">${c[9]}</${c[2]}>\n        </${c[1]}>\n        <${c[3]}>${c[16][0]}</${c[3]}>\n        <${c[4]}>\n          <${c[5]} color="secondary" onClick={() => setVisible(false)}>\n            ${c[11]}\n          </${c[5]}>\n          <${c[5]} color="primary">${c[12]}</${c[5]}>\n        </${c[4]}>\n      </${c[0]}>\n    </>\n  )\n}`,
    `${sc[5]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return pug\`\n    ${c[5]}(color="primary", onClick=() => setVisible(!visible)) ${c[17]}\n    ${c[0]}(alignment="center", visible=visible, onClose=() => setVisible(false), aria-labelledby="VerticallyCenteredExample")\n      ${c[1]}\n        ${c[2]}#VerticallyCenteredExample ${c[9]}\n      ${c[3]} ${c[16][0]}\n      ${c[4]}\n        ${c[5]}(color="secondary", onClick=() => setVisible(false)) ${c[11]}\n        ${c[5]}(color="primary") ${c[12]}\n  \`\n}`,
  ],
  // 6: vertically-centered-scrollable
  [
    `${sc[6]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return (\n    <>\n      <${c[5]} color="primary" onClick={() => setVisible(!visible)}>\n        ${c[18]}\n      </${c[5]}>\n      <${c[0]} alignment="center" scrollable visible={visible} onClose={() => setVisible(false)} aria-labelledby="VerticallyCenteredExample2">\n        <${c[1]}>\n          <${c[2]} id="VerticallyCenteredExample2">${c[9]}</${c[2]}>\n        </${c[1]}>\n        <${c[3]}>${c[16][0]}</${c[3]}>\n        <${c[4]}>\n          <${c[5]} color="secondary" onClick={() => setVisible(false)}>\n            ${c[11]}\n          </${c[5]}>\n          <${c[5]} color="primary">${c[12]}</${c[5]}>\n        </${c[4]}>\n      </${c[0]}>\n    </>\n  )\n}`,
    `${sc[6]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return pug\`\n    ${c[5]}(color="primary", onClick=() => setVisible(!visible)) ${c[18]}\n    ${c[0]}(alignment="center", scrollable, visible=visible, onClose=() => setVisible(false), aria-labelledby="VerticallyCenteredExample2")\n      ${c[1]}\n        ${c[2]}#VerticallyCenteredExample2 ${c[9]}\n      ${c[3]} ${c[16][0]}\n      ${c[4]}\n        ${c[5]}(color="secondary", onClick=() => setVisible(false)) ${c[11]}\n        ${c[5]}(color="primary") ${c[12]}\n  \`\n}`,
  ],
  // 7: tooltips-and-popovers
  [
    `${sc[7]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return (\n    <>\n      <${c[5]} color="primary" onClick={() => setVisible(!visible)}>\n        ${c[13]}\n      </${c[5]}>\n      <${c[0]} visible={visible} onClose={() => setVisible(false)} aria-labelledby="TooltipsAndPopoverExample">\n        <${c[1]}>\n          <${c[2]} id="TooltipsAndPopoverExample">${c[9]}</${c[2]}>\n        </${c[1]}>\n        <${c[3]}>\n          <h5>${c[19][0]}</h5>\n          <p>\n            ${c[19][1]}{' '}\n            <${c[7]} title="${c[19][2]}" content="${c[19][3]}">\n              <${c[5]} color="secondary">${c[19][4]}</${c[5]}>\n            </${c[7]}>{' '}\n            triggers a popover on click.\n          </p>\n          <hr />\n          <h5>${c[19][5]}</h5>\n          <p>\n            <${c[8]} content="${c[19][6]}">\n              <${c[6]} href="#">${c[19][7]}</${c[6]}>\n            </${c[8]}>{' '}\n            and{' '}\n            <${c[8]} content="${c[19][6]}">\n              <${c[6]} href="#">${c[19][8]}</${c[6]}>\n            </${c[8]}>{' '}\n            ${c[19][9]}\n          </p>\n        </${c[3]}>\n        <${c[4]}>\n          <${c[5]} color="secondary" onClick={() => setVisible(false)}>\n            ${c[11]}\n          </${c[5]}>\n          <${c[5]} color="primary">${c[12]}</${c[5]}>\n        </${c[4]}>\n      </${c[0]}>\n    </>\n  )\n}`,
    `${sc[7]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return pug\`\n    ${c[5]}(color="primary", onClick=() => setVisible(!visible)) ${c[13]}\n    ${c[0]}(visible=visible, onClose=() => setVisible(false), aria-labelledby="TooltipsAndPopoverExample")\n      ${c[1]}\n        ${c[2]}#TooltipsAndPopoverExample ${c[9]}\n      ${c[3]}\n        h5 ${c[19][0]}\n        p\n          | ${c[19][1]} \n          ${c[7]}(title="${c[19][2]}", content="${c[19][3]}")\n            ${c[5]}(color="secondary") ${c[19][4]}\n          |  triggers a popover on click.\n        hr\n        h5 ${c[19][5]}\n        p\n          ${c[8]}(content="${c[19][6]}")\n            ${c[6]}(href="#") ${c[19][7]}\n          |  and \n          ${c[8]}(content="${c[19][6]}")\n            ${c[6]}(href="#") ${c[19][8]}\n          |  ${c[19][9]}\n      ${c[4]}\n        ${c[5]}(color="secondary", onClick=() => setVisible(false)) ${c[11]}\n        ${c[5]}(color="primary") ${c[12]}\n  \`\n}`,
  ],
  // 8: toggle-between-modals
  [
    `${sc[8]}\n\nexport const Example = () => {\n  const [visible1, setVisible1] = useState(false)\n  const [visible2, setVisible2] = useState(false)\n\n  return (\n    <>\n      <${c[5]} color="primary" onClick={() => setVisible1(!visible1)}>\n        ${c[20]}\n      </${c[5]}>\n      <${c[0]} visible={visible1} onClose={() => setVisible1(false)} aria-labelledby="ToggleBetweenModalsExample1">\n        <${c[1]}>\n          <${c[2]} id="ToggleBetweenModalsExample1">Modal 1 title</${c[2]}>\n        </${c[1]}>\n        <${c[3]}>\n          <p>Show a second modal and hide this one with the button below.</p>\n        </${c[3]}>\n        <${c[4]}>\n          <${c[5]} color="primary" onClick={() => { setVisible1(false); setVisible2(true); }}>\n            Open second modal\n          </${c[5]}>\n        </${c[4]}>\n      </${c[0]}>\n      <${c[0]} visible={visible2} onClose={() => setVisible2(false)} aria-labelledby="ToggleBetweenModalsExample2">\n        <${c[1]}>\n          <${c[2]} id="ToggleBetweenModalsExample2">Modal 2 title</${c[2]}>\n        </${c[1]}>\n        <${c[3]}>\n          <p>Hide this modal and show the first with the button below.</p>\n        </${c[3]}>\n        <${c[4]}>\n          <${c[5]} color="primary" onClick={() => { setVisible1(true); setVisible2(false); }}>\n            Back to first\n          </${c[5]}>\n        </${c[4]}>\n      </${c[0]}>\n    </>\n  )\n}`,
    `${sc[8]}\n\nexport const Example = () => {\n  const [visible1, setVisible1] = useState(false)\n  const [visible2, setVisible2] = useState(false)\n\n  return pug\`\n    ${c[5]}(color="primary", onClick=() => setVisible1(!visible1)) ${c[20]}\n    ${c[0]}(visible=visible1, onClose=() => setVisible1(false), aria-labelledby="ToggleBetweenModalsExample1")\n      ${c[1]}\n        ${c[2]}#ToggleBetweenModalsExample1 Modal 1 title\n      ${c[3]}\n        p Show a second modal and hide this one with the button below.\n      ${c[4]}\n        ${c[5]}(color="primary", onClick=() => { setVisible1(false); setVisible2(true); }) Open second modal\n    ${c[0]}(visible=visible2, onClose=() => setVisible2(false), aria-labelledby="ToggleBetweenModalsExample2")\n      ${c[1]}\n        ${c[2]}#ToggleBetweenModalsExample2 Modal 2 title\n      ${c[3]}\n        p Hide this modal and show the first with the button below.\n      ${c[4]}\n        ${c[5]}(color="primary", onClick=() => { setVisible1(true); setVisible2(false); }) Back to first\n  \`\n}`,
  ],
  // 9: optional-sizes
  [
    `${sc[9]}\n\nexport const Example = () => {\n  const [visibleXL, setVisibleXL] = useState(false)\n  const [visibleLg, setVisibleLg] = useState(false)\n  const [visibleSm, setVisibleSm] = useState(false)\n\n  return (\n    <>\n      <${c[5]} color="primary" className="me-2" onClick={() => setVisibleXL(!visibleXL)}>Extra large modal</${c[5]}>\n      <${c[5]} color="primary" className="me-2" onClick={() => setVisibleLg(!visibleLg)}>Large modal</${c[5]}>\n      <${c[5]} color="primary" onClick={() => setVisibleSm(!visibleSm)}>Small modal</${c[5]}>\n      <${c[0]} size="xl" visible={visibleXL} onClose={() => setVisibleXL(false)} aria-labelledby="OptionalSizesExample1">\n        <${c[1]}><${c[2]} id="OptionalSizesExample1">Extra large modal</${c[2]}></${c[1]}>\n        <${c[3]}>...</${c[3]}>\n      </${c[0]}>\n      <${c[0]} size="lg" visible={visibleLg} onClose={() => setVisibleLg(false)} aria-labelledby="OptionalSizesExample2">\n        <${c[1]}><${c[2]} id="OptionalSizesExample2">Large modal</${c[2]}></${c[1]}>\n        <${c[3]}>...</${c[3]}>\n      </${c[0]}>\n      <${c[0]} size="sm" visible={visibleSm} onClose={() => setVisibleSm(false)} aria-labelledby="OptionalSizesExample3">\n        <${c[1]}><${c[2]} id="OptionalSizesExample3">Small modal</${c[2]}></${c[1]}>\n        <${c[3]}>...</${c[3]}>\n      </${c[0]}>\n    </>\n  )\n}`,
    `${sc[9]}\n\nexport const Example = () => {\n  const [visibleXL, setVisibleXL] = useState(false)\n  const [visibleLg, setVisibleLg] = useState(false)\n  const [visibleSm, setVisibleSm] = useState(false)\n\n  return pug\`\n    ${c[5]}.me-2(color="primary", onClick=() => setVisibleXL(!visibleXL)) Extra large modal\n    ${c[5]}.me-2(color="primary", onClick=() => setVisibleLg(!visibleLg)) Large modal\n    ${c[5]}(color="primary", onClick=() => setVisibleSm(!visibleSm)) Small modal\n    ${c[0]}(size="xl", visible=visibleXL, onClose=() => setVisibleXL(false), aria-labelledby="OptionalSizesExample1")\n      ${c[1]}\n        ${c[2]}#OptionalSizesExample1 Extra large modal\n      ${c[3]} ...\n    ${c[0]}(size="lg", visible=visibleLg, onClose=() => setVisibleLg(false), aria-labelledby="OptionalSizesExample2")\n      ${c[1]}\n        ${c[2]}#OptionalSizesExample2 Large modal\n      ${c[3]} ...\n    ${c[0]}(size="sm", visible=visibleSm, onClose=() => setVisibleSm(false), aria-labelledby="OptionalSizesExample3")\n      ${c[1]}\n        ${c[2]}#OptionalSizesExample3 Small modal\n      ${c[3]} ...\n  \`\n}`,
  ],
  // 10: fullscreen-modal
  [
    `${sc[10]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return (\n    <>\n      <${c[5]} color="primary" onClick={() => setVisible(!visible)}>Full screen</${c[5]}>\n      <${c[0]} fullscreen visible={visible} onClose={() => setVisible(false)} aria-labelledby="FullscreenExample1">\n        <${c[1]}>\n          <${c[2]} id="FullscreenExample1">Full screen</${c[2]}>\n        </${c[1]}>\n        <${c[3]}>...</${c[3]}>\n      </${c[0]}>\n    </>\n  )\n}`,
    `${sc[10]}\n\nexport const Example = () => {\n  const [visible, setVisible] = useState(false)\n\n  return pug\`\n    ${c[5]}(color="primary", onClick=() => setVisible(!visible)) Full screen\n    ${c[0]}(fullscreen, visible=visible, onClose=() => setVisible(false), aria-labelledby="FullscreenExample1")\n      ${c[1]}\n        ${c[2]}#FullscreenExample1 Full screen\n      ${c[3]} ...\n  \`\n}`,
  ],
]

const sizeModals = [
  { size: 'xl', id: 'OptionalSizesExample1', label: 'Extra large modal' },
  { size: 'lg', id: 'OptionalSizesExample2', label: 'Large modal' },
  { size: 'sm', id: 'OptionalSizesExample3', label: 'Small modal' },
]

const fullModals = [
  { bp: true, id: 'FullscreenExample1', label: c[22](true) },
  { bp: 'sm', id: 'FullscreenExample2', label: c[22]('sm') },
  { bp: 'md', id: 'FullscreenExample3', label: c[22]('md') },
  { bp: 'lg', id: 'FullscreenExample4', label: c[22]('lg') },
  { bp: 'xl', id: 'FullscreenExample5', label: c[22]('xl') },
  { bp: 'xxl', id: 'FullscreenExample6', label: c[22]('xxl') },
]

const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'alignment',
        type: "'top' | 'center'",
        default: "'top'",
        desc: '對話框的垂直對齊位置，center 為置中對齊。',
      },
      {
        name: 'backdrop',
        type: "boolean | 'static'",
        default: 'true',
        desc: "是否顯示背景遮罩；設為 'static' 時點擊遮罩或按 Esc 不會關閉對話框，僅會觸發抖動動畫。",
      },
      {
        name: 'children',
        type: 'ReactNode',
        desc: '對話框內部內容，通常包含 CModalHeader、CModalBody、CModalFooter。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '套用於最外層 .modal 元素的自訂 CSS 類別名稱。',
      },
      {
        name: 'container',
        type: 'Element | (() => Element) | string',
        default: 'document.body',
        desc: 'Portal 傳送目標容器元素或選擇器。',
      },
      {
        name: 'duration',
        type: 'number',
        default: '150',
        desc: '進場與退場過渡動畫的持續時間（毫秒）。',
      },
      {
        name: 'focus',
        type: 'boolean',
        default: 'true',
        desc: '開啟後是否自動將焦點鎖定在 modal 內部，並啟用焦點陷阱。',
      },
      {
        name: 'fullscreen',
        type: "boolean | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'",
        desc: 'true 為恆全螢幕；字串則在該斷點以下全螢幕（modal-fullscreen-{breakpoint}-down）。',
      },
      {
        name: 'keyboard',
        type: 'boolean',
        default: 'true',
        desc: '按 Esc 鍵是否關閉對話框。',
      },
      {
        name: 'onClose',
        type: '() => void',
        desc: '關閉過渡動畫開始時觸發的回呼函式。',
      },
      {
        name: 'onClosePrevented',
        type: '() => void',
        desc: "backdrop 為 'static' 時，使用者嘗試點擊遮罩或按 Esc 關閉時觸發。",
      },
      {
        name: 'onShow',
        type: '() => void',
        desc: '開啟過渡動畫開始時觸發的回呼函式。',
      },
      {
        name: 'portal',
        type: 'boolean',
        default: 'true',
        desc: '是否透過 React Portal 將對話框渲染至指定 container。',
      },
      {
        name: 'scrollable',
        type: 'boolean',
        default: 'false',
        desc: '內容過長時，是否僅在 modal-body 內部捲動，保持頁首與頁尾固定。',
      },
      {
        name: 'size',
        type: "'sm' | 'lg' | 'xl'",
        desc: '對話框尺寸，分別對應小、大與特大寬度。',
      },
      {
        name: 'transition',
        type: 'boolean',
        default: 'true',
        desc: '是否啟用淡入淡出過渡動畫。',
      },
      {
        name: 'unmountOnClose',
        type: 'boolean',
        default: 'true',
        desc: '關閉後是否卸載對話框 DOM 結構。',
      },
      {
        name: 'visible',
        type: 'boolean',
        default: 'false',
        desc: '控制對話框是否顯示。變更時會觸發開啟或關閉動畫。',
      },
    ],
  },
  {
    name: c[1],
    props: [
      {
        name: 'ariaCloseLabel',
        type: 'string',
        default: "'Close'",
        desc: '內建關閉按鈕的 aria-label 標籤。',
      },
      {
        name: 'children',
        type: 'ReactNode',
        desc: '頁首內容，通常包含 CModalTitle。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '套用於 .modal-header 的自訂 CSS 類別名稱。',
      },
      {
        name: 'closeButton',
        type: 'boolean',
        default: 'true',
        desc: '是否在右上角自動顯示關閉按鈕。',
      },
    ],
  },
  {
    name: c[2],
    props: [
      {
        name: 'as',
        type: 'string',
        default: "'h5'",
        desc: '渲染標題所用的 HTML 標籤元素。',
      },
      {
        name: 'children',
        type: 'ReactNode',
        desc: '標題文字內容。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '套用於標題的自訂 CSS 類別名稱。',
      },
    ],
  },
  {
    name: c[3],
    props: [
      {
        name: 'children',
        type: 'ReactNode',
        desc: '對話框主體內容。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '套用於 .modal-body 的自訂 CSS 類別名稱。',
      },
    ],
  },
  {
    name: c[4],
    props: [
      {
        name: 'children',
        type: 'ReactNode',
        desc: '對話框操作動作按鈕區域。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '套用於 .modal-footer 的自訂 CSS 類別名稱。',
      },
    ],
  },
]

export function ModalPage() {
  const [visibleLive, setVisibleLive] = useState(false)
  const [visibleStatic, setVisibleStatic] = useState(false)
  const [visibleScroll1, setVisibleScroll1] = useState(false)
  const [visibleScroll2, setVisibleScroll2] = useState(false)
  const [visibleCenter1, setVisibleCenter1] = useState(false)
  const [visibleCenter2, setVisibleCenter2] = useState(false)
  const [visibleTooltips, setVisibleTooltips] = useState(false)
  const [visibleToggle1, setVisibleToggle1] = useState(false)
  const [visibleToggle2, setVisibleToggle2] = useState(false)
  const [visibleSizes, setVisibleSizes] = useState({ xl: false, lg: false, sm: false })
  const [visibleFulls, setVisibleFulls] = useState({
    true: false,
    sm: false,
    md: false,
    lg: false,
    xl: false,
    xxl: false,
  })

  return (
    <>
      <h2 id="examples">Examples</h2>

      <h3 id="modal-components">Modal components</h3>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CModal
          className="show d-block position-static"
          backdrop={false}
          keyboard={false}
          portal={false}
          focus={false}
          visible
        >
          <CModalHeader closeButton={false}>
            <CModalTitle>{c[9]}</CModalTitle>
          </CModalHeader>
          <CModalBody>{c[10]}</CModalBody>
          <CModalFooter>
            <CButton color="secondary">{c[11]}</CButton>
            <CButton color="primary">{c[12]}</CButton>
          </CModalFooter>
        </CModal>
      </TestDocCard>

      <h3 id="live-demo">Live demo</h3>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CButton color="primary" onClick={() => setVisibleLive(true)}>
          {c[13]}
        </CButton>
        <CModal
          visible={visibleLive}
          onClose={() => setVisibleLive(false)}
          aria-labelledby="LiveDemoExampleLabel"
        >
          <CModalHeader>
            <CModalTitle id="LiveDemoExampleLabel">{c[9]}</CModalTitle>
          </CModalHeader>
          <CModalBody>{c[14]}</CModalBody>
          <CModalFooter>
            <CButton color="secondary" onClick={() => setVisibleLive(false)}>
              {c[11]}
            </CButton>
            <CButton color="primary">{c[12]}</CButton>
          </CModalFooter>
        </CModal>
      </TestDocCard>

      <h3 id="static-backdrop">Static backdrop</h3>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CButton color="primary" onClick={() => setVisibleStatic(true)}>
          {c[15]}
        </CButton>
        <CModal
          backdrop="static"
          visible={visibleStatic}
          onClose={() => setVisibleStatic(false)}
          aria-labelledby="StaticBackdropExampleLabel"
        >
          <CModalHeader>
            <CModalTitle id="StaticBackdropExampleLabel">{c[9]}</CModalTitle>
          </CModalHeader>
          <CModalBody>{c[14]}</CModalBody>
          <CModalFooter>
            <CButton color="secondary" onClick={() => setVisibleStatic(false)}>
              {c[11]}
            </CButton>
            <CButton color="primary">{c[12]}</CButton>
          </CModalFooter>
        </CModal>
      </TestDocCard>

      <h3 id="scrolling-long-content">Scrolling long content</h3>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CButton color="primary" onClick={() => setVisibleScroll1(true)}>
          {c[15]}
        </CButton>
        <CModal
          visible={visibleScroll1}
          onClose={() => setVisibleScroll1(false)}
          aria-labelledby="ScrollingLongContentExampleLabel"
        >
          <CModalHeader>
            <CModalTitle id="ScrollingLongContentExampleLabel">{c[9]}</CModalTitle>
          </CModalHeader>
          <CModalBody>
            {Array.from({ length: 18 }).map((_, i) => (
              <p key={i}>{c[16][i % 3]}</p>
            ))}
          </CModalBody>
          <CModalFooter>
            <CButton color="secondary" onClick={() => setVisibleScroll1(false)}>
              {c[11]}
            </CButton>
            <CButton color="primary">{c[12]}</CButton>
          </CModalFooter>
        </CModal>
      </TestDocCard>

      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <CButton color="primary" onClick={() => setVisibleScroll2(true)}>
          {c[15]}
        </CButton>
        <CModal
          scrollable
          visible={visibleScroll2}
          onClose={() => setVisibleScroll2(false)}
          aria-labelledby="ScrollingLongContentExampleLabel2"
        >
          <CModalHeader>
            <CModalTitle id="ScrollingLongContentExampleLabel2">{c[9]}</CModalTitle>
          </CModalHeader>
          <CModalBody>
            {Array.from({ length: 18 }).map((_, i) => (
              <p key={i}>{c[16][i % 3]}</p>
            ))}
          </CModalBody>
          <CModalFooter>
            <CButton color="secondary" onClick={() => setVisibleScroll2(false)}>
              {c[11]}
            </CButton>
            <CButton color="primary">{c[12]}</CButton>
          </CModalFooter>
        </CModal>
      </TestDocCard>

      <h3 id="vertically-centered">Vertically centered</h3>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        <CButton color="primary" onClick={() => setVisibleCenter1(true)}>
          {c[17]}
        </CButton>
        <CModal
          alignment="center"
          visible={visibleCenter1}
          onClose={() => setVisibleCenter1(false)}
          aria-labelledby="VerticallyCenteredExample"
        >
          <CModalHeader>
            <CModalTitle id="VerticallyCenteredExample">{c[9]}</CModalTitle>
          </CModalHeader>
          <CModalBody>{c[16][0]}</CModalBody>
          <CModalFooter>
            <CButton color="secondary" onClick={() => setVisibleCenter1(false)}>
              {c[11]}
            </CButton>
            <CButton color="primary">{c[12]}</CButton>
          </CModalFooter>
        </CModal>
      </TestDocCard>

      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        <CButton color="primary" onClick={() => setVisibleCenter2(true)}>
          {c[18]}
        </CButton>
        <CModal
          alignment="center"
          scrollable
          visible={visibleCenter2}
          onClose={() => setVisibleCenter2(false)}
          aria-labelledby="VerticallyCenteredExample2"
        >
          <CModalHeader>
            <CModalTitle id="VerticallyCenteredExample2">{c[9]}</CModalTitle>
          </CModalHeader>
          <CModalBody>{c[16][0]}</CModalBody>
          <CModalFooter>
            <CButton color="secondary" onClick={() => setVisibleCenter2(false)}>
              {c[11]}
            </CButton>
            <CButton color="primary">{c[12]}</CButton>
          </CModalFooter>
        </CModal>
      </TestDocCard>

      <h3 id="tooltips-and-popovers">Tooltips and popovers</h3>
      <TestDocCard code={ex[7][0]} jsxCode={ex[7][0]} pugCode={ex[7][1]}>
        <CButton color="primary" onClick={() => setVisibleTooltips(true)}>
          {c[13]}
        </CButton>
        <CModal
          visible={visibleTooltips}
          onClose={() => setVisibleTooltips(false)}
          aria-labelledby="TooltipsAndPopoverExample"
        >
          <CModalHeader>
            <CModalTitle id="TooltipsAndPopoverExample">{c[9]}</CModalTitle>
          </CModalHeader>
          <CModalBody>
            <h5>{c[19][0]}</h5>
            <p>
              {c[19][1]}{' '}
              <CPopover title={c[19][2]} content={c[19][3]}>
                <CButton color="secondary">{c[19][4]}</CButton>
              </CPopover>{' '}
              triggers a popover on click.
            </p>
            <hr />
            <h5>{c[19][5]}</h5>
            <p>
              <CTooltip content={c[19][6]}>
                <CLink href="#">{c[19][7]}</CLink>
              </CTooltip>{' '}
              and{' '}
              <CTooltip content={c[19][6]}>
                <CLink href="#">{c[19][8]}</CLink>
              </CTooltip>{' '}
              {c[19][9]}
            </p>
          </CModalBody>
          <CModalFooter>
            <CButton color="secondary" onClick={() => setVisibleTooltips(false)}>
              {c[11]}
            </CButton>
            <CButton color="primary">{c[12]}</CButton>
          </CModalFooter>
        </CModal>
      </TestDocCard>

      <h3 id="toggle-between-modals">Toggle between modals</h3>
      <TestDocCard code={ex[8][0]} jsxCode={ex[8][0]} pugCode={ex[8][1]}>
        <CButton color="primary" onClick={() => setVisibleToggle1(true)}>
          {c[20]}
        </CButton>
        <CModal
          visible={visibleToggle1}
          onClose={() => setVisibleToggle1(false)}
          aria-labelledby="ToggleBetweenModalsExample1"
        >
          <CModalHeader>
            <CModalTitle id="ToggleBetweenModalsExample1">Modal 1 title</CModalTitle>
          </CModalHeader>
          <CModalBody>
            <p>Show a second modal and hide this one with the button below.</p>
          </CModalBody>
          <CModalFooter>
            <CButton
              color="primary"
              onClick={() => {
                setVisibleToggle1(false)
                setVisibleToggle2(true)
              }}
            >
              Open second modal
            </CButton>
          </CModalFooter>
        </CModal>
        <CModal
          visible={visibleToggle2}
          onClose={() => setVisibleToggle2(false)}
          aria-labelledby="ToggleBetweenModalsExample2"
        >
          <CModalHeader>
            <CModalTitle id="ToggleBetweenModalsExample2">Modal 2 title</CModalTitle>
          </CModalHeader>
          <CModalBody>
            <p>Hide this modal and show the first with the button below.</p>
          </CModalBody>
          <CModalFooter>
            <CButton
              color="primary"
              onClick={() => {
                setVisibleToggle1(true)
                setVisibleToggle2(false)
              }}
            >
              Back to first
            </CButton>
          </CModalFooter>
        </CModal>
      </TestDocCard>

      <h2 id="optional-sizes">Optional sizes</h2>
      <TestDocCard code={ex[9][0]} jsxCode={ex[9][0]} pugCode={ex[9][1]}>
        {sizeModals.map((item) => (
          <CButton
            key={item.size}
            color="primary"
            className="me-2 mb-2"
            onClick={() => setVisibleSizes((prev) => ({ ...prev, [item.size]: true }))}
          >
            {item.label}
          </CButton>
        ))}
        {sizeModals.map((item) => (
          <CModal
            key={item.id}
            size={item.size}
            visible={visibleSizes[item.size]}
            onClose={() => setVisibleSizes((prev) => ({ ...prev, [item.size]: false }))}
            aria-labelledby={item.id}
          >
            <CModalHeader>
              <CModalTitle id={item.id}>{item.label}</CModalTitle>
            </CModalHeader>
            <CModalBody>{c[21]}</CModalBody>
          </CModal>
        ))}
      </TestDocCard>

      <h2 id="fullscreen-modal">Fullscreen Modal</h2>
      <TestDocCard code={ex[10][0]} jsxCode={ex[10][0]} pugCode={ex[10][1]}>
        {fullModals.map((item) => (
          <CButton
            key={item.id}
            color="primary"
            className="me-2 mb-2"
            onClick={() => setVisibleFulls((prev) => ({ ...prev, [String(item.bp)]: true }))}
          >
            {item.label}
          </CButton>
        ))}
        {fullModals.map((item) => (
          <CModal
            key={item.id}
            fullscreen={item.bp}
            visible={visibleFulls[String(item.bp)]}
            onClose={() => setVisibleFulls((prev) => ({ ...prev, [String(item.bp)]: false }))}
            aria-labelledby={item.id}
          >
            <CModalHeader>
              <CModalTitle id={item.id}>{item.label}</CModalTitle>
            </CModalHeader>
            <CModalBody>{c[21]}</CModalBody>
          </CModal>
        ))}
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default ModalPage
