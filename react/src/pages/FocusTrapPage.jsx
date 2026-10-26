/**
 * 焦點陷阱組件文檔與實體驗證頁面 (FocusTrapPage)
 * 遵循規範：變數去重 c 表、雙語法切換 TestDocCard (JSX / PUG)、TOC 錨點與 ApiTable
 */
import React, { useRef, useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CFocusTrap } from '@/coreui/components/FocusTrap.jsx'
import { CButton } from '@/coreui/components/Button.jsx'
import { CModal } from '@/coreui/components/Modal.jsx'
import { CModalHeader } from '@/coreui/components/ModalHeader.jsx'
import { CModalTitle } from '@/coreui/components/ModalTitle.jsx'
import { CModalBody } from '@/coreui/components/ModalBody.jsx'
import { CModalFooter } from '@/coreui/components/ModalFooter.jsx'
import { CForm } from '@/coreui/components/Form.jsx'
import { CFormLabel } from '@/coreui/components/FormLabel.jsx'
import { CFormInput } from '@/coreui/components/FormInput.jsx'
import { CFormTextarea } from '@/coreui/components/FormTextarea.jsx'
import { CFormCheck } from '@/coreui/components/FormCheck.jsx'
import { CFormSelect } from '@/coreui/components/FormSelect.jsx'
import { CDropdown } from '@/coreui/components/Dropdown.jsx'
import { CDropdownToggle } from '@/coreui/components/DropdownToggle.jsx'
import { CDropdownMenu } from '@/coreui/components/DropdownMenu.jsx'
import { CDropdownItem } from '@/coreui/components/DropdownItem.jsx'
import { CDropdownHeader } from '@/coreui/components/DropdownHeader.jsx'
import { CDropdownDivider } from '@/coreui/components/DropdownDivider.jsx'
import { COffcanvas } from '@/coreui/components/Offcanvas.jsx'
import { COffcanvasHeader } from '@/coreui/components/OffcanvasHeader.jsx'
import { COffcanvasTitle } from '@/coreui/components/OffcanvasTitle.jsx'
import { COffcanvasBody } from '@/coreui/components/OffcanvasBody.jsx'
import { CCloseButton } from '@/coreui/components/CloseButton.jsx'
import { CNav } from '@/coreui/components/Nav.jsx'
import { CNavItem } from '@/coreui/components/NavItem.jsx'
import { CNavLink } from '@/coreui/components/NavLink.jsx'
import { CBadge } from '@/coreui/components/Badge.jsx'

const c = [
  'CFocusTrap',
  'CButton',
  'CModal',
  'CModalHeader',
  'CModalTitle',
  'CModalBody',
  'CModalFooter',
  'CForm',
  'CFormLabel',
  'CFormInput',
  'CDropdown',
  'CDropdownToggle',
  'CDropdownMenu',
  'CDropdownHeader',
  'CDropdownItem',
  'CDropdownDivider',
  'COffcanvas',
  'COffcanvasHeader',
  'COffcanvasTitle',
  'COffcanvasBody',
  'CCloseButton',
  'CNav',
  'CNavItem',
  'CNavLink',
  'CFormTextarea',
  'CFormCheck',
  'CFormSelect',
  'CBadge',
  'Focus Trap',
  'Focus Trapped Area',
  'Tab and Shift+Tab will cycle within this area when active.',
  'Outside Trapped Area',
  'These elements are not accessible via Tab when focus trap is active.',
  'Open Modal with Focus Trap',
  'Modal with Built-in Focus Trap',
  'This modal includes built-in focus trapping. Try using Tab to navigate - focus will stay',
  'within this modal dialog.',
  'This sidebar includes built-in focus trapping. Tab navigation will stay within this panel',
  "while it's open.",
  'Click one of the activation buttons above, then use Tab to see',
  'the difference in initial focus behavior.',
  'Focus on one of the buttons below, then activate a focus trap. When you deactivate the trap, notice where focus returns based on the restore-focus setting.',
  'This example shows how focus traps can be conditionally activated based on application',
  'state.',
  (list, reactImports = 'React, { useRef, useState }') =>
    `import ${reactImports} from 'react'\nimport {\n  ${list.join(',\n  ')},\n} from '@coreui/react'`,
]

const sc = [
  c[44]([c[1], c[0]]),
  c[44]([c[1], c[2], c[3], c[4], c[5], c[6], c[7], c[8], c[9]]),
  c[44]([c[1], c[10], c[11], c[12], c[13], c[14], c[15], c[9], c[0]]),
  c[44]([c[1], c[16], c[17], c[18], c[19], c[20], c[9], c[21], c[22], c[23]]),
  c[44]([c[1], c[9], c[24], c[0]]),
  c[44]([c[1], c[9], c[0]]),
  c[44]([c[1], c[7], c[8], c[9], c[25], c[0]]),
  c[44]([c[1], c[8], c[9], c[24], c[25], c[26], c[27], c[21], c[22], c[23], c[0]]),
]

