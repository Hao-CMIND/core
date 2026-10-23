<template>
  <h2 id="basic-usage">Basic Usage</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <div>
      <CButton color="primary" @click="trapActive1 = !trapActive1">
        {{ trapActive1 ? 'Deactivate' : 'Activate' }} {{ c[28] }}
      </CButton>

      <div class="mt-3 p-3 border rounded">
        <CFocusTrap :active="trapActive1">
          <div class="p-3 bg-light border rounded">
            <h5>{{ c[29] }}</h5>
            <p>{{ c[30] }}</p>
            <div class="d-flex gap-2">
              <input
                v-for="ph in trapInputs"
                :key="ph"
                type="text"
                class="form-control"
                :placeholder="ph"
              />
              <CButton color="secondary">Button</CButton>
            </div>
          </div>
        </CFocusTrap>
      </div>

      <div class="mt-3 p-3 border rounded">
        <h5>{{ c[31] }}</h5>
        <p>{{ c[32] }}</p>
        <input type="text" class="form-control mb-2" placeholder="Outside input" />
        <CButton color="warning">Outside Button</CButton>
      </div>
    </div>
  </TestDocCard>
  <h2 id="coreui-components-with-built-in-focus-trapping">CoreUI Components with Built-in Focus Trapping</h2>
  <h3 id="modal-dialog-with-cmodal">Modal Dialog with CModal</h3>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <div>
      <CButton color="primary" @click="modalVisible = true"> {{ c[33] }} </CButton>

      <CModal
        :visible="modalVisible"
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
        @close="modalVisible = false"
      >
        <CModalHeader>
          <CModalTitle id="modal-title">{{ c[34] }}</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <p id="modal-description">{{ c[35] }} {{ c[36] }}</p>
          <div v-for="f in modalFields" :key="f.id" class="mb-3">
            <CFormLabel :for="f.id">{{ f.label }}</CFormLabel>
            <CFormInput :id="f.id" :placeholder="f.ph" />
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" @click="modalVisible = false"> Close </CButton>
          <CButton color="primary"> Save Changes </CButton>
        </CModalFooter>
      </CModal>
    </div>
  </TestDocCard>
  <h3 id="enhanced-dropdown-menu">Enhanced Dropdown Menu</h3>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <div>
      <CDropdown>
        <CDropdownToggle color="primary"> Enhanced Dropdown with Focus Trap </CDropdownToggle>
        <CDropdownMenu>
          <CFocusTrap :active="true">
            <div>
              <CDropdownHeader>Search Options</CDropdownHeader>
              <div class="px-3 py-2">
                <CFormInput size="sm" placeholder="Search items..." @keydown.escape="closeDropdown" />
              </div>
              <CDropdownDivider />
              <CDropdownItem v-for="n in 3" :key="n" href="#">Action {{ n }}</CDropdownItem>
              <CDropdownDivider />
              <div class="px-3 py-2">
                <CButton size="sm" color="primary" class="me-2">Apply</CButton>
                <CButton size="sm" color="secondary" @click="closeDropdown">Cancel</CButton>
              </div>
            </div>
          </CFocusTrap>
        </CDropdownMenu>
      </CDropdown>
    </div>
  </TestDocCard>
  <h3 id="sidebar-navigation-with-coffcanvas">Sidebar Navigation with COffcanvas</h3>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <div>
      <CButton color="primary" @click="offcanvasVisible = true">
        Open Sidebar with Focus Trap
      </CButton>

      <COffcanvas placement="start" :visible="offcanvasVisible" @hide="offcanvasVisible = false">
        <COffcanvasHeader>
          <COffcanvasTitle>Navigation Sidebar</COffcanvasTitle>
          <CCloseButton class="text-reset" @click="offcanvasVisible = false" />
        </COffcanvasHeader>
        <COffcanvasBody>
          <p>{{ c[37] }} {{ c[38] }}</p>

          <div class="mb-3">
            <CFormInput placeholder="Search navigation..." />
          </div>

          <CNav variant="pills" orientation="vertical">
            <CNavItem v-for="(label, idx) in sidebarLinks" :key="label">
              <CNavLink href="#" :active="idx === 0">{{ label }}</CNavLink>
            </CNavItem>
          </CNav>

          <div class="mt-4">
            <CButton color="primary" size="sm" class="me-2">Quick Action</CButton>
            <CButton color="secondary" variant="outline" size="sm">Help</CButton>
          </div>
        </COffcanvasBody>
      </COffcanvas>
    </div>
  </TestDocCard>
  <h2 id="focus-control-options">Focus Control Options</h2>
  <h3 id="focus-first-element-vs-container">Focus First Element vs Container</h3>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <div>
      <div class="mb-3">
        <CButton color="primary" class="me-2" @click="activateTrap5(true)">
          Focus First Element
        </CButton>
        <CButton color="secondary" class="me-2" @click="activateTrap5(false)">
          Focus Container
        </CButton>
        <CButton color="danger" @click="deactivateTrap5"> Deactivate </CButton>
      </div>

      <div class="alert alert-info">
        <strong>Instructions:</strong> {{ c[39] }} {{ c[40] }}
      </div>

      <div class="row">
        <div v-for="card in focusCards" :key="card.title" class="col-md-6">
          <div class="card">
            <div class="card-header">
              <strong>{{ card.title }} ({{ card.first ? focusFirstEnabled : !focusFirstEnabled }})</strong>
            </div>
            <div class="card-body">
              <CFocusTrap
                :active="trapActive5 && (card.first ? focusFirstEnabled : !focusFirstEnabled)"
                :focus-first-element="card.first"
              >
                <div class="border p-3" tabindex="-1">
                  <p>{{ card.desc }}</p>
                  <div class="mb-2">
                    <CFormInput :placeholder="card.ph" />
                  </div>
                  <div class="mb-2">
                    <CFormTextarea rows="2" placeholder="Textarea"></CFormTextarea>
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
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <div>
      <div class="mb-3">
        <p>
          <strong>Instructions:</strong> {{ c[41].join(' ') }}
        </p>
      </div>

      <div class="row mb-4">
        <div class="col">
          <CButton id="trigger-btn-1" color="primary" class="me-2" @click="activateTrap6(true)">
            Activate with Restore Focus
          </CButton>
          <CButton id="trigger-btn-2" color="secondary" class="me-2" @click="activateTrap6(false)">
            Activate without Restore Focus
          </CButton>
          <CButton id="trigger-btn-3" color="info"> Another Focusable Button </CButton>
        </div>
      </div>

      <div class="row">
        <div v-for="card in restoreCards" :key="card.title" class="col-md-6">
          <div class="card">
            <div class="card-header">
              <strong>{{ card.title }}</strong>
            </div>
            <div class="card-body">
              <CFocusTrap
                :active="trapActive6 && (card.restore ? restoreFocusEnabled : !restoreFocusEnabled)"
                :restore-focus="card.restore"
                @deactivate="onDeactivate6"
              >
                <div class="border p-3">
                  <p>{{ card.desc }}</p>
                  <div class="mb-2">
                    <CFormInput placeholder="Type here..." />
                  </div>
                  <div class="d-flex gap-2">
                    <CButton color="success" size="sm">Save</CButton>
                    <CButton color="danger" size="sm" @click="deactivateTrap6">Close</CButton>
                  </div>
                </div>
              </CFocusTrap>
            </div>
          </div>
        </div>
      </div>

      <div v-if="lastEvent" class="alert alert-success mt-3">
        <strong>Last Event:</strong> {{ lastEvent }}
      </div>
    </div>
  </TestDocCard>
  <h2 id="event-handling">Event Handling</h2>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <div>
      <div class="mb-3">
        <CButton color="primary" class="me-2" @click="trapActive7 = !trapActive7">
          {{ trapActive7 ? 'Deactivate' : 'Activate' }} {{ c[28] }}
        </CButton>
        <CButton color="secondary" @click="clearLog"> Clear Log </CButton>
      </div>

      <div class="row">
        <div class="col-md-8">
          <div class="card">
            <div class="card-header">
              <strong>Focus Trap with Event Handling</strong>
            </div>
            <div class="card-body">
              <CFocusTrap
                :active="trapActive7"
                :restore-focus="true"
                @activate="onActivate"
                @deactivate="onDeactivate7"
              >
                <div class="border p-3 bg-light">
                  <h5>Interactive Content</h5>
                  <p>This area demonstrates focus trap event handling.</p>

                  <div v-for="f in eventFields" :key="f.id" class="mb-3">
                    <CFormLabel :for="f.id">{{ f.label }}</CFormLabel>
                    <CFormInput
                      :id="f.id"
                      v-model="formData[f.id]"
                      :type="f.type"
                      :placeholder="f.ph"
                      @focus="logEvent(f.log)"
                    />
                  </div>

                  <div class="mb-3">
                    <CFormCheck
                      id="subscribe"
                      v-model="formData.subscribe"
                      label="Subscribe to newsletter"
                      @change="logEvent('Checkbox toggled: ' + formData.subscribe)"
                    />
                  </div>

                  <div class="d-flex gap-2">
                    <CButton color="success" @click="handleSubmit"> Submit </CButton>
                    <CButton color="secondary" @click="handleCancel"> Cancel </CButton>
                  </div>
                </div>
              </CFocusTrap>
            </div>
          </div>
        </div>

        <div class="col-md-4">
          <div class="card">
            <div class="card-header">
              <strong>Event Log</strong>
            </div>
            <div class="card-body" style="height: 300px; overflow-y: auto">
              <div v-if="eventLog.length === 0" class="text-muted">No events logged yet.</div>
              <div
                v-for="(event, index) in eventLog"
                :key="index"
                class="small mb-1 p-2 border-bottom"
              >
                <strong>{{ event.timestamp }}:</strong> {{ event.message }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </TestDocCard>
  <h2 id="conditional-focus-trapping">Conditional Focus Trapping</h2>
  <TestDocCard :code="ex[7][0]" :pug-code="ex[7][1]">
    <div>
      <div class="mb-4">
        <h5>Conditional Focus Trap Demo</h5>
        <p class="text-muted">{{ c[42] }} {{ c[43] }}</p>
      </div>

      <div class="row mb-4">
        <div class="col-md-6">
          <div class="card">
            <div class="card-header">
              <strong>Application State</strong>
            </div>
            <div class="card-body">
              <div class="mb-3">
                <CFormLabel>User Role</CFormLabel>
                <CFormSelect v-model="userRole" @change="updateTrapStates">
                  <option v-for="o in roleOptions" :key="o.val" :value="o.val">{{ o.label }}</option>
                </CFormSelect>
              </div>

              <div v-for="chk in stateChecks" :key="chk.id" class="mb-3">
                <CFormCheck
                  :id="chk.id"
                  v-model="chk.ref.value"
                  :label="chk.label"
                  @change="updateTrapStates"
                />
              </div>
            </div>
          </div>
        </div>

        <div class="col-md-6">
          <div class="card">
            <div class="card-header">
              <strong>Focus Trap Status</strong>
            </div>
            <div class="card-body">
              <div v-for="st in trapStatuses" :key="st.label" class="mb-2">
                <CBadge :color="st.val.value ? 'success' : 'secondary'">
                  {{ st.label }}: {{ st.val.value ? 'Active' : 'Inactive' }}
                </CBadge>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="row">
        <div class="col-md-8">
          <div class="card">
            <div class="card-header d-flex justify-content-between align-items-center">
              <strong>Main Content Panel</strong>
              <small class="text-muted"> Trap Active: {{ mainPanelTrapActive }} </small>
            </div>
            <div class="card-body">
              <CFocusTrap :active="mainPanelTrapActive">
                <div class="border p-3" :class="{ 'border-success': mainPanelTrapActive }">
                  <h6>Content Editor</h6>
                  <div class="mb-3">
                    <CFormInput placeholder="Document title..." :disabled="!isEditingMode" />
                  </div>
                  <div class="mb-3">
                    <CFormTextarea
                      rows="4"
                      placeholder="Document content..."
                      :disabled="!isEditingMode"
                    ></CFormTextarea>
                  </div>
                  <div class="d-flex gap-2">
                    <CButton color="primary" size="sm" :disabled="!isEditingMode"> Save </CButton>
                    <CButton color="secondary" size="sm" :disabled="!isEditingMode">
                      Preview
                    </CButton>
                  </div>
                </div>
              </CFocusTrap>
            </div>
          </div>
        </div>

        <div class="col-md-4">
          <div class="card mb-3">
            <div class="card-header d-flex justify-content-between align-items-center">
              <strong>Sidebar Navigation</strong>
              <small class="text-muted"> Trap Active: {{ sidebarTrapActive }} </small>
            </div>
            <div class="card-body">
              <CFocusTrap :active="sidebarTrapActive">
                <div class="border p-2" :class="{ 'border-success': sidebarTrapActive }">
                  <CNav variant="pills" orientation="vertical">
                    <CNavItem v-for="item in condNavLinks" :key="item.label">
                      <CNavLink
                        href="#"
                        :active="item.active"
                        :disabled="item.role ? (item.role === 'user' ? userRole === 'guest' : userRole !== 'admin') : undefined"
                      >
                        {{ item.label }}
                      </CNavLink>
                    </CNavItem>
                  </CNav>
                </div>
              </CFocusTrap>
            </div>
          </div>

          <div class="card">
            <div class="card-header d-flex justify-content-between align-items-center">
              <strong>Quick Actions</strong>
              <small class="text-muted"> Trap Active: {{ toolbarTrapActive }} </small>
            </div>
            <div class="card-body">
              <CFocusTrap :active="toolbarTrapActive">
                <div class="border p-2" :class="{ 'border-success': toolbarTrapActive }">
                  <div class="d-grid gap-2">
                    <CButton
                      color="primary"
                      variant="outline"
                      size="sm"
                      :disabled="userRole === 'guest'"
                    >
                      New Document
                    </CButton>
                    <CButton color="secondary" variant="outline" size="sm"> Help </CButton>
                    <CButton
                      color="info"
                      variant="outline"
                      size="sm"
                      :disabled="userRole === 'guest'"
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
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref, reactive, computed } from 'vue'
import CButton from '@/coreui/components/CButton.vue'
import CFocusTrap from '@/coreui/components/CFocusTrap.vue'
import CModal from '@/coreui/components/CModal.vue'
import CModalHeader from '@/coreui/components/CModalHeader.vue'
import CModalTitle from '@/coreui/components/CModalTitle.vue'
import CModalBody from '@/coreui/components/CModalBody.vue'
import CModalFooter from '@/coreui/components/CModalFooter.vue'
import CFormLabel from '@/coreui/components/CFormLabel.vue'
import CFormInput from '@/coreui/components/CFormInput.vue'
import CDropdown from '@/coreui/components/CDropdown.vue'
import CDropdownToggle from '@/coreui/components/CDropdownToggle.vue'
import CDropdownMenu from '@/coreui/components/CDropdownMenu.vue'
import CDropdownHeader from '@/coreui/components/CDropdownHeader.vue'
import CDropdownItem from '@/coreui/components/CDropdownItem.vue'
import CDropdownDivider from '@/coreui/components/CDropdownDivider.vue'
import COffcanvas from '@/coreui/components/COffcanvas.vue'
import COffcanvasHeader from '@/coreui/components/COffcanvasHeader.vue'
import COffcanvasTitle from '@/coreui/components/COffcanvasTitle.vue'
import COffcanvasBody from '@/coreui/components/COffcanvasBody.vue'
import CCloseButton from '@/coreui/components/CCloseButton.vue'
import CNav from '@/coreui/components/CNav.vue'
import CNavItem from '@/coreui/components/CNavItem.vue'
import CNavLink from '@/coreui/components/CNavLink.vue'
import CFormTextarea from '@/coreui/components/CFormTextarea.vue'
import CFormCheck from '@/coreui/components/CFormCheck.vue'
import CFormSelect from '@/coreui/components/CFormSelect.vue'
import CBadge from '@/coreui/components/CBadge.vue'