const ex = [
  // 0: basic-usage
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const [trapActive, setTrapActive] = useState(false)\n  const trapRef = useRef(null)\n\n  return (\n    <div>\n      <${c[1]} color="primary" onClick={() => setTrapActive(!trapActive)}>\n        {trapActive ? 'Deactivate' : 'Activate'} ${c[28]}\n      </${c[1]}>\n      <div className="mt-3 p-3 border rounded">\n        <${c[0]} active={trapActive} ref={trapRef}>\n          <div ref={trapRef} className="p-3 bg-light border rounded">\n            <h5>${c[29]}</h5>\n            <p>${c[30]}</p>\n            <div className="d-flex gap-2">\n              <input type="text" className="form-control" placeholder="First input" />\n              <input type="text" className="form-control" placeholder="Second input" />\n              <${c[1]} color="secondary">Button</${c[1]}>\n            </div>\n          </div>\n        </${c[0]}>\n      </div>\n      <div className="mt-3 p-3 border rounded">\n        <h5>${c[31]}</h5>\n        <p>${c[32]}</p>\n        <input type="text" className="form-control mb-2" placeholder="Outside input" />\n        <${c[1]} color="warning">Outside Button</${c[1]}>\n      </div>\n    </div>\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const [trapActive, setTrapActive] = useState(false)\n  const trapRef = useRef(null)\n\n  return pug\`\n    div\n      ${c[1]}(color="primary", onClick=() => setTrapActive(!trapActive))\n        | #{trapActive ? 'Deactivate' : 'Activate'} ${c[28]}\n      div.mt-3.p-3.border.rounded\n        ${c[0]}(active=trapActive, ref=trapRef)\n          div.p-3.bg-light.border.rounded(ref=trapRef)\n            h5 ${c[29]}\n            p ${c[30]}\n            div.d-flex.gap-2\n              input.form-control(type="text", placeholder="First input")\n              input.form-control(type="text", placeholder="Second input")\n              ${c[1]}(color="secondary") Button\n      div.mt-3.p-3.border.rounded\n        h5 ${c[31]}\n        p ${c[32]}\n        input.form-control.mb-2(type="text", placeholder="Outside input")\n        ${c[1]}(color="warning") Outside Button\n  \`\n}`,
  ],
  // 1: modal-dialog-with-cmodal
  [
    `${sc[1]}\n\nexport const Example = () => {\n  const [modalVisible, setModalVisible] = useState(false)\n\n  return (\n    <div>\n      <${c[1]} color="primary" onClick={() => setModalVisible(true)}>\n        ${c[33]}\n      </${c[1]}>\n      <${c[2]}\n        visible={modalVisible}\n        onClose={() => setModalVisible(false)}\n        aria-labelledby="modal-title"\n        aria-describedby="modal-description"\n      >\n        <${c[3]}>\n          <${c[4]} id="modal-title">${c[34]}</${c[4]}>\n        </${c[3]}>\n        <${c[5]}>\n          <p id="modal-description">${c[35]} ${c[36]}</p>\n          <${c[7]} onSubmit={(e) => e.preventDefault()}>\n            <div className="mb-3">\n              <${c[8]} htmlFor="modal-input-1">First Field</${c[8]}>\n              <${c[9]} id="modal-input-1" placeholder="Enter text here" />\n            </div>\n            <div className="mb-3">\n              <${c[8]} htmlFor="modal-input-2">Second Field</${c[8]}>\n              <${c[9]} id="modal-input-2" placeholder="Enter more text" />\n            </div>\n          </${c[7]}>\n        </${c[5]}>\n        <${c[6]}>\n          <${c[1]} color="secondary" onClick={() => setModalVisible(false)}>Close</${c[1]}>\n          <${c[1]} color="primary">Save Changes</${c[1]}>\n        </${c[6]}>\n      </${c[2]}>\n    </div>\n  )\n}`,
    `${sc[1]}\n\nexport const Example = () => {\n  const [modalVisible, setModalVisible] = useState(false)\n\n  return pug\`\n    div\n      ${c[1]}(color="primary", onClick=() => setModalVisible(true)) ${c[33]}\n      ${c[2]}(\n        visible=modalVisible,\n        onClose=() => setModalVisible(false),\n        aria-labelledby="modal-title",\n        aria-describedby="modal-description"\n      )\n        ${c[3]}\n          ${c[4]}#modal-title ${c[34]}\n        ${c[5]}\n          p#modal-description ${c[35]} ${c[36]}\n          ${c[7]}(onSubmit=(e) => e.preventDefault())\n            div.mb-3\n              ${c[8]}(htmlFor="modal-input-1") First Field\n              ${c[9]}#modal-input-1(placeholder="Enter text here")\n            div.mb-3\n              ${c[8]}(htmlFor="modal-input-2") Second Field\n              ${c[9]}#modal-input-2(placeholder="Enter more text")\n        ${c[6]}\n          ${c[1]}(color="secondary", onClick=() => setModalVisible(false)) Close\n          ${c[1]}(color="primary") Save Changes\n  \`\n}`,
  ],
  // 2: enhanced-dropdown-menu
  [
    `${sc[2]}\n\nexport const Example = () => {\n  const trapRef = useRef(null)\n\n  return (\n    <div>\n    <${c[10]}>\n      <${c[11]} color="primary">Enhanced Dropdown with Focus Trap</${c[11]}>\n      <${c[12]}>\n        <${c[0]} active={true} ref={trapRef}>\n          <div ref={trapRef}>\n            <${c[13]}>Search Options</${c[13]}>\n            <div className="px-3 py-2">\n              <${c[9]} size="sm" placeholder="Search items..." />\n            </div>\n            <${c[15]} />\n            <${c[14]} href="#">Action 1</${c[14]}>\n            <${c[14]} href="#">Action 2</${c[14]}>\n            <${c[14]} href="#">Action 3</${c[14]}>\n            <${c[15]} />\n            <div className="px-3 py-2">\n              <${c[1]} size="sm" color="primary" className="me-2">Apply</${c[1]}>\n              <${c[1]} size="sm" color="secondary">Cancel</${c[1]}>\n            </div>\n          </div>\n        </${c[0]}>\n      </${c[12]}>\n    </${c[10]}>\n  </div>\n  )\n}`,
    `${sc[2]}\n\nexport const Example = () => {\n  const trapRef = useRef(null)\n\n  return pug\`\n  div\n    ${c[10]}\n      ${c[11]}(color="primary") Enhanced Dropdown with Focus Trap\n      ${c[12]}\n        ${c[0]}(active=true, ref=trapRef)\n          div(ref=trapRef)\n            ${c[13]} Search Options\n            div.px-3.py-2\n              ${c[9]}(size="sm", placeholder="Search items...")\n            ${c[15]}\n            ${c[14]}(href="#") Action 1\n            ${c[14]}(href="#") Action 2\n            ${c[14]}(href="#") Action 3\n            ${c[15]}\n            div.px-3.py-2\n              ${c[1]}.me-2(size="sm", color="primary") Apply\n              ${c[1]}(size="sm", color="secondary") Cancel\n  \`\n}`,
  ],
  // 3: sidebar-navigation-with-coffcanvas
  [
    `${sc[3]}\n\nexport const Example = () => {\n  const [offcanvasVisible, setOffcanvasVisible] = useState(false)\n\n  return (\n    <div>\n      <${c[1]} color="primary" onClick={() => setOffcanvasVisible(true)}>\n        Open Sidebar with Focus Trap\n      </${c[1]}>\n      <${c[16]} placement="start" visible={offcanvasVisible} onHide={() => setOffcanvasVisible(false)}>\n        <${c[17]}>\n          <${c[18]}>Navigation Sidebar</${c[18]}>\n          <${c[20]} className="text-reset" onClick={() => setOffcanvasVisible(false)} />\n        </${c[17]}>\n        <${c[19]}>\n          <p>${c[37]} ${c[38]}</p>\n          <div className="mb-3">\n            <${c[9]} placeholder="Search navigation..." />\n          </div>\n          <${c[21]} variant="pills" orientation="vertical">\n            <${c[22]}><${c[23]} href="#" active>Dashboard</${c[23]}></${c[22]}>\n            <${c[22]}><${c[23]} href="#">Users</${c[23]}></${c[22]}>\n            <${c[22]}><${c[23]} href="#">Products</${c[23]}></${c[22]}>\n            <${c[22]}><${c[23]} href="#">Settings</${c[23]}></${c[22]}>\n          </${c[21]}>\n          <div className="mt-4">\n            <${c[1]} color="primary" size="sm" className="me-2">Quick Action</${c[1]}>\n            <${c[1]} color="secondary" variant="outline" size="sm">Help</${c[1]}>\n          </div>\n        </${c[19]}>\n      </${c[16]}>\n    </div>\n  )\n}`,
    `${sc[3]}\n\nexport const Example = () => {\n  const [offcanvasVisible, setOffcanvasVisible] = useState(false)\n\n  return pug\`\n    div\n      ${c[1]}(color="primary", onClick=() => setOffcanvasVisible(true)) Open Sidebar with Focus Trap\n      ${c[16]}(placement="start", visible=offcanvasVisible, onHide=() => setOffcanvasVisible(false))\n        ${c[17]}\n          ${c[18]} Navigation Sidebar\n          ${c[20]}.text-reset(onClick=() => setOffcanvasVisible(false))\n        ${c[19]}\n          p ${c[37]} ${c[38]}\n          div.mb-3\n            ${c[9]}(placeholder="Search navigation...")\n          ${c[21]}(variant="pills", orientation="vertical")\n            ${c[22]}\n              ${c[23]}(href="#", active) Dashboard\n            ${c[22]}\n              ${c[23]}(href="#") Users\n            ${c[22]}\n              ${c[23]}(href="#") Products\n            ${c[22]}\n              ${c[23]}(href="#") Settings\n          div.mt-4\n            ${c[1]}.me-2(color="primary", size="sm") Quick Action\n            ${c[1]}(color="secondary", variant="outline", size="sm") Help\n  \`\n}`,
  ],
  // 4: focus-first-element-vs-container
  [
    `${sc[4]}\n\nexport const Example = () => {\n  const [trapActive, setTrapActive] = useState(false)\n  const [focusFirstEnabled, setFocusFirstEnabled] = useState(true)\n  const firstRef = useRef(null)\n  const containerRef = useRef(null)\n\n  return (\n    <div>\n      <div className="mb-3">\n        <${c[1]} color="primary" className="me-2" onClick={() => { setFocusFirstEnabled(true); setTrapActive(true); }}>Focus First Element</${c[1]}>\n        <${c[1]} color="secondary" className="me-2" onClick={() => { setFocusFirstEnabled(false); setTrapActive(true); }}>Focus Container</${c[1]}>\n        <${c[1]} color="danger" onClick={() => setTrapActive(false)}>Deactivate</${c[1]}>\n      </div>\n      <div className="row">\n        <div className="col-md-6">\n          <${c[0]} active={trapActive && focusFirstEnabled} focusFirstElement={true} ref={firstRef}>\n            <div ref={firstRef} className="border p-3" tabIndex={-1}>\n              <p>Container with tabindex="-1"</p>\n              <div className="mb-2"><${c[9]} placeholder="First tabbable element" /></div>\n              <div className="mb-2"><${c[24]} rows={2} placeholder="Textarea" /></div>\n              <${c[1]} color="success">Submit</${c[1]}>\n            </div>\n          </${c[0]}>\n        </div>\n        <div className="col-md-6">\n          <${c[0]} active={trapActive && !focusFirstEnabled} focusFirstElement={false} ref={containerRef}>\n            <div ref={containerRef} className="border p-3" tabIndex={-1}>\n              <p>Container receives focus first</p>\n              <div className="mb-2"><${c[9]} placeholder="Input field" /></div>\n              <div className="mb-2"><${c[24]} rows={2} placeholder="Textarea" /></div>\n              <${c[1]} color="success">Submit</${c[1]}>\n            </div>\n          </${c[0]}>\n        </div>\n      </div>\n    </div>\n  )\n}`,
    `${sc[4]}\n\nexport const Example = () => {\n  const [trapActive, setTrapActive] = useState(false)\n  const [focusFirstEnabled, setFocusFirstEnabled] = useState(true)\n  const firstRef = useRef(null)\n  const containerRef = useRef(null)\n\n  return pug\`\n    div\n      div.mb-3\n        ${c[1]}.me-2(color="primary", onClick=() => { setFocusFirstEnabled(true); setTrapActive(true); }) Focus First Element\n        ${c[1]}.me-2(color="secondary", onClick=() => { setFocusFirstEnabled(false); setTrapActive(true); }) Focus Container\n        ${c[1]}(color="danger", onClick=() => setTrapActive(false)) Deactivate\n      div.row\n        div.col-md-6\n          ${c[0]}(active=trapActive && focusFirstEnabled, focusFirstElement=true, ref=firstRef)\n            div.border.p-3(ref=firstRef, tabIndex=-1)\n              p Container with tabindex="-1"\n              div.mb-2\n                ${c[9]}(placeholder="First tabbable element")\n              div.mb-2\n                ${c[24]}(rows=2, placeholder="Textarea")\n              ${c[1]}(color="success") Submit\n        div.col-md-6\n          ${c[0]}(active=trapActive && !focusFirstEnabled, focusFirstElement=false, ref=containerRef)\n            div.border.p-3(ref=containerRef, tabIndex=-1)\n              p Container receives focus first\n              div.mb-2\n                ${c[9]}(placeholder="Input field")\n              div.mb-2\n                ${c[24]}(rows=2, placeholder="Textarea")\n              ${c[1]}(color="success") Submit\n  \`\n}`,
  ],
  // 5: focus-restoration
  [
    `${sc[5]}\n\nexport const Example = () => {\n  const [trapActive, setTrapActive] = useState(false)\n  const [restoreFocusEnabled, setRestoreFocusEnabled] = useState(true)\n  const restoreRef = useRef(null)\n  const noRestoreRef = useRef(null)\n\n  return (\n    <div>\n      <div className="mb-4">\n        <${c[1]} id="trigger-btn-1" color="primary" className="me-2" onClick={() => { setRestoreFocusEnabled(true); setTrapActive(true); }}>Activate with Restore Focus</${c[1]}>\n        <${c[1]} id="trigger-btn-2" color="secondary" className="me-2" onClick={() => { setRestoreFocusEnabled(false); setTrapActive(true); }}>Activate without Restore Focus</${c[1]}>\n        <${c[1]} id="trigger-btn-3" color="info">Another Focusable Button</${c[1]}>\n      </div>\n      <div className="row">\n        <div className="col-md-6">\n          <${c[0]} active={trapActive && restoreFocusEnabled} restoreFocus={true} ref={restoreRef}>\n            <div ref={restoreRef} className="border p-3">\n              <p>Focus will return to the triggering button when deactivated.</p>\n              <div className="mb-2"><${c[9]} placeholder="Type here..." /></div>\n              <div className="d-flex gap-2">\n                <${c[1]} color="success" size="sm">Save</${c[1]}>\n                <${c[1]} color="danger" size="sm" onClick={() => setTrapActive(false)}>Close</${c[1]}>\n              </div>\n            </div>\n          </${c[0]}>\n        </div>\n        <div className="col-md-6">\n          <${c[0]} active={trapActive && !restoreFocusEnabled} restoreFocus={false} ref={noRestoreRef}>\n            <div ref={noRestoreRef} className="border p-3">\n              <p>Focus will not automatically return when deactivated.</p>\n              <div className="mb-2"><${c[9]} placeholder="Type here..." /></div>\n              <div className="d-flex gap-2">\n                <${c[1]} color="success" size="sm">Save</${c[1]}>\n                <${c[1]} color="danger" size="sm" onClick={() => setTrapActive(false)}>Close</${c[1]}>\n              </div>\n            </div>\n          </${c[0]}>\n        </div>\n      </div>\n    </div>\n  )\n}`,
    `${sc[5]}\n\nexport const Example = () => {\n  const [trapActive, setTrapActive] = useState(false)\n  const [restoreFocusEnabled, setRestoreFocusEnabled] = useState(true)\n  const restoreRef = useRef(null)\n  const noRestoreRef = useRef(null)\n\n  return pug\`\n    div\n      div.mb-4\n        ${c[1]}#trigger-btn-1.me-2(color="primary", onClick=() => { setRestoreFocusEnabled(true); setTrapActive(true); }) Activate with Restore Focus\n        ${c[1]}#trigger-btn-2.me-2(color="secondary", onClick=() => { setRestoreFocusEnabled(false); setTrapActive(true); }) Activate without Restore Focus\n        ${c[1]}#trigger-btn-3(color="info") Another Focusable Button\n      div.row\n        div.col-md-6\n          ${c[0]}(active=trapActive && restoreFocusEnabled, restoreFocus=true, ref=restoreRef)\n            div.border.p-3(ref=restoreRef)\n              p Focus will return to the triggering button when deactivated.\n              div.mb-2\n                ${c[9]}(placeholder="Type here...")\n              div.d-flex.gap-2\n                ${c[1]}(color="success", size="sm") Save\n                ${c[1]}(color="danger", size="sm", onClick=() => setTrapActive(false)) Close\n        div.col-md-6\n          ${c[0]}(active=trapActive && !restoreFocusEnabled, restoreFocus=false, ref=noRestoreRef)\n            div.border.p-3(ref=noRestoreRef)\n              p Focus will not automatically return when deactivated.\n              div.mb-2\n                ${c[9]}(placeholder="Type here...")\n              div.d-flex.gap-2\n                ${c[1]}(color="success", size="sm") Save\n                ${c[1]}(color="danger", size="sm", onClick=() => setTrapActive(false)) Close\n  \`\n}`,
  ],
  // 6: event-handling
  [
    `${sc[6]}\n\nexport const Example = () => {\n  const [trapActive, setTrapActive] = useState(false)\n  const formRef = useRef(null)\n\n  return (\n    <div>\n      <${c[1]} color="primary" onClick={() => setTrapActive(!trapActive)}>\n        {trapActive ? 'Deactivate' : 'Activate'} ${c[28]}\n      </${c[1]}>\n      <${c[0]} active={trapActive} restoreFocus={true} ref={formRef}>\n        <${c[7]} ref={formRef} onSubmit={(e) => e.preventDefault()} className="border p-3 mt-3 bg-light">\n          <h5>Interactive Content</h5>\n          <div className="mb-3">\n            <${c[8]} htmlFor="event-username">Username</${c[8]}>\n            <${c[9]} id="event-username" placeholder="Enter username" />\n          </div>\n          <div className="mb-3">\n            <${c[8]} htmlFor="event-email">Email</${c[8]}>\n            <${c[9]} id="event-email" type="email" placeholder="Enter email" />\n          </div>\n          <div className="mb-3">\n            <${c[25]} id="event-sub" label="Subscribe to newsletter" />\n          </div>\n          <div className="d-flex gap-2">\n            <${c[1]} color="success" type="submit">Submit</${c[1]}>\n            <${c[1]} color="secondary" type="button" onClick={() => setTrapActive(false)}>Cancel</${c[1]}>\n          </div>\n        </${c[7]}>\n      </${c[0]}>\n    </div>\n  )\n}`,
    `${sc[6]}\n\nexport const Example = () => {\n  const [trapActive, setTrapActive] = useState(false)\n  const formRef = useRef(null)\n\n  return pug\`\n    div\n      ${c[1]}(color="primary", onClick=() => setTrapActive(!trapActive))\n        | #{trapActive ? 'Deactivate' : 'Activate'} ${c[28]}\n      ${c[0]}(active=trapActive, restoreFocus=true, ref=formRef)\n        ${c[7]}.border.p-3.mt-3.bg-light(ref=formRef, onSubmit=(e) => e.preventDefault())\n          h5 Interactive Content\n          div.mb-3\n            ${c[8]}(htmlFor="event-username") Username\n            ${c[9]}#event-username(placeholder="Enter username")\n          div.mb-3\n            ${c[8]}(htmlFor="event-email") Email\n            ${c[9]}#event-email(type="email", placeholder="Enter email")\n          div.mb-3\n            ${c[25]}#event-sub(label="Subscribe to newsletter")\n          div.d-flex.gap-2\n            ${c[1]}(color="success", type="submit") Submit\n            ${c[1]}(color="secondary", type="button", onClick=() => setTrapActive(false)) Cancel\n  \`\n}`,
  ],
  // 7: conditional-focus-trapping
  [
    `${sc[7]}\n\nexport const Example = () => {\n  const [userRole, setUserRole] = useState('guest')\n  const [isEditingMode, setIsEditingMode] = useState(false)\n  const panelRef = useRef(null)\n\n  const mainPanelTrapActive = isEditingMode && userRole !== 'guest'\n\n  return (\n    <div>\n      <div className="mb-3">\n        <${c[8]}>User Role</${c[8]}>\n        <${c[26]} value={userRole} onChange={(e) => setUserRole(e.target.value)}>\n          <option value="guest">Guest</option>\n          <option value="user">Authenticated User</option>\n          <option value="admin">Administrator</option>\n        </${c[26]}>\n      </div>\n      <div className="mb-3">\n        <${c[25]} id="chk-edit" label="Editing Mode" checked={isEditingMode} onChange={(e) => setIsEditingMode(e.target.checked)} />\n      </div>\n      <${c[0]} active={mainPanelTrapActive} ref={panelRef}>\n        <div ref={panelRef} className={\`border p-3 \${mainPanelTrapActive ? 'border-success' : ''}\`}>\n          <h6>Content Editor</h6>\n          <${c[9]} className="mb-3" placeholder="Document title..." disabled={!isEditingMode} />\n          <${c[24]} rows={4} className="mb-3" placeholder="Document content..." disabled={!isEditingMode} />\n          <${c[1]} color="primary" size="sm" disabled={!isEditingMode}>Save</${c[1]}>\n        </div>\n      </${c[0]}>\n    </div>\n  )\n}`,
    `${sc[7]}\n\nexport const Example = () => {\n  const [userRole, setUserRole] = useState('guest')\n  const [isEditingMode, setIsEditingMode] = useState(false)\n  const panelRef = useRef(null)\n\n  const mainPanelTrapActive = isEditingMode && userRole !== 'guest'\n\n  return pug\`\n    div\n      div.mb-3\n        ${c[8]} User Role\n        ${c[26]}(value=userRole, onChange=(e) => setUserRole(e.target.value))\n          option(value="guest") Guest\n          option(value="user") Authenticated User\n          option(value="admin") Administrator\n      div.mb-3\n        ${c[25]}#chk-edit(label="Editing Mode", checked=isEditingMode, onChange=(e) => setIsEditingMode(e.target.checked))\n      ${c[0]}(active=mainPanelTrapActive, ref=panelRef)\n        div.border.p-3(ref=panelRef, className=mainPanelTrapActive ? 'border-success' : '')\n          h6 Content Editor\n          ${c[9]}.mb-3(placeholder="Document title...", disabled=!isEditingMode)\n          ${c[24]}.mb-3(rows=4, placeholder="Document content...", disabled=!isEditingMode)\n          ${c[1]}(color="primary", size="sm", disabled=!isEditingMode) Save\n  \`\n}`,
  ],
]