const c = [
  'template',
  'CFocusTrap',
  'CButton',
  'CModal',
  'CModalHeader',
  'CModalTitle',
  'CModalBody',
  'CModalFooter',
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
  [
    'Focus on one of the buttons below, then activate a focus',
    'trap. When you deactivate the trap, notice where focus returns based on the restore-focus',
    'setting.'
  ],
  'This example shows how focus traps can be conditionally activated based on application',
  'state.',
  (fn, log, sr) => `const ${fn} = () => {
  logEvent('${log}')
  // Announce to screen readers
  setTimeout(() => {
    const announcement = document.createElement('div')
    announcement.setAttribute('aria-live', 'polite')
    announcement.setAttribute('aria-atomic', 'true')
    announcement.className = 'visually-hidden'
    announcement.textContent =${sr}
    document.body.appendChild(announcement)
    setTimeout(() => document.body.removeChild(announcement), 1000)
  }, 100)
}`,
  (list, body, vue = '', multi = false) => {
    const imp = multi ? `{\n  ${list.join(',\n  ')},\n}` : `{ ${list.join(', ')} }`
    return `<script setup>\n${vue ? `import { ${vue} } from 'vue'\n` : ''}import ${imp} from '@coreui/vue'\n\n${body}\n<\/script>`
  },
  (body, script) => `<${c[0]}>\n  <div>\n${body}\n  </div>\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n  div\n${body}\n</${c[0]}>\n\n${script}`
]

// example 1
const trapActive1 = ref(false)
const trapInputs = ['First input', 'Second input']

// example 2
const modalVisible = ref(false)
const modalFields = [
  { id: 'modal-input-1', label: 'First Field', ph: 'Enter text here' },
  { id: 'modal-input-2', label: 'Second Field', ph: 'Enter more text' }
]

// example 3
const closeDropdown = () => {
  console.log('Dropdown should close')
}

// example 4
const offcanvasVisible = ref(false)
const sidebarLinks = ['Dashboard', 'Users', 'Products', 'Settings']

// example 5
const trapActive5 = ref(false)
const focusFirstEnabled = ref(true)
const focusCards = [
  {
    title: 'Focus First Element',
    first: true,
    activeExpr: 'trapActive && focusFirstEnabled',
    flagExpr: 'focusFirstEnabled',
    desc: 'Container with tabindex="-1"',
    ph: 'First tabbable element'
  },
  {
    title: 'Focus Container',
    first: false,
    activeExpr: 'trapActive && !focusFirstEnabled',
    flagExpr: '!focusFirstEnabled',
    desc: 'Container receives focus first',
    ph: 'Input field'
  }
]

const activateTrap5 = (focusFirst) => {
  focusFirstEnabled.value = focusFirst
  trapActive5.value = true
}

const deactivateTrap5 = () => {
  trapActive5.value = false
}

// example 6
const trapActive6 = ref(false)
const restoreFocusEnabled = ref(true)
const lastEvent = ref('')
const restoreCards = [
  {
    title: 'With Restore Focus',
    restore: true,
    activeExpr: 'trapActive && restoreFocusEnabled',
    desc: 'Focus will return to the triggering button when deactivated.'
  },
  {
    title: 'Without Restore Focus',
    restore: false,
    activeExpr: 'trapActive && !restoreFocusEnabled',
    desc: 'Focus will not automatically return when deactivated.'
  }
]

const activateTrap6 = (restoreFocus) => {
  restoreFocusEnabled.value = restoreFocus
  trapActive6.value = true
  lastEvent.value = `Focus trap activated with restore-focus: ${restoreFocus}`
}

const deactivateTrap6 = () => {
  trapActive6.value = false
}

const onDeactivate6 = () => {
  lastEvent.value = `Focus trap deactivated with restore-focus: ${restoreFocusEnabled.value}`
}

// example 7
const trapActive7 = ref(false)
const eventLog = ref([])
const eventFields = [
  { id: 'username', label: 'Username', ph: 'Enter username', log: 'Username field focused' },
  { id: 'email', label: 'Email', type: 'email', ph: 'Enter email', log: 'Email field focused' }
]