const apiItems = [
  {
    name: c[0],
    note: '元件將鍵盤焦點鎖定於其內部容器元素中，支援首個元素聚焦、自訂額外容器與焦點還原。',
    props: [
      {
        name: 'active',
        type: 'boolean',
        default: 'true',
        desc: '是否啟用焦點陷阱；啟用時 Tab 焦點會被限制在容器內，由 true 變為 false 時解除並（視 restoreFocus）還原焦點。',
      },
      {
        name: 'additionalContainer',
        type: 'React.RefObject',
        desc: '額外的可聚焦容器 Ref，設定後 Tab 焦點可在主容器與此容器之間循環。',
      },
      {
        name: 'children',
        type: 'ReactNode',
        desc: '焦點陷阱所包裹的子節點內容。',
      },
      {
        name: 'focusFirstElement',
        type: 'boolean',
        default: 'false',
        desc: '啟用時是否將焦點移到容器內第一個可聚焦元素；未啟用或找不到可聚焦元素時，焦點移到容器本身。',
      },
      {
        name: 'onActivate',
        type: '() => void',
        desc: '焦點陷阱啟用（焦點已移入容器）後觸發的回呼函式。',
      },
      {
        name: 'onDeactivate',
        type: '() => void',
        desc: '焦點陷阱解除後觸發的回呼函式。',
      },
      {
        name: 'restoreFocus',
        type: 'boolean',
        default: 'true',
        desc: '解除陷阱時是否把焦點還原到啟用前聚焦的元素（該元素仍存在於 DOM 中時）。',
      },
    ],
  },
]