const formData = reactive({
  username: '',
  email: '',
  subscribe: false
})

const logEvent = (message) => {
  const timestamp = new Date().toLocaleTimeString()
  eventLog.value.unshift({ timestamp, message })
  if (eventLog.value.length > 20) {
    eventLog.value = eventLog.value.slice(0, 20)
  }
}

const announce = (log, text) => {
  logEvent(log)
  setTimeout(() => {
    const announcement = document.createElement('div')
    announcement.setAttribute('aria-live', 'polite')
    announcement.setAttribute('aria-atomic', 'true')
    announcement.className = 'visually-hidden'
    announcement.textContent = text
    document.body.appendChild(announcement)
    setTimeout(() => document.body.removeChild(announcement), 1000)
  }, 100)
}

const onActivate = () =>
  announce('🟢 Focus trap activated', 'Focus trap is now active. Use Tab to navigate within this area.')

const onDeactivate7 = () =>
  announce('🔴 Focus trap deactivated', 'Focus trap has been deactivated. You can now navigate the entire page.')

const handleSubmit = () => {
  logEvent('📝 Form submitted with data: ' + JSON.stringify(formData))
  trapActive7.value = false
}

const handleCancel = () => {
  logEvent('❌ Form cancelled')
  trapActive7.value = false
}

const clearLog = () => {
  eventLog.value = []
  logEvent('🧹 Event log cleared')
}

// example 8
const userRole = ref('guest')
const isEditingMode = ref(false)
const isMobileView = ref(false)
const isHighContrastMode = ref(false)

const mainPanelTrapActive = computed(() => isEditingMode.value && userRole.value !== 'guest')
const sidebarTrapActive = computed(() => isMobileView.value)
const toolbarTrapActive = computed(() => isHighContrastMode.value || userRole.value === 'admin')

const roleOptions = [
  { val: 'guest', label: 'Guest' },
  { val: 'user', label: 'Authenticated User' },
  { val: 'admin', label: 'Administrator' }
]

const stateChecks = [
  { id: 'editing-mode', model: 'isEditingMode', ref: isEditingMode, label: 'Editing Mode' },
  { id: 'mobile-view', model: 'isMobileView', ref: isMobileView, label: 'Mobile View' },
  { id: 'high-contrast', model: 'isHighContrastMode', ref: isHighContrastMode, label: 'High Contrast Mode' }
]

const trapStatuses = [
  { label: 'Main Panel', expr: 'mainPanelTrapActive', val: mainPanelTrapActive },
  { label: 'Sidebar', expr: 'sidebarTrapActive', val: sidebarTrapActive },
  { label: 'Toolbar', expr: 'toolbarTrapActive', val: toolbarTrapActive }
]

const condNavLinks = [
  { label: 'Dashboard', active: true },
  { label: 'My Documents', role: 'user', dis: "userRole === 'guest'" },
  { label: 'Admin Panel', role: 'admin', dis: "userRole !== 'admin'" },
  { label: 'Settings' }
]

const updateTrapStates = () => {
  console.log('Focus trap states updated:', {
    mainPanel: mainPanelTrapActive.value,
    sidebar: sidebarTrapActive.value,
    toolbar: toolbarTrapActive.value
  })
}

const sc = [
  c[45]([c[2], c[1]], 'const trapActive = ref(false)', 'ref'),
  c[45]([c[2], ...c.slice(3, 10)], 'const modalVisible = ref(false)', 'ref', true),
  c[45](
    [c[2], ...c.slice(10, 16), c[9], c[1]],
    `const closeDropdown = () => {\n  // In a real implementation, you would close the dropdown here\n  console.log('Dropdown should close')\n}`,
    '',
    true
  ),
  c[45](
    [c[2], ...c.slice(16, 21), c[9], ...c.slice(21, 24)],
    'const offcanvasVisible = ref(false)',
    'ref',
    true
  ),
  c[45](
    [c[2], c[9], c[24], c[1]],
    `const trapActive = ref(false)\nconst focusFirstEnabled = ref(true)\n\nconst activateTrap = (focusFirst) => {\n  focusFirstEnabled.value = focusFirst\n  trapActive.value = true\n}\n\nconst deactivateTrap = () => {\n  trapActive.value = false\n}`,
    'ref'
  ),
  c[45](
    [c[2], c[9], c[1]],
    `const trapActive = ref(false)\nconst restoreFocusEnabled = ref(true)\nconst lastEvent = ref('')\n\nconst activateTrap = (restoreFocus) => {\n  restoreFocusEnabled.value = restoreFocus\n  trapActive.value = true\n  lastEvent.value = \`Focus trap activated with restore-focus: \${restoreFocus}\`\n}\n\nconst deactivateTrap = () => {\n  trapActive.value = false\n}\n\nconst onDeactivate = () => {\n  lastEvent.value = \`Focus trap deactivated with restore-focus: \${restoreFocusEnabled.value}\`\n}`,
    'ref'
  ),
  c[45](
    [c[2], c[9], c[8], c[25], c[1]],
    `const trapActive = ref(false)
const eventLog = ref([])

const formData = reactive({
  username: '',
  email: '',
  subscribe: false,
})

const logEvent = (message) => {
  const timestamp = new Date().toLocaleTimeString()
  eventLog.value.unshift({ timestamp, message })

  // Limit log to 20 entries
  if (eventLog.value.length > 20) {
    eventLog.value = eventLog.value.slice(0, 20)
  }
}

${c[44]('onActivate', '🟢 Focus trap activated', " 'Focus trap is now active. Use Tab to navigate within this area.'")}

${c[44]('onDeactivate', '🔴 Focus trap deactivated', "\n      'Focus trap has been deactivated. You can now navigate the entire page.'")}

const handleSubmit = () => {
  logEvent('📝 Form submitted with data: ' + JSON.stringify(formData))
  trapActive.value = false
}

const handleCancel = () => {
  logEvent('❌ Form cancelled')
  trapActive.value = false
}

const clearLog = () => {
  eventLog.value = []
  logEvent('🧹 Event log cleared')
}`,
    'ref, reactive'
  ),
  c[45](
    [c[2], c[9], c[24], c[8], c[26], c[25], c[27], c[21], c[22], c[23], c[1]],
    `const userRole = ref('guest')
const isEditingMode = ref(false)
const isMobileView = ref(false)
const isHighContrastMode = ref(false)

// Computed properties for conditional trap activation
const mainPanelTrapActive = computed(() => {
  // Activate main panel trap when in editing mode and user has permission
  return isEditingMode.value && userRole.value !== 'guest'
})

const sidebarTrapActive = computed(() => {
  // Activate sidebar trap in mobile view for better accessibility
  return isMobileView.value
})

const toolbarTrapActive = computed(() => {
  // Activate toolbar trap in high contrast mode or for admin users
  return isHighContrastMode.value || userRole.value === 'admin'
})

const updateTrapStates = () => {
  // This function is called when any state changes
  // In a real app, you might want to emit events or update global state
  console.log('Focus trap states updated:', {
    mainPanel: mainPanelTrapActive.value,
    sidebar: sidebarTrapActive.value,
    toolbar: toolbarTrapActive.value,
  })
}`,
    'ref, computed',
    true
  )
]