export function FocusTrapPage() {
  const trap1Ref = useRef(null)
  const dropdownTrapRef = useRef(null)
  const trap5aRef = useRef(null)
  const trap5bRef = useRef(null)
  const trap6aRef = useRef(null)
  const trap6bRef = useRef(null)
  const trap7Ref = useRef(null)
  const mainPanelRef = useRef(null)
  const sidebarRef = useRef(null)
  const toolbarRef = useRef(null)

  // example 1
  const [trapActive1, setTrapActive1] = useState(false)

  // example 2
  const [modalVisible, setModalVisible] = useState(false)

  // example 3
  const [dropdownOpen, setDropdownOpen] = useState(false)

  // example 4
  const [offcanvasVisible, setOffcanvasVisible] = useState(false)

  // example 5
  const [trapActive5, setTrapActive5] = useState(false)
  const [focusFirstEnabled, setFocusFirstEnabled] = useState(true)

  // example 6
  const [trapActive6, setTrapActive6] = useState(false)
  const [restoreFocusEnabled, setRestoreFocusEnabled] = useState(true)
  const [lastEvent, setLastEvent] = useState('')

  // example 7
  const [trapActive7, setTrapActive7] = useState(false)
  const [eventLog, setEventLog] = useState([])
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    subscribe: false,
  })

  // example 8
  const [userRole, setUserRole] = useState('guest')
  const [isEditingMode, setIsEditingMode] = useState(false)
  const [isMobileView, setIsMobileView] = useState(false)
  const [isHighContrastMode, setIsHighContrastMode] = useState(false)

  const logEvent = (message) => {
    const timestamp = new Date().toLocaleTimeString()
    setEventLog((prev) => [{ timestamp, message }, ...prev.slice(0, 19)])
  }

  const activateTrap6 = (restore) => {
    setRestoreFocusEnabled(restore)
    setTrapActive6(true)
    setLastEvent(`Focus trap activated with restore-focus: ${restore}`)
  }

  const deactivateTrap6 = () => {
    setTrapActive6(false)
  }

  const onDeactivate6 = () => {
    setLastEvent(`Focus trap deactivated with restore-focus: ${restoreFocusEnabled}`)
  }

  const onActivate = () => {
    logEvent('🟢 Focus trap activated')
  }

  const onDeactivate7 = () => {
    logEvent('🔴 Focus trap deactivated')
  }

  const handleSubmit = () => {
    logEvent('📝 Form submitted with data: ' + JSON.stringify(formData))
    setTrapActive7(false)
  }

  const handleCancel = () => {
    logEvent('❌ Form cancelled')
    setTrapActive7(false)
  }

  const clearLog = () => {
    setEventLog([])
    logEvent('🧹 Event log cleared')
  }

  const mainPanelTrapActive = isEditingMode && userRole !== 'guest'
  const sidebarTrapActive = isMobileView
  const toolbarTrapActive = isHighContrastMode || userRole === 'admin'

  return (
    <>
      <h2 id="basic-usage">Basic Usage</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <div>
          <CButton color="primary" onClick={() => setTrapActive1(!trapActive1)}>
            {trapActive1 ? 'Deactivate' : 'Activate'} {c[28]}
          </CButton>

          <div className="mt-3 p-3 border rounded">
            <CFocusTrap active={trapActive1} ref={trap1Ref}>
              <div ref={trap1Ref} className="p-3 bg-light border rounded">
                <h5>{c[29]}</h5>
                <p>{c[30]}</p>
                <div className="d-flex gap-2">
                  <input type="text" className="form-control" placeholder="First input" />
                  <input type="text" className="form-control" placeholder="Second input" />
                  <CButton color="secondary">Button</CButton>
                </div>
              </div>
            </CFocusTrap>
          </div>

          <div className="mt-3 p-3 border rounded">
            <h5>{c[31]}</h5>
            <p>{c[32]}</p>
            <input type="text" className="form-control mb-2" placeholder="Outside input" />
            <CButton color="warning">Outside Button</CButton>
          </div>
        </div>
      </TestDocCard>

      <h2 id="components-with-built-in-focus-trapping">
        CoreUI Components with Built-in Focus Trapping
      </h2>

      <h3 id="modal-dialog-with-cmodal">Modal Dialog with CModal</h3>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <div>
          <CButton color="primary" onClick={() => setModalVisible(true)}>
            {c[33]}
          </CButton>

          <CModal
            visible={modalVisible}
            onClose={() => setModalVisible(false)}
            aria-labelledby="modal-title"
            aria-describedby="modal-description"
          >
            <CModalHeader>
              <CModalTitle id="modal-title">{c[34]}</CModalTitle>
            </CModalHeader>
            <CModalBody>
              <p id="modal-description">
                {c[35]} {c[36]}
              </p>
              <CForm onSubmit={(e) => e.preventDefault()}>
                <div className="mb-3">
                  <CFormLabel htmlFor="modal-input-1">First Field</CFormLabel>
                  <CFormInput id="modal-input-1" placeholder="Enter text here" />
                </div>
                <div className="mb-3">
                  <CFormLabel htmlFor="modal-input-2">Second Field</CFormLabel>
                  <CFormInput id="modal-input-2" placeholder="Enter more text" />
                </div>
              </CForm>
            </CModalBody>
            <CModalFooter>
              <CButton color="secondary" onClick={() => setModalVisible(false)}>
                Close
              </CButton>
              <CButton color="primary">Save Changes</CButton>
            </CModalFooter>
          </CModal>
        </div>
      </TestDocCard>

      <h3 id="enhanced-dropdown-menu">Enhanced Dropdown Menu</h3>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <div>
          <CDropdown visible={dropdownOpen} onToggle={(open) => setDropdownOpen(open)}>
            <CDropdownToggle color="primary">Enhanced Dropdown with Focus Trap</CDropdownToggle>
            <CDropdownMenu>
              <CFocusTrap active={dropdownOpen} ref={dropdownTrapRef}>
                <div ref={dropdownTrapRef}>
                  <CDropdownHeader>Search Options</CDropdownHeader>
                  <div className="px-3 py-2">
                    <CFormInput size="sm" placeholder="Search items..." />
                  </div>
                  <CDropdownDivider />
                  <CDropdownItem href="#">Action 1</CDropdownItem>
                  <CDropdownItem href="#">Action 2</CDropdownItem>
                  <CDropdownItem href="#">Action 3</CDropdownItem>
                  <CDropdownDivider />
                  <div className="px-3 py-2">
                    <CButton size="sm" color="primary" className="me-2">
                      Apply
                    </CButton>
                    <CButton size="sm" color="secondary" onClick={() => setDropdownOpen(false)}>
                      Cancel
                    </CButton>
                  </div>
                </div>
              </CFocusTrap>
            </CDropdownMenu>
          </CDropdown>
        </div>
      </TestDocCard>

      <h3 id="sidebar-navigation-with-coffcanvas">Sidebar Navigation with COffcanvas</h3>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <div>
          <CButton color="primary" onClick={() => setOffcanvasVisible(true)}>
            Open Sidebar with Focus Trap
          </CButton>

          <COffcanvas
            placement="start"
            visible={offcanvasVisible}
            onHide={() => setOffcanvasVisible(false)}
          >
            <COffcanvasHeader>
              <COffcanvasTitle>Navigation Sidebar</COffcanvasTitle>
              <CCloseButton className="text-reset" onClick={() => setOffcanvasVisible(false)} />
            </COffcanvasHeader>
            <COffcanvasBody>
              <p>
                {c[37]} {c[38]}
              </p>

              <div className="mb-3">
                <CFormInput placeholder="Search navigation..." />
              </div>

              <CNav variant="pills" orientation="vertical">
                <CNavItem>
                  <CNavLink href="#" active>
                    Dashboard
                  </CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">Users</CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">Products</CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">Settings</CNavLink>
                </CNavItem>
              </CNav>

              <div className="mt-4">
                <CButton color="primary" size="sm" className="me-2">
                  Quick Action
                </CButton>
                <CButton color="secondary" variant="outline" size="sm">
                  Help
                </CButton>
              </div>
            </COffcanvasBody>
          </COffcanvas>
        </div>
      </TestDocCard>

      <h2 id="focus-control-options">Focus Control Options</h2>

      <h3 id="focus-first-element-vs-container">Focus First Element vs Container</h3>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <div>
          <div className="mb-3">
            <CButton
              color="primary"
              className="me-2"
              onClick={() => {
                setFocusFirstEnabled(true)
                setTrapActive5(true)
              }}
            >
              Focus First Element
            </CButton>
            <CButton
              color="secondary"
              className="me-2"
              onClick={() => {
                setFocusFirstEnabled(false)
                setTrapActive5(true)
              }}
            >
              Focus Container
            </CButton>
            <CButton color="danger" onClick={() => setTrapActive5(false)}>
              Deactivate
            </CButton>
          </div>

          <div className="alert alert-info">
            <strong>Instructions:</strong> {c[39]} {c[40]}
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <div className="card h-100">
                <div className="card-header">
                  <strong>
                    Focus First Element ({trapActive5 && focusFirstEnabled ? 'Active' : 'Inactive'})
                  </strong>
                </div>
                <div className="card-body">
                  <CFocusTrap
                    active={trapActive5 && focusFirstEnabled}
                    focusFirstElement={true}
                    ref={trap5aRef}
                  >
                    <div ref={trap5aRef} className="border p-3" tabIndex={-1}>
                      <p>Container with tabindex=&quot;-1&quot;</p>
                      <div className="mb-2">
                        <CFormInput placeholder="First tabbable element" />
                      </div>
                      <div className="mb-2">
                        <CFormTextarea rows={2} placeholder="Textarea" />
                      </div>
                      <CButton color="success">Submit</CButton>
                    </div>
                  </CFocusTrap>
                </div>
              </div>
            </div>

            <div className="col-md-6 mb-3">
              <div className="card h-100">
                <div className="card-header">
                  <strong>
                    Focus Container ({trapActive5 && !focusFirstEnabled ? 'Active' : 'Inactive'})
                  </strong>
                </div>
                <div className="card-body">
                  <CFocusTrap
                    active={trapActive5 && !focusFirstEnabled}
                    focusFirstElement={false}
                    ref={trap5bRef}
                  >
                    <div ref={trap5bRef} className="border p-3" tabIndex={-1}>
                      <p>Container receives focus first</p>
                      <div className="mb-2">
                        <CFormInput placeholder="Input field" />
                      </div>
                      <div className="mb-2">
                        <CFormTextarea rows={2} placeholder="Textarea" />
                      </div>
                      <CButton color="success">Submit</CButton>
                    </div>
                  </CFocusTrap>
                </div>
              </div>
            </div>
          </div>
        </div>
      </TestDocCard>

      <h3 id="focus-restoration">Focus Restoration</h3>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        <div>
          <div className="mb-3">
            <p>
              <strong>Instructions:</strong> {c[41]}
            </p>
          </div>

          <div className="row mb-4">
            <div className="col">
              <CButton
                id="trigger-btn-1"
                color="primary"
                className="me-2"
                onClick={() => activateTrap6(true)}
              >
                Activate with Restore Focus
              </CButton>
              <CButton
                id="trigger-btn-2"
                color="secondary"
                className="me-2"
                onClick={() => activateTrap6(false)}
              >
                Activate without Restore Focus
              </CButton>
              <CButton id="trigger-btn-3" color="info">
                Another Focusable Button
              </CButton>
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <div className="card h-100">
                <div className="card-header">
                  <strong>With Restore Focus</strong>
                </div>
                <div className="card-body">
                  <CFocusTrap
                    active={trapActive6 && restoreFocusEnabled}
                    restoreFocus={true}
                    onDeactivate={onDeactivate6}
                    ref={trap6aRef}
                  >
                    <div ref={trap6aRef} className="border p-3">
                      <p>Focus will return to the triggering button when deactivated.</p>
                      <div className="mb-2">
                        <CFormInput placeholder="Type here..." />
                      </div>
                      <div className="d-flex gap-2">
                        <CButton color="success" size="sm">
                          Save
                        </CButton>
                        <CButton color="danger" size="sm" onClick={deactivateTrap6}>
                          Close
                        </CButton>
                      </div>
                    </div>
                  </CFocusTrap>
                </div>
              </div>
            </div>

            <div className="col-md-6 mb-3">
              <div className="card h-100">
                <div className="card-header">
                  <strong>Without Restore Focus</strong>
                </div>
                <div className="card-body">
                  <CFocusTrap
                    active={trapActive6 && !restoreFocusEnabled}
                    restoreFocus={false}
                    onDeactivate={onDeactivate6}
                    ref={trap6bRef}
                  >
                    <div ref={trap6bRef} className="border p-3">
                      <p>Focus will not automatically return when deactivated.</p>
                      <div className="mb-2">
                        <CFormInput placeholder="Type here..." />
                      </div>
                      <div className="d-flex gap-2">
                        <CButton color="success" size="sm">
                          Save
                        </CButton>
                        <CButton color="danger" size="sm" onClick={deactivateTrap6}>
                          Close
                        </CButton>
                      </div>
                    </div>
                  </CFocusTrap>
                </div>
              </div>
            </div>
          </div>

          {lastEvent && (
            <div className="alert alert-success mt-3">
              <strong>Last Event:</strong> {lastEvent}
            </div>
          )}
        </div>
      </TestDocCard>

      <h2 id="event-handling">Event Handling</h2>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        <div>
          <div className="mb-3">
            <CButton
              color="primary"
              className="me-2"
              onClick={() => setTrapActive7(!trapActive7)}
            >
              {trapActive7 ? 'Deactivate' : 'Activate'} {c[28]}
            </CButton>
            <CButton color="secondary" onClick={clearLog}>
              Clear Log
            </CButton>
          </div>

          <div className="row">
            <div className="col-md-8 mb-3">
              <div className="card">
                <div className="card-header">
                  <strong>Focus Trap with Event Handling</strong>
                </div>
                <div className="card-body">
                  <CFocusTrap
                    active={trapActive7}
                    restoreFocus={true}
                    onActivate={onActivate}
                    onDeactivate={onDeactivate7}
                    ref={trap7Ref}
                  >
                    <CForm
                      ref={trap7Ref}
                      onSubmit={(e) => {
                        e.preventDefault()
                        handleSubmit()
                      }}
                      className="border p-3 bg-light"
                    >
                      <h5>Interactive Content</h5>
                      <p>This area demonstrates focus trap event handling.</p>

                      <div className="mb-3">
                        <CFormLabel htmlFor="event-username">Username</CFormLabel>
                        <CFormInput
                          id="event-username"
                          placeholder="Enter username"
                          value={formData.username}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, username: e.target.value }))
                          }
                          onFocus={() => logEvent('Username field focused')}
                        />
                      </div>

                      <div className="mb-3">
                        <CFormLabel htmlFor="event-email">Email</CFormLabel>
                        <CFormInput
                          id="event-email"
                          type="email"
                          placeholder="Enter email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, email: e.target.value }))
                          }
                          onFocus={() => logEvent('Email field focused')}
                        />
                      </div>

                      <div className="mb-3">
                        <CFormCheck
                          id="event-subscribe"
                          label="Subscribe to newsletter"
                          checked={formData.subscribe}
                          onChange={(e) => {
                            const val = e.target.checked
                            setFormData((prev) => ({ ...prev, subscribe: val }))
                            logEvent(`Checkbox toggled: ${val}`)
                          }}
                        />
                      </div>

                      <div className="d-flex gap-2">
                        <CButton color="success" type="submit">
                          Submit
                        </CButton>
                        <CButton color="secondary" type="button" onClick={handleCancel}>
                          Cancel
                        </CButton>
                      </div>
                    </CForm>
                  </CFocusTrap>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-3">
              <div className="card">
                <div className="card-header">
                  <strong>Event Log</strong>
                </div>
                <div className="card-body" style={{ height: '300px', overflowY: 'auto' }}>
                  {eventLog.length === 0 ? (
                    <div className="text-muted">No events logged yet.</div>
                  ) : (
                    eventLog.map((ev, index) => (
                      <div key={index} className="small mb-1 p-2 border-bottom">
                        <strong>{ev.timestamp}:</strong> {ev.message}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </TestDocCard>

      <h2 id="conditional-focus-trapping">Conditional Focus Trapping</h2>
      <TestDocCard code={ex[7][0]} jsxCode={ex[7][0]} pugCode={ex[7][1]}>
        <div>
          <div className="mb-4">
            <h5>Conditional Focus Trap Demo</h5>
            <p className="text-muted">
              {c[42]} {c[43]}
            </p>
          </div>

          <div className="row mb-4">
            <div className="col-md-6 mb-3">
              <div className="card h-100">
                <div className="card-header">
                  <strong>Application State</strong>
                </div>
                <div className="card-body">
                  <div className="mb-3">
                    <CFormLabel htmlFor="cond-role">User Role</CFormLabel>
                    <CFormSelect
                      id="cond-role"
                      value={userRole}
                      onChange={(e) => setUserRole(e.target.value)}
                    >
                      <option value="guest">Guest</option>
                      <option value="user">Authenticated User</option>
                      <option value="admin">Administrator</option>
                    </CFormSelect>
                  </div>

                  <div className="mb-3">
                    <CFormCheck
                      id="cond-editing"
                      checked={isEditingMode}
                      onChange={(e) => setIsEditingMode(e.target.checked)}
                      label="Editing Mode"
                    />
                  </div>

                  <div className="mb-3">
                    <CFormCheck
                      id="cond-mobile"
                      checked={isMobileView}
                      onChange={(e) => setIsMobileView(e.target.checked)}
                      label="Mobile View"
                    />
                  </div>

                  <div className="mb-3">
                    <CFormCheck
                      id="cond-contrast"
                      checked={isHighContrastMode}
                      onChange={(e) => setIsHighContrastMode(e.target.checked)}
                      label="High Contrast Mode"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6 mb-3">
              <div className="card h-100">
                <div className="card-header">
                  <strong>Focus Trap Status</strong>
                </div>
                <div className="card-body">
                  <div className="mb-2">
                    <CBadge color={mainPanelTrapActive ? 'success' : 'secondary'}>
                      Main Panel: {mainPanelTrapActive ? 'Active' : 'Inactive'}
                    </CBadge>
                  </div>
                  <div className="mb-2">
                    <CBadge color={sidebarTrapActive ? 'success' : 'secondary'}>
                      Sidebar: {sidebarTrapActive ? 'Active' : 'Inactive'}
                    </CBadge>
                  </div>
                  <div className="mb-2">
                    <CBadge color={toolbarTrapActive ? 'success' : 'secondary'}>
                      Toolbar: {toolbarTrapActive ? 'Active' : 'Inactive'}
                    </CBadge>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-8 mb-3">
              <div className="card">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <strong>Main Content Panel</strong>
                  <small className="text-muted">
                    Trap Active: {mainPanelTrapActive ? 'true' : 'false'}
                  </small>
                </div>
                <div className="card-body">
                  <CFocusTrap active={mainPanelTrapActive} ref={mainPanelRef}>
                    <div
                      ref={mainPanelRef}
                      className={`border p-3 ${mainPanelTrapActive ? 'border-success' : ''}`}
                    >
                      <h6>Content Editor</h6>
                      <div className="mb-3">
                        <CFormInput
                          placeholder="Document title..."
                          disabled={!isEditingMode}
                        />
                      </div>
                      <div className="mb-3">
                        <CFormTextarea
                          rows={4}
                          placeholder="Document content..."
                          disabled={!isEditingMode}
                        />
                      </div>
                      <div className="d-flex gap-2">
                        <CButton color="primary" size="sm" disabled={!isEditingMode}>
                          Save
                        </CButton>
                        <CButton color="secondary" size="sm" disabled={!isEditingMode}>
                          Preview
                        </CButton>
                      </div>
                    </div>
                  </CFocusTrap>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card mb-3">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <strong>Sidebar Navigation</strong>
                  <small className="text-muted">
                    Trap Active: {sidebarTrapActive ? 'true' : 'false'}
                  </small>
                </div>
                <div className="card-body">
                  <CFocusTrap active={sidebarTrapActive} ref={sidebarRef}>
                    <div
                      ref={sidebarRef}
                      className={`border p-2 ${sidebarTrapActive ? 'border-success' : ''}`}
                    >
                      <CNav variant="pills" orientation="vertical">
                        <CNavItem>
                          <CNavLink href="#" active>
                            Dashboard
                          </CNavLink>
                        </CNavItem>
                        <CNavItem>
                          <CNavLink href="#" disabled={userRole === 'guest'}>
                            My Documents
                          </CNavLink>
                        </CNavItem>
                        <CNavItem>
                          <CNavLink href="#" disabled={userRole !== 'admin'}>
                            Admin Panel
                          </CNavLink>
                        </CNavItem>
                        <CNavItem>
                          <CNavLink href="#">Settings</CNavLink>
                        </CNavItem>
                      </CNav>
                    </div>
                  </CFocusTrap>
                </div>
              </div>

              <div className="card">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <strong>Quick Actions</strong>
                  <small className="text-muted">
                    Trap Active: {toolbarTrapActive ? 'true' : 'false'}
                  </small>
                </div>
                <div className="card-body">
                  <CFocusTrap active={toolbarTrapActive} ref={toolbarRef}>
                    <div
                      ref={toolbarRef}
                      className={`border p-2 ${toolbarTrapActive ? 'border-success' : ''}`}
                    >
                      <div className="d-grid gap-2">
                        <CButton
                          color="primary"
                          variant="outline"
                          size="sm"
                          disabled={userRole === 'guest'}
                        >
                          New Document
                        </CButton>
                        <CButton color="secondary" variant="outline" size="sm">
                          Help
                        </CButton>
                        <CButton
                          color="info"
                          variant="outline"
                          size="sm"
                          disabled={userRole === 'guest'}
                        >
                          Keyboard Shortcuts
                        </CButton>
                      </div>
                    </div>
                  </CFocusTrap>
                </div>
              </div>
            </div>
          </div>
        </div>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default FocusTrapPage