const s = Array(22).fill('')

for (const ph of trapInputs) {
  s[0] += `\n            <input type="text" class="form-control" placeholder="${ph}" />`
  s[1] += `\n            input.form-control(type="text" placeholder="${ph}")`
}

for (const f of modalFields) {
  s[2] += `\n        <div class="mb-3">\n          <${c[8]} for="${f.id}">${f.label}</${c[8]}>\n          <${c[9]} id="${f.id}" placeholder="${f.ph}" />\n        </div>`
  s[3] += `\n        div.mb-3\n          ${c[8]}(for="${f.id}") ${f.label}\n          ${c[9]}#${f.id}(placeholder="${f.ph}")`
}

for (let n = 1; n <= 3; n++) {
  s[4] += `\n            <${c[14]} href="#">Action ${n}</${c[14]}>`
  s[5] += `\n            ${c[14]}(href="#") Action ${n}`
}

for (const [idx, label] of sidebarLinks.entries()) {
  const act = idx === 0 ? ' active' : ''
  s[6] += `\n          <${c[22]}>\n            <${c[23]} href="#"${act}>${label}</${c[23]}>\n          </${c[22]}>`
  s[7] += `\n          ${c[22]}\n            ${c[23]}(href="#"${act}) ${label}`
}

for (const [idx, card] of focusCards.entries()) {
  s[8] += `${idx ? '\n\n' : ''}      <div class="col-md-6">
        <div class="card">
          <div class="card-header">
            <strong>${card.title} ({{ ${card.flagExpr} }})</strong>
          </div>
          <div class="card-body">
            <${c[1]} :active="${card.activeExpr}" :focus-first-element="${card.first}">
              <div class="border p-3" tabindex="-1">
                <p>${card.desc}</p>
                <div class="mb-2">
                  <${c[9]} placeholder="${card.ph}" />
                </div>
                <div class="mb-2">
                  <${c[24]} rows="2" placeholder="Textarea"></${c[24]}>
                </div>
                <${c[2]} color="success">Submit</${c[2]}>
              </div>
            </${c[1]}>
          </div>
        </div>
      </div>`
  s[9] += `\n      div.col-md-6
        div.card
          div.card-header
            strong ${card.title} ({{ ${card.flagExpr} }})
          div.card-body
            ${c[1]}(:active="${card.activeExpr}" :focus-first-element="${card.first}")
              div.border.p-3(tabindex="-1")
                p ${card.desc}
                div.mb-2
                  ${c[9]}(placeholder="${card.ph}")
                div.mb-2
                  ${c[24]}(rows="2" placeholder="Textarea")
                ${c[2]}(color="success") Submit`
}

for (const [idx, card] of restoreCards.entries()) {
  s[10] += `${idx ? '\n\n' : ''}      <div class="col-md-6">
        <div class="card">
          <div class="card-header">
            <strong>${card.title}</strong>
          </div>
          <div class="card-body">
            <${c[1]}
              :active="${card.activeExpr}"
              :restore-focus="${card.restore}"
              @deactivate="onDeactivate"
            >
              <div class="border p-3">
                <p>${card.desc}</p>
                <div class="mb-2">
                  <${c[9]} placeholder="Type here..." />
                </div>
                <div class="d-flex gap-2">
                  <${c[2]} color="success" size="sm">Save</${c[2]}>
                  <${c[2]} color="danger" size="sm" @click="deactivateTrap">Close</${c[2]}>
                </div>
              </div>
            </${c[1]}>
          </div>
        </div>
      </div>`
  s[11] += `\n      div.col-md-6
        div.card
          div.card-header
            strong ${card.title}
          div.card-body
            ${c[1]}(
              :active="${card.activeExpr}"
              :restore-focus="${card.restore}"
              @deactivate="onDeactivate"
            )
              div.border.p-3
                p ${card.desc}
                div.mb-2
                  ${c[9]}(placeholder="Type here...")
                div.d-flex.gap-2
                  ${c[2]}(color="success" size="sm") Save
                  ${c[2]}(color="danger" size="sm" @click="deactivateTrap") Close`
}

for (const f of eventFields) {
  const t = f.type ? `\n                    type="${f.type}"` : ''
  s[12] += `\n\n                <div class="mb-3">
                  <${c[8]} for="${f.id}">${f.label}</${c[8]}>
                  <${c[9]}
                    id="${f.id}"
                    v-model="formData.${f.id}"${t}
                    placeholder="${f.ph}"
                    @focus="logEvent('${f.log}')"
                  />
                </div>`
  s[13] += `\n                div.mb-3
                  ${c[8]}(for="${f.id}") ${f.label}
                  ${c[9]}#${f.id}(
                    v-model="formData.${f.id}"${t}
                    placeholder="${f.ph}"
                    @focus="logEvent('${f.log}')"
                  )`
}

for (const o of roleOptions) {
  s[14] += `\n                <option value="${o.val}">${o.label}</option>`
  s[15] += `\n                option(value="${o.val}") ${o.label}`
}

for (const chk of stateChecks) {
  s[16] += `\n\n            <div class="mb-3">
              <${c[25]}
                id="${chk.id}"
                v-model="${chk.model}"
                label="${chk.label}"
                @change="updateTrapStates"
              />
            </div>`
  s[17] += `\n            div.mb-3
              ${c[25]}#${chk.id}(
                v-model="${chk.model}"
                label="${chk.label}"
                @change="updateTrapStates"
              )`
}

for (const st of trapStatuses) {
  s[18] += `\n            <div class="mb-2">
              <${c[27]} :color="${st.expr} ? 'success' : 'secondary'">
                ${st.label}: {{ ${st.expr} ? 'Active' : 'Inactive' }}
              </${c[27]}>
            </div>`
  s[19] += `\n            div.mb-2
              ${c[27]}(:color="${st.expr} ? 'success' : 'secondary'") ${st.label}: {{ ${st.expr} ? 'Active' : 'Inactive' }}`
}

for (const item of condNavLinks) {
  const attr = item.active ? ' active' : item.dis ? ` :disabled="${item.dis}"` : ''
  const pad = item.dis ? ' ' : ''
  s[20] += `\n                  <${c[22]}>\n                    <${c[23]} href="#"${attr}>${pad}${item.label}${pad}</${c[23]}>\n                  </${c[22]}>`
  s[21] += `\n                  ${c[22]}\n                    ${c[23]}(href="#"${attr}) ${item.label}`
}

const ex = [
  [
    `    <${c[2]} color="primary" @click="trapActive = !trapActive">
      {{ trapActive ? 'Deactivate' : 'Activate' }} ${c[28]}
    </${c[2]}>

    <div class="mt-3 p-3 border rounded">
      <${c[1]} :active="trapActive">
        <div class="p-3 bg-light border rounded">
          <h5>${c[29]}</h5>
          <p>${c[30]}</p>
          <div class="d-flex gap-2">${s[0]}
            <${c[2]} color="secondary">Button</${c[2]}>
          </div>
        </div>
      </${c[1]}>
    </div>

    <div class="mt-3 p-3 border rounded">
      <h5>${c[31]}</h5>
      <p>${c[32]}</p>
      <input type="text" class="form-control mb-2" placeholder="Outside input" />
      <${c[2]} color="warning">Outside Button</${c[2]}>
    </div>`,
    `    ${c[2]}(color="primary" @click="trapActive = !trapActive") {{ trapActive ? 'Deactivate' : 'Activate' }} ${c[28]}
    div.mt-3.p-3.border.rounded
      ${c[1]}(:active="trapActive")
        div.p-3.bg-light.border.rounded
          h5 ${c[29]}
          p ${c[30]}
          div.d-flex.gap-2${s[1]}
            ${c[2]}(color="secondary") Button
    div.mt-3.p-3.border.rounded
      h5 ${c[31]}
      p ${c[32]}
      input.form-control.mb-2(type="text" placeholder="Outside input")
      ${c[2]}(color="warning") Outside Button`,
    0
  ],
  [
    `    <${c[2]} color="primary" @click="modalVisible = true"> ${c[33]} </${c[2]}>

    <${c[3]}
      :visible="modalVisible"
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
      @close="modalVisible = false"
    >
      <${c[4]}>
        <${c[5]} id="modal-title">${c[34]}</${c[5]}>
      </${c[4]}>
      <${c[6]}>
        <p id="modal-description">
          ${c[35]}
          ${c[36]}
        </p>${s[2]}
      </${c[6]}>
      <${c[7]}>
        <${c[2]} color="secondary" @click="modalVisible = false"> Close </${c[2]}>
        <${c[2]} color="primary"> Save Changes </${c[2]}>
      </${c[7]}>
    </${c[3]}>`,
    `    ${c[2]}(color="primary" @click="modalVisible = true") ${c[33]}
    ${c[3]}(
      :visible="modalVisible"
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
      @close="modalVisible = false"
    )
      ${c[4]}
        ${c[5]}#modal-title ${c[34]}
      ${c[6]}
        p#modal-description ${c[35]} ${c[36]}${s[3]}
      ${c[7]}
        ${c[2]}(color="secondary" @click="modalVisible = false") Close
        ${c[2]}(color="primary") Save Changes`,
    1
  ],
  [
    `    <${c[10]}>
      <${c[11]} color="primary"> Enhanced Dropdown with ${c[28]} </${c[11]}>
      <${c[12]}>
        <${c[1]} :active="true">
          <div>
            <${c[13]}>Search Options</${c[13]}>
            <div class="px-3 py-2">
              <${c[9]} size="sm" placeholder="Search items..." @keydown.escape="closeDropdown" />
            </div>
            <${c[15]} />${s[4]}
            <${c[15]} />
            <div class="px-3 py-2">
              <${c[2]} size="sm" color="primary" class="me-2">Apply</${c[2]}>
              <${c[2]} size="sm" color="secondary" @click="closeDropdown">Cancel</${c[2]}>
            </div>
          </div>
        </${c[1]}>
      </${c[12]}>
    </${c[10]}>`,
    `    ${c[10]}
      ${c[11]}(color="primary") Enhanced Dropdown with ${c[28]}
      ${c[12]}
        ${c[1]}(:active="true")
          div
            ${c[13]} Search Options
            div.px-3.py-2
              ${c[9]}(size="sm" placeholder="Search items..." @keydown.escape="closeDropdown")
            ${c[15]}${s[5]}
            ${c[15]}
            div.px-3.py-2
              ${c[2]}.me-2(size="sm" color="primary") Apply
              ${c[2]}(size="sm" color="secondary" @click="closeDropdown") Cancel`,
    2
  ],
  [
    `    <${c[2]} color="primary" @click="offcanvasVisible = true">
      Open Sidebar with ${c[28]}
    </${c[2]}>

    <${c[16]} placement="start" :visible="offcanvasVisible" @hide="offcanvasVisible = false">
      <${c[17]}>
        <${c[18]}>Navigation Sidebar</${c[18]}>
        <${c[20]} class="text-reset" @click="offcanvasVisible = false" />
      </${c[17]}>
      <${c[19]}>
        <p>
          ${c[37]}
          ${c[38]}
        </p>

        <div class="mb-3">
          <${c[9]} placeholder="Search navigation..." />
        </div>

        <${c[21]} variant="pills" orientation="vertical">${s[6]}
        </${c[21]}>

        <div class="mt-4">
          <${c[2]} color="primary" size="sm" class="me-2">Quick Action</${c[2]}>
          <${c[2]} color="secondary" variant="outline" size="sm">Help</${c[2]}>
        </div>
      </${c[19]}>
    </${c[16]}>`,
    `    ${c[2]}(color="primary" @click="offcanvasVisible = true") Open Sidebar with ${c[28]}
    ${c[16]}(placement="start" :visible="offcanvasVisible" @hide="offcanvasVisible = false")
      ${c[17]}
        ${c[18]} Navigation Sidebar
        ${c[20]}.text-reset(@click="offcanvasVisible = false")
      ${c[19]}
        p ${c[37]} ${c[38]}
        div.mb-3
          ${c[9]}(placeholder="Search navigation...")
        ${c[21]}(variant="pills" orientation="vertical")${s[7]}
        div.mt-4
          ${c[2]}.me-2(color="primary" size="sm") Quick Action
          ${c[2]}(color="secondary" variant="outline" size="sm") Help`,
    3
  ],
  [
    `    <div class="mb-3">
      <${c[2]} color="primary" class="me-2" @click="activateTrap(true)">
        Focus First Element
      </${c[2]}>
      <${c[2]} color="secondary" class="me-2" @click="activateTrap(false)">
        Focus Container
      </${c[2]}>
      <${c[2]} color="danger" @click="deactivateTrap"> Deactivate </${c[2]}>
    </div>

    <div class="alert alert-info">
      <strong>Instructions:</strong> ${c[39]}
      ${c[40]}
    </div>

    <div class="row">\n${s[8]}
    </div>`,
    `    div.mb-3
      ${c[2]}.me-2(color="primary" @click="activateTrap(true)") Focus First Element
      ${c[2]}.me-2(color="secondary" @click="activateTrap(false)") Focus Container
      ${c[2]}(color="danger" @click="deactivateTrap") Deactivate
    div.alert.alert-info
      strong Instructions:
      |  ${c[39]} ${c[40]}
    div.row${s[9]}`,
    4
  ],
  [
    `    <div class="mb-3">
      <p>
        <strong>Instructions:</strong> ${c[41].join('\n        ')}
      </p>
    </div>

    <div class="row mb-4">
      <div class="col">
        <${c[2]} id="trigger-btn-1" color="primary" class="me-2" @click="activateTrap(true)">
          Activate with Restore Focus
        </${c[2]}>
        <${c[2]} id="trigger-btn-2" color="secondary" class="me-2" @click="activateTrap(false)">
          Activate without Restore Focus
        </${c[2]}>
        <${c[2]} id="trigger-btn-3" color="info"> Another Focusable Button </${c[2]}>
      </div>
    </div>

    <div class="row">\n${s[10]}
    </div>

    <div v-if="lastEvent" class="alert alert-success mt-3">
      <strong>Last Event:</strong> {{ lastEvent }}
    </div>`,
    `    div.mb-3
      p
        strong Instructions:
        |  ${c[41].join(' ')}
    div.row.mb-4
      div.col
        ${c[2]}#trigger-btn-1.me-2(color="primary" @click="activateTrap(true)") Activate with Restore Focus
        ${c[2]}#trigger-btn-2.me-2(color="secondary" @click="activateTrap(false)") Activate without Restore Focus
        ${c[2]}#trigger-btn-3(color="info") Another Focusable Button
    div.row${s[11]}
    div.alert.alert-success.mt-3(v-if="lastEvent")
      strong Last Event:
      |  {{ lastEvent }}`,
    5
  ],
  [
    `    <div class="mb-3">
      <${c[2]} color="primary" class="me-2" @click="trapActive = !trapActive">
        {{ trapActive ? 'Deactivate' : 'Activate' }} ${c[28]}
      </${c[2]}>
      <${c[2]} color="secondary" @click="clearLog"> Clear Log </${c[2]}>
    </div>

    <div class="row">
      <div class="col-md-8">
        <div class="card">
          <div class="card-header">
            <strong>${c[28]} with Event Handling</strong>
          </div>
          <div class="card-body">
            <${c[1]}
              :active="trapActive"
              :restore-focus="true"
              @activate="onActivate"
              @deactivate="onDeactivate"
            >
              <div class="border p-3 bg-light">
                <h5>Interactive Content</h5>
                <p>This area demonstrates focus trap event handling.</p>${s[12]}

                <div class="mb-3">
                  <${c[25]}
                    id="subscribe"
                    v-model="formData.subscribe"
                    label="Subscribe to newsletter"
                    @change="logEvent('Checkbox toggled: ' + formData.subscribe)"
                  />
                </div>

                <div class="d-flex gap-2">
                  <${c[2]} color="success" @click="handleSubmit"> Submit </${c[2]}>
                  <${c[2]} color="secondary" @click="handleCancel"> Cancel </${c[2]}>
                </div>
              </div>
            </${c[1]}>
          </div>
        </div>
      </div>

      <div class="col-md-4">
        <div class="card">
          <div class="card-header">
            <strong>Event Log</strong>
          </div>
          <div class="card-body" style="height: 300px; overflow-y: auto">
            <div v-if="eventLog.length === 0" class="text-muted">No events logged yet.</div>
            <div
              v-for="(event, index) in eventLog"
              :key="index"
              class="small mb-1 p-2 border-bottom"
            >
              <strong>{{ event.timestamp }}:</strong> {{ event.message }}
            </div>
          </div>
        </div>
      </div>
    </div>`,
    `    div.mb-3
      ${c[2]}.me-2(color="primary" @click="trapActive = !trapActive") {{ trapActive ? 'Deactivate' : 'Activate' }} ${c[28]}
      ${c[2]}(color="secondary" @click="clearLog") Clear Log
    div.row
      div.col-md-8
        div.card
          div.card-header
            strong ${c[28]} with Event Handling
          div.card-body
            ${c[1]}(
              :active="trapActive"
              :restore-focus="true"
              @activate="onActivate"
              @deactivate="onDeactivate"
            )
              div.border.p-3.bg-light
                h5 Interactive Content
                p This area demonstrates focus trap event handling.${s[13]}
                div.mb-3
                  ${c[25]}#subscribe(
                    v-model="formData.subscribe"
                    label="Subscribe to newsletter"
                    @change="logEvent('Checkbox toggled: ' + formData.subscribe)"
                  )
                div.d-flex.gap-2
                  ${c[2]}(color="success" @click="handleSubmit") Submit
                  ${c[2]}(color="secondary" @click="handleCancel") Cancel
      div.col-md-4
        div.card
          div.card-header
            strong Event Log
          div.card-body(style="height: 300px; overflow-y: auto")
            div.text-muted(v-if="eventLog.length === 0") No events logged yet.
            div.small.mb-1.p-2.border-bottom(v-for="(event, index) in eventLog" :key="index")
              strong {{ event.timestamp }}:
              |  {{ event.message }}`,
    6
  ],
  [
    `    <div class="mb-4">
      <h5>Conditional ${c[28]} Demo</h5>
      <p class="text-muted">
        ${c[42]}
        ${c[43]}
      </p>
    </div>

    <div class="row mb-4">
      <div class="col-md-6">
        <div class="card">
          <div class="card-header">
            <strong>Application State</strong>
          </div>
          <div class="card-body">
            <div class="mb-3">
              <${c[8]}>User Role</${c[8]}>
              <${c[26]} v-model="userRole" @change="updateTrapStates">${s[14]}
              </${c[26]}>
            </div>${s[16]}
          </div>
        </div>
      </div>

      <div class="col-md-6">
        <div class="card">
          <div class="card-header">
            <strong>${c[28]} Status</strong>
          </div>
          <div class="card-body">${s[18]}
          </div>
        </div>
      </div>
    </div>

    <div class="row">
      <!-- Main Panel -->
      <div class="col-md-8">
        <div class="card">
          <div class="card-header d-flex justify-content-between align-items-center">
            <strong>Main Content Panel</strong>
            <small class="text-muted"> Trap Active: {{ mainPanelTrapActive }} </small>
          </div>
          <div class="card-body">
            <${c[1]} :active="mainPanelTrapActive">
              <div class="border p-3" :class="{ 'border-success': mainPanelTrapActive }">
                <h6>Content Editor</h6>
                <div class="mb-3">
                  <${c[9]} placeholder="Document title..." :disabled="!isEditingMode" />
                </div>
                <div class="mb-3">
                  <${c[24]}
                    rows="4"
                    placeholder="Document content..."
                    :disabled="!isEditingMode"
                  ></${c[24]}>
                </div>
                <div class="d-flex gap-2">
                  <${c[2]} color="primary" size="sm" :disabled="!isEditingMode"> Save </${c[2]}>
                  <${c[2]} color="secondary" size="sm" :disabled="!isEditingMode">
                    Preview
                  </${c[2]}>
                </div>
              </div>
            </${c[1]}>
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <div class="col-md-4">
        <div class="card mb-3">
          <div class="card-header d-flex justify-content-between align-items-center">
            <strong>Sidebar Navigation</strong>
            <small class="text-muted"> Trap Active: {{ sidebarTrapActive }} </small>
          </div>
          <div class="card-body">
            <${c[1]} :active="sidebarTrapActive">
              <div class="border p-2" :class="{ 'border-success': sidebarTrapActive }">
                <${c[21]} variant="pills" orientation="vertical">${s[20]}
                </${c[21]}>
              </div>
            </${c[1]}>
          </div>
        </div>

        <!-- Toolbar -->
        <div class="card">
          <div class="card-header d-flex justify-content-between align-items-center">
            <strong>Quick Actions</strong>
            <small class="text-muted"> Trap Active: {{ toolbarTrapActive }} </small>
          </div>
          <div class="card-body">
            <${c[1]} :active="toolbarTrapActive">
              <div class="border p-2" :class="{ 'border-success': toolbarTrapActive }">
                <div class="d-grid gap-2">
                  <${c[2]}
                    color="primary"
                    variant="outline"
                    size="sm"
                    :disabled="userRole === 'guest'"
                  >
                    New Document
                  </${c[2]}>
                  <${c[2]} color="secondary" variant="outline" size="sm"> Help </${c[2]}>
                  <${c[2]}
                    color="info"
                    variant="outline"
                    size="sm"
                    :disabled="userRole === 'guest'"
                  >
                    Keyboard Shortcuts
                  </${c[2]}>
                </div>
              </div>
            </${c[1]}>
          </div>
        </div>
      </div>
    </div>`,
    `    div.mb-4
      h5 Conditional ${c[28]} Demo
      p.text-muted ${c[42]} ${c[43]}
    div.row.mb-4
      div.col-md-6
        div.card
          div.card-header
            strong Application State
          div.card-body
            div.mb-3
              ${c[8]} User Role
              ${c[26]}(v-model="userRole" @change="updateTrapStates")${s[15]}${s[17]}
      div.col-md-6
        div.card
          div.card-header
            strong ${c[28]} Status
          div.card-body${s[19]}
    div.row
      // Main Panel
      div.col-md-8
        div.card
          div.card-header.d-flex.justify-content-between.align-items-center
            strong Main Content Panel
            small.text-muted Trap Active: {{ mainPanelTrapActive }}
          div.card-body
            ${c[1]}(:active="mainPanelTrapActive")
              div.border.p-3(:class="{ 'border-success': mainPanelTrapActive }")
                h6 Content Editor
                div.mb-3
                  ${c[9]}(placeholder="Document title..." :disabled="!isEditingMode")
                div.mb-3
                  ${c[24]}(rows="4" placeholder="Document content..." :disabled="!isEditingMode")
                div.d-flex.gap-2
                  ${c[2]}(color="primary" size="sm" :disabled="!isEditingMode") Save
                  ${c[2]}(color="secondary" size="sm" :disabled="!isEditingMode") Preview
      // Sidebar
      div.col-md-4
        div.card.mb-3
          div.card-header.d-flex.justify-content-between.align-items-center
            strong Sidebar Navigation
            small.text-muted Trap Active: {{ sidebarTrapActive }}
          div.card-body
            ${c[1]}(:active="sidebarTrapActive")
              div.border.p-2(:class="{ 'border-success': sidebarTrapActive }")
                ${c[21]}(variant="pills" orientation="vertical")${s[21]}
        // Toolbar
        div.card
          div.card-header.d-flex.justify-content-between.align-items-center
            strong Quick Actions
            small.text-muted Trap Active: {{ toolbarTrapActive }}
          div.card-body
            ${c[1]}(:active="toolbarTrapActive")
              div.border.p-2(:class="{ 'border-success': toolbarTrapActive }")
                div.d-grid.gap-2
                  ${c[2]}(color="primary" variant="outline" size="sm" :disabled="userRole === 'guest'") New Document
                  ${c[2]}(color="secondary" variant="outline" size="sm") Help
                  ${c[2]}(color="info" variant="outline" size="sm" :disabled="userRole === 'guest'") Keyboard Shortcuts`,
    7
  ]
].map(([h, p, i]) => [c[46](h, sc[i]), c[47](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    note: '元件本身不產生元素，只會把 default slot 的第一個節點當作焦點陷阱的容器（其餘節點不渲染），class、屬性與事件監聽會落在該節點上。',
    props: [
      {
        name: 'active',
        type: 'boolean',
        default: 'true',
        desc: '是否啟用焦點陷阱；啟用時 Tab 焦點會被限制在容器內，由 true 變為 false 時解除並（視 restoreFocus）還原焦點。'
      },
      {
        name: 'additionalContainer',
        type: 'object',
        desc: '額外的可聚焦容器，需傳入含 value 的 ref（元件讀取 additionalContainer.value 取得元素）；設定後 Tab 焦點可在主容器與此容器之間循環，焦點移到此容器內也不會被拉回。'
      },
      {
        name: 'focusFirstElement',
        type: 'boolean',
        default: 'false',
        desc: '啟用時是否將焦點移到容器內第一個可聚焦元素；未啟用或找不到可聚焦元素時，焦點移到容器本身。'
      },
      {
        name: 'restoreFocus',
        type: 'boolean',
        default: 'true',
        desc: '解除陷阱時是否把焦點還原到啟用前聚焦的元素（該元素仍在頁面中時）。'
      }
    ],
    events: [
      { name: 'activate', desc: '焦點陷阱啟用（焦點已移入容器）後觸發。' },
      { name: 'deactivate', desc: '焦點陷阱解除後觸發。' }
    ],
    exposed: [{ name: 'containerRef', type: 'Ref<HTMLElement | null>', desc: '焦點陷阱容器（default slot 第一個節點）的 DOM 元素 ref。' }]
  }
]
</script>
