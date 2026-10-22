<template>
  <h2 id="basic-usage">Basic Usage</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <div>
      <CButton color="primary" @click="trapActive1 = !trapActive1">
        {{ trapActive1 ? 'Deactivate' : 'Activate' }} Focus Trap
      </CButton>

      <div class="mt-3 p-3 border rounded">
        <CFocusTrap :active="trapActive1">
          <div class="p-3 bg-light border rounded">
            <h5>Focus Trapped Area</h5>
            <p>Tab and Shift+Tab will cycle within this area when active.</p>
            <div class="d-flex gap-2">
              <input type="text" class="form-control" placeholder="First input" />
              <input type="text" class="form-control" placeholder="Second input" />
              <CButton color="secondary">Button</CButton>
            </div>
          </div>
        </CFocusTrap>
      </div>

      <div class="mt-3 p-3 border rounded">
        <h5>Outside Trapped Area</h5>
        <p>These elements are not accessible via Tab when focus trap is active.</p>
        <input type="text" class="form-control mb-2" placeholder="Outside input" />
        <CButton color="warning">Outside Button</CButton>
      </div>
    </div>
  </TestDocCard>
  <h2 id="coreui-components-with-built-in-focus-trapping">CoreUI Components with Built-in Focus Trapping</h2>
  <h3 id="modal-dialog-with-cmodal">Modal Dialog with CModal</h3>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <div>
      <CButton color="primary" @click="modalVisible = true"> Open Modal with Focus Trap </CButton>

      <CModal
        :visible="modalVisible"
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
        @close="modalVisible = false"
      >
        <CModalHeader>
          <CModalTitle id="modal-title">Modal with Built-in Focus Trap</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <p id="modal-description">
            This modal includes built-in focus trapping. Try using Tab to navigate - focus will stay
            within this modal dialog.
          </p>
          <div class="mb-3">
            <CFormLabel for="modal-input-1">First Field</CFormLabel>
            <CFormInput id="modal-input-1" placeholder="Enter text here" />
          </div>
          <div class="mb-3">
            <CFormLabel for="modal-input-2">Second Field</CFormLabel>
            <CFormInput id="modal-input-2" placeholder="Enter more text" />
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
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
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
              <CDropdownItem href="#">Action 1</CDropdownItem>
              <CDropdownItem href="#">Action 2</CDropdownItem>
              <CDropdownItem href="#">Action 3</CDropdownItem>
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
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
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
          <p>
            This sidebar includes built-in focus trapping. Tab navigation will stay within this panel
            while it's open.
          </p>

          <div class="mb-3">
            <CFormInput placeholder="Search navigation..." />
          </div>

          <CNav variant="pills" orientation="vertical">
            <CNavItem>
              <CNavLink href="#" active>Dashboard</CNavLink>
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
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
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
        <strong>Instructions:</strong> Click one of the activation buttons above, then use Tab to see
        the difference in initial focus behavior.
      </div>

      <div class="row">
        <div class="col-md-6">
          <div class="card">
            <div class="card-header">
              <strong>Focus First Element ({{ focusFirstEnabled }})</strong>
            </div>
            <div class="card-body">
              <CFocusTrap :active="trapActive5 && focusFirstEnabled" :focus-first-element="true">
                <div class="border p-3" tabindex="-1">
                  <p>Container with tabindex="-1"</p>
                  <div class="mb-2">
                    <CFormInput placeholder="First tabbable element" />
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

        <div class="col-md-6">
          <div class="card">
            <div class="card-header">
              <strong>Focus Container ({{ !focusFirstEnabled }})</strong>
            </div>
            <div class="card-body">
              <CFocusTrap :active="trapActive5 && !focusFirstEnabled" :focus-first-element="false">
                <div class="border p-3" tabindex="-1">
                  <p>Container receives focus first</p>
                  <div class="mb-2">
                    <CFormInput placeholder="Input field" />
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
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <div>
      <div class="mb-3">
        <p>
          <strong>Instructions:</strong> Focus on one of the buttons below, then activate a focus
          trap. When you deactivate the trap, notice where focus returns based on the restore-focus
          setting.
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
        <div class="col-md-6">
          <div class="card">
            <div class="card-header">
              <strong>With Restore Focus</strong>
            </div>
            <div class="card-body">
              <CFocusTrap
                :active="trapActive6 && restoreFocusEnabled"
                :restore-focus="true"
                @deactivate="onDeactivate6"
              >
                <div class="border p-3">
                  <p>Focus will return to the triggering button when deactivated.</p>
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

        <div class="col-md-6">
          <div class="card">
            <div class="card-header">
              <strong>Without Restore Focus</strong>
            </div>
            <div class="card-body">
              <CFocusTrap
                :active="trapActive6 && !restoreFocusEnabled"
                :restore-focus="false"
                @deactivate="onDeactivate6"
              >
                <div class="border p-3">
                  <p>Focus will not automatically return when deactivated.</p>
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
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <div>
      <div class="mb-3">
        <CButton color="primary" class="me-2" @click="trapActive7 = !trapActive7">
          {{ trapActive7 ? 'Deactivate' : 'Activate' }} Focus Trap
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

                  <div class="mb-3">
                    <CFormLabel for="username">Username</CFormLabel>
                    <CFormInput
                      id="username"
                      v-model="formData.username"
                      placeholder="Enter username"
                      @focus="logEvent('Username field focused')"
                    />
                  </div>

                  <div class="mb-3">
                    <CFormLabel for="email">Email</CFormLabel>
                    <CFormInput
                      id="email"
                      v-model="formData.email"
                      type="email"
                      placeholder="Enter email"
                      @focus="logEvent('Email field focused')"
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
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <div>
      <div class="mb-4">
        <h5>Conditional Focus Trap Demo</h5>
        <p class="text-muted">
          This example shows how focus traps can be conditionally activated based on application
          state.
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
                <CFormLabel>User Role</CFormLabel>
                <CFormSelect v-model="userRole" @change="updateTrapStates">
                  <option value="guest">Guest</option>
                  <option value="user">Authenticated User</option>
                  <option value="admin">Administrator</option>
                </CFormSelect>
              </div>

              <div class="mb-3">
                <CFormCheck
                  id="editing-mode"
                  v-model="isEditingMode"
                  label="Editing Mode"
                  @change="updateTrapStates"
                />
              </div>

              <div class="mb-3">
                <CFormCheck
                  id="mobile-view"
                  v-model="isMobileView"
                  label="Mobile View"
                  @change="updateTrapStates"
                />
              </div>

              <div class="mb-3">
                <CFormCheck
                  id="high-contrast"
                  v-model="isHighContrastMode"
                  label="High Contrast Mode"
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
              <div class="mb-2">
                <CBadge :color="mainPanelTrapActive ? 'success' : 'secondary'">
                  Main Panel: {{ mainPanelTrapActive ? 'Active' : 'Inactive' }}
                </CBadge>
              </div>
              <div class="mb-2">
                <CBadge :color="sidebarTrapActive ? 'success' : 'secondary'">
                  Sidebar: {{ sidebarTrapActive ? 'Active' : 'Inactive' }}
                </CBadge>
              </div>
              <div class="mb-2">
                <CBadge :color="toolbarTrapActive ? 'success' : 'secondary'">
                  Toolbar: {{ toolbarTrapActive ? 'Active' : 'Inactive' }}
                </CBadge>
              </div>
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

        <!-- Sidebar -->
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
                    <CNavItem>
                      <CNavLink href="#" active>Dashboard</CNavLink>
                    </CNavItem>
                    <CNavItem>
                      <CNavLink href="#" :disabled="userRole === 'guest'"> My Documents </CNavLink>
                    </CNavItem>
                    <CNavItem>
                      <CNavLink href="#" :disabled="userRole !== 'admin'"> Admin Panel </CNavLink>
                    </CNavItem>
                    <CNavItem>
                      <CNavLink href="#">Settings</CNavLink>
                    </CNavItem>
                  </CNav>
                </div>
              </CFocusTrap>
            </div>
          </div>

          <!-- Toolbar -->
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

// example 1 (renamed: trapActive->trapActive1)
const trapActive1 = ref(false)

// example 2
const modalVisible = ref(false)

// example 3
const closeDropdown = () => {
  // In a real implementation, you would close the dropdown here
  console.log('Dropdown should close')
}

// example 4
const offcanvasVisible = ref(false)

// example 5 (renamed: trapActive->trapActive5, activateTrap->activateTrap5, deactivateTrap->deactivateTrap5)
const trapActive5 = ref(false)
const focusFirstEnabled = ref(true)

const activateTrap5 = (focusFirst) => {
  focusFirstEnabled.value = focusFirst
  trapActive5.value = true
}

const deactivateTrap5 = () => {
  trapActive5.value = false
}

// example 6 (renamed: trapActive->trapActive6, activateTrap->activateTrap6, deactivateTrap->deactivateTrap6, onDeactivate->onDeactivate6)
const trapActive6 = ref(false)
const restoreFocusEnabled = ref(true)
const lastEvent = ref('')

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

// example 7 (renamed: trapActive->trapActive7, onDeactivate->onDeactivate7)
const trapActive7 = ref(false)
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

const onActivate = () => {
  logEvent('🟢 Focus trap activated')
  // Announce to screen readers
  setTimeout(() => {
    const announcement = document.createElement('div')
    announcement.setAttribute('aria-live', 'polite')
    announcement.setAttribute('aria-atomic', 'true')
    announcement.className = 'visually-hidden'
    announcement.textContent = 'Focus trap is now active. Use Tab to navigate within this area.'
    document.body.appendChild(announcement)
    setTimeout(() => document.body.removeChild(announcement), 1000)
  }, 100)
}

const onDeactivate7 = () => {
  logEvent('🔴 Focus trap deactivated')
  // Announce to screen readers
  setTimeout(() => {
    const announcement = document.createElement('div')
    announcement.setAttribute('aria-live', 'polite')
    announcement.setAttribute('aria-atomic', 'true')
    announcement.className = 'visually-hidden'
    announcement.textContent =
      'Focus trap has been deactivated. You can now navigate the entire page.'
    document.body.appendChild(announcement)
    setTimeout(() => document.body.removeChild(announcement), 1000)
  }, 100)
}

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
}

// ---- example code: generated verbatim from doc/focus-trap.md; do not edit by hand ----
const example1Code = `<template>
  <div>
    <CButton color="primary" @click="trapActive = !trapActive">
      {{ trapActive ? 'Deactivate' : 'Activate' }} Focus Trap
    </CButton>

    <div class="mt-3 p-3 border rounded">
      <CFocusTrap :active="trapActive">
        <div class="p-3 bg-light border rounded">
          <h5>Focus Trapped Area</h5>
          <p>Tab and Shift+Tab will cycle within this area when active.</p>
          <div class="d-flex gap-2">
            <input type="text" class="form-control" placeholder="First input" />
            <input type="text" class="form-control" placeholder="Second input" />
            <CButton color="secondary">Button</CButton>
          </div>
        </div>
      </CFocusTrap>
    </div>

    <div class="mt-3 p-3 border rounded">
      <h5>Outside Trapped Area</h5>
      <p>These elements are not accessible via Tab when focus trap is active.</p>
      <input type="text" class="form-control mb-2" placeholder="Outside input" />
      <CButton color="warning">Outside Button</CButton>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { CButton, CFocusTrap } from '@coreui/vue'

const trapActive = ref(false)
<\/script>`

const example1PugCode = `<template lang="pug">
  div
    CButton(color="primary" @click="trapActive = !trapActive") {{ trapActive ? 'Deactivate' : 'Activate' }} Focus Trap
    div.mt-3.p-3.border.rounded
      CFocusTrap(:active="trapActive")
        div.p-3.bg-light.border.rounded
          h5 Focus Trapped Area
          p Tab and Shift+Tab will cycle within this area when active.
          div.d-flex.gap-2
            input.form-control(type="text" placeholder="First input")
            input.form-control(type="text" placeholder="Second input")
            CButton(color="secondary") Button
    div.mt-3.p-3.border.rounded
      h5 Outside Trapped Area
      p These elements are not accessible via Tab when focus trap is active.
      input.form-control.mb-2(type="text" placeholder="Outside input")
      CButton(color="warning") Outside Button
</template>

<script setup>
import { ref } from 'vue'
import { CButton, CFocusTrap } from '@coreui/vue'

const trapActive = ref(false)
<\/script>`

const example2Code = `<template>
  <div>
    <CButton color="primary" @click="modalVisible = true"> Open Modal with Focus Trap </CButton>

    <CModal
      :visible="modalVisible"
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
      @close="modalVisible = false"
    >
      <CModalHeader>
        <CModalTitle id="modal-title">Modal with Built-in Focus Trap</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <p id="modal-description">
          This modal includes built-in focus trapping. Try using Tab to navigate - focus will stay
          within this modal dialog.
        </p>
        <div class="mb-3">
          <CFormLabel for="modal-input-1">First Field</CFormLabel>
          <CFormInput id="modal-input-1" placeholder="Enter text here" />
        </div>
        <div class="mb-3">
          <CFormLabel for="modal-input-2">Second Field</CFormLabel>
          <CFormInput id="modal-input-2" placeholder="Enter more text" />
        </div>
      </CModalBody>
      <CModalFooter>
        <CButton color="secondary" @click="modalVisible = false"> Close </CButton>
        <CButton color="primary"> Save Changes </CButton>
      </CModalFooter>
    </CModal>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import {
  CButton,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CFormLabel,
  CFormInput,
} from '@coreui/vue'

const modalVisible = ref(false)
<\/script>`

const example2PugCode = `<template lang="pug">
  div
    CButton(color="primary" @click="modalVisible = true") Open Modal with Focus Trap
    CModal(
      :visible="modalVisible"
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
      @close="modalVisible = false"
    )
      CModalHeader
        CModalTitle#modal-title Modal with Built-in Focus Trap
      CModalBody
        p#modal-description
          | This modal includes built-in focus trapping. Try using Tab to navigate - focus will stay within this modal dialog.
        div.mb-3
          CFormLabel(for="modal-input-1") First Field
          CFormInput#modal-input-1(placeholder="Enter text here")
        div.mb-3
          CFormLabel(for="modal-input-2") Second Field
          CFormInput#modal-input-2(placeholder="Enter more text")
      CModalFooter
        CButton(color="secondary" @click="modalVisible = false") Close
        CButton(color="primary") Save Changes
</template>

<script setup>
import { ref } from 'vue'
import {
  CButton,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CFormLabel,
  CFormInput,
} from '@coreui/vue'

const modalVisible = ref(false)
<\/script>`

const example3Code = `<template>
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
            <CDropdownItem href="#">Action 1</CDropdownItem>
            <CDropdownItem href="#">Action 2</CDropdownItem>
            <CDropdownItem href="#">Action 3</CDropdownItem>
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
</template>

<script setup>
import {
  CButton,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownHeader,
  CDropdownItem,
  CDropdownDivider,
  CFormInput,
  CFocusTrap,
} from '@coreui/vue'

const closeDropdown = () => {
  // In a real implementation, you would close the dropdown here
  console.log('Dropdown should close')
}
<\/script>`

const example3PugCode = `<template lang="pug">
  div
    CDropdown
      CDropdownToggle(color="primary") Enhanced Dropdown with Focus Trap
      CDropdownMenu
        CFocusTrap(:active="true")
          div
            CDropdownHeader Search Options
            div.px-3.py-2
              CFormInput(size="sm" placeholder="Search items..." @keydown.escape="closeDropdown")
            CDropdownDivider
            CDropdownItem(href="#") Action 1
            CDropdownItem(href="#") Action 2
            CDropdownItem(href="#") Action 3
            CDropdownDivider
            div.px-3.py-2
              CButton.me-2(size="sm" color="primary") Apply
              CButton(size="sm" color="secondary" @click="closeDropdown") Cancel
</template>

<script setup>
import {
  CButton,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownHeader,
  CDropdownItem,
  CDropdownDivider,
  CFormInput,
  CFocusTrap,
} from '@coreui/vue'

const closeDropdown = () => {
  // In a real implementation, you would close the dropdown here
  console.log('Dropdown should close')
}
<\/script>`

const example4Code = `<template>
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
        <p>
          This sidebar includes built-in focus trapping. Tab navigation will stay within this panel
          while it's open.
        </p>

        <div class="mb-3">
          <CFormInput placeholder="Search navigation..." />
        </div>

        <CNav variant="pills" orientation="vertical">
          <CNavItem>
            <CNavLink href="#" active>Dashboard</CNavLink>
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

        <div class="mt-4">
          <CButton color="primary" size="sm" class="me-2">Quick Action</CButton>
          <CButton color="secondary" variant="outline" size="sm">Help</CButton>
        </div>
      </COffcanvasBody>
    </COffcanvas>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import {
  CButton,
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  COffcanvasBody,
  CCloseButton,
  CFormInput,
  CNav,
  CNavItem,
  CNavLink,
} from '@coreui/vue'

const offcanvasVisible = ref(false)
<\/script>`

const example4PugCode = `<template lang="pug">
  div
    CButton(color="primary" @click="offcanvasVisible = true") Open Sidebar with Focus Trap
    COffcanvas(placement="start" :visible="offcanvasVisible" @hide="offcanvasVisible = false")
      COffcanvasHeader
        COffcanvasTitle Navigation Sidebar
        CCloseButton.text-reset(@click="offcanvasVisible = false")
      COffcanvasBody
        p This sidebar includes built-in focus trapping. Tab navigation will stay within this panel while it's open.
        div.mb-3
          CFormInput(placeholder="Search navigation...")
        CNav(variant="pills" orientation="vertical")
          CNavItem
            CNavLink(href="#" active) Dashboard
          CNavItem
            CNavLink(href="#") Users
          CNavItem
            CNavLink(href="#") Products
          CNavItem
            CNavLink(href="#") Settings
        div.mt-4
          CButton.me-2(color="primary" size="sm") Quick Action
          CButton(color="secondary" variant="outline" size="sm") Help
</template>

<script setup>
import { ref } from 'vue'
import {
  CButton,
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  COffcanvasBody,
  CCloseButton,
  CFormInput,
  CNav,
  CNavItem,
  CNavLink,
} from '@coreui/vue'

const offcanvasVisible = ref(false)
<\/script>`

const example5Code = `<template>
  <div>
    <div class="mb-3">
      <CButton color="primary" class="me-2" @click="activateTrap(true)">
        Focus First Element
      </CButton>
      <CButton color="secondary" class="me-2" @click="activateTrap(false)">
        Focus Container
      </CButton>
      <CButton color="danger" @click="deactivateTrap"> Deactivate </CButton>
    </div>

    <div class="alert alert-info">
      <strong>Instructions:</strong> Click one of the activation buttons above, then use Tab to see
      the difference in initial focus behavior.
    </div>

    <div class="row">
      <div class="col-md-6">
        <div class="card">
          <div class="card-header">
            <strong>Focus First Element ({{ focusFirstEnabled }})</strong>
          </div>
          <div class="card-body">
            <CFocusTrap :active="trapActive && focusFirstEnabled" :focus-first-element="true">
              <div class="border p-3" tabindex="-1">
                <p>Container with tabindex="-1"</p>
                <div class="mb-2">
                  <CFormInput placeholder="First tabbable element" />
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

      <div class="col-md-6">
        <div class="card">
          <div class="card-header">
            <strong>Focus Container ({{ !focusFirstEnabled }})</strong>
          </div>
          <div class="card-body">
            <CFocusTrap :active="trapActive && !focusFirstEnabled" :focus-first-element="false">
              <div class="border p-3" tabindex="-1">
                <p>Container receives focus first</p>
                <div class="mb-2">
                  <CFormInput placeholder="Input field" />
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
</template>

<script setup>
import { ref } from 'vue'
import { CButton, CFormInput, CFormTextarea, CFocusTrap } from '@coreui/vue'

const trapActive = ref(false)
const focusFirstEnabled = ref(true)

const activateTrap = (focusFirst) => {
  focusFirstEnabled.value = focusFirst
  trapActive.value = true
}

const deactivateTrap = () => {
  trapActive.value = false
}
<\/script>`

const example5PugCode = `<template lang="pug">
  div
    div.mb-3
      CButton.me-2(color="primary" @click="activateTrap(true)") Focus First Element
      CButton.me-2(color="secondary" @click="activateTrap(false)") Focus Container
      CButton(color="danger" @click="deactivateTrap") Deactivate
    div.alert.alert-info
      strong Instructions:
      |  Click one of the activation buttons above, then use Tab to see the difference in initial focus behavior.
    div.row
      div.col-md-6
        div.card
          div.card-header
            strong Focus First Element ({{ focusFirstEnabled }})
          div.card-body
            CFocusTrap(:active="trapActive && focusFirstEnabled" :focus-first-element="true")
              div.border.p-3(tabindex="-1")
                p Container with tabindex="-1"
                div.mb-2
                  CFormInput(placeholder="First tabbable element")
                div.mb-2
                  CFormTextarea(rows="2" placeholder="Textarea")
                CButton(color="success") Submit
      div.col-md-6
        div.card
          div.card-header
            strong Focus Container ({{ !focusFirstEnabled }})
          div.card-body
            CFocusTrap(:active="trapActive && !focusFirstEnabled" :focus-first-element="false")
              div.border.p-3(tabindex="-1")
                p Container receives focus first
                div.mb-2
                  CFormInput(placeholder="Input field")
                div.mb-2
                  CFormTextarea(rows="2" placeholder="Textarea")
                CButton(color="success") Submit
</template>

<script setup>
import { ref } from 'vue'
import { CButton, CFormInput, CFormTextarea, CFocusTrap } from '@coreui/vue'

const trapActive = ref(false)
const focusFirstEnabled = ref(true)

const activateTrap = (focusFirst) => {
  focusFirstEnabled.value = focusFirst
  trapActive.value = true
}

const deactivateTrap = () => {
  trapActive.value = false
}
<\/script>`

const example6Code = `<template>
  <div>
    <div class="mb-3">
      <p>
        <strong>Instructions:</strong> Focus on one of the buttons below, then activate a focus
        trap. When you deactivate the trap, notice where focus returns based on the restore-focus
        setting.
      </p>
    </div>

    <div class="row mb-4">
      <div class="col">
        <CButton id="trigger-btn-1" color="primary" class="me-2" @click="activateTrap(true)">
          Activate with Restore Focus
        </CButton>
        <CButton id="trigger-btn-2" color="secondary" class="me-2" @click="activateTrap(false)">
          Activate without Restore Focus
        </CButton>
        <CButton id="trigger-btn-3" color="info"> Another Focusable Button </CButton>
      </div>
    </div>

    <div class="row">
      <div class="col-md-6">
        <div class="card">
          <div class="card-header">
            <strong>With Restore Focus</strong>
          </div>
          <div class="card-body">
            <CFocusTrap
              :active="trapActive && restoreFocusEnabled"
              :restore-focus="true"
              @deactivate="onDeactivate"
            >
              <div class="border p-3">
                <p>Focus will return to the triggering button when deactivated.</p>
                <div class="mb-2">
                  <CFormInput placeholder="Type here..." />
                </div>
                <div class="d-flex gap-2">
                  <CButton color="success" size="sm">Save</CButton>
                  <CButton color="danger" size="sm" @click="deactivateTrap">Close</CButton>
                </div>
              </div>
            </CFocusTrap>
          </div>
        </div>
      </div>

      <div class="col-md-6">
        <div class="card">
          <div class="card-header">
            <strong>Without Restore Focus</strong>
          </div>
          <div class="card-body">
            <CFocusTrap
              :active="trapActive && !restoreFocusEnabled"
              :restore-focus="false"
              @deactivate="onDeactivate"
            >
              <div class="border p-3">
                <p>Focus will not automatically return when deactivated.</p>
                <div class="mb-2">
                  <CFormInput placeholder="Type here..." />
                </div>
                <div class="d-flex gap-2">
                  <CButton color="success" size="sm">Save</CButton>
                  <CButton color="danger" size="sm" @click="deactivateTrap">Close</CButton>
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
</template>

<script setup>
import { ref } from 'vue'
import { CButton, CFormInput, CFocusTrap } from '@coreui/vue'

const trapActive = ref(false)
const restoreFocusEnabled = ref(true)
const lastEvent = ref('')

const activateTrap = (restoreFocus) => {
  restoreFocusEnabled.value = restoreFocus
  trapActive.value = true
  lastEvent.value = \`Focus trap activated with restore-focus: \${restoreFocus}\`
}

const deactivateTrap = () => {
  trapActive.value = false
}

const onDeactivate = () => {
  lastEvent.value = \`Focus trap deactivated with restore-focus: \${restoreFocusEnabled.value}\`
}
<\/script>`

const example6PugCode = `<template lang="pug">
  div
    div.mb-3
      p
        strong Instructions:
        |  Focus on one of the buttons below, then activate a focus trap. When you deactivate the trap, notice where focus returns based on the restore-focus setting.
    div.row.mb-4
      div.col
        CButton#trigger-btn-1.me-2(color="primary" @click="activateTrap(true)") Activate with Restore Focus
        CButton#trigger-btn-2.me-2(color="secondary" @click="activateTrap(false)") Activate without Restore Focus
        CButton#trigger-btn-3(color="info") Another Focusable Button
    div.row
      div.col-md-6
        div.card
          div.card-header
            strong With Restore Focus
          div.card-body
            CFocusTrap(
              :active="trapActive && restoreFocusEnabled"
              :restore-focus="true"
              @deactivate="onDeactivate"
            )
              div.border.p-3
                p Focus will return to the triggering button when deactivated.
                div.mb-2
                  CFormInput(placeholder="Type here...")
                div.d-flex.gap-2
                  CButton(color="success" size="sm") Save
                  CButton(color="danger" size="sm" @click="deactivateTrap") Close
      div.col-md-6
        div.card
          div.card-header
            strong Without Restore Focus
          div.card-body
            CFocusTrap(
              :active="trapActive && !restoreFocusEnabled"
              :restore-focus="false"
              @deactivate="onDeactivate"
            )
              div.border.p-3
                p Focus will not automatically return when deactivated.
                div.mb-2
                  CFormInput(placeholder="Type here...")
                div.d-flex.gap-2
                  CButton(color="success" size="sm") Save
                  CButton(color="danger" size="sm" @click="deactivateTrap") Close
    div.alert.alert-success.mt-3(v-if="lastEvent")
      strong Last Event:
      |  {{ lastEvent }}
</template>

<script setup>
import { ref } from 'vue'
import { CButton, CFormInput, CFocusTrap } from '@coreui/vue'

const trapActive = ref(false)
const restoreFocusEnabled = ref(true)
const lastEvent = ref('')

const activateTrap = (restoreFocus) => {
  restoreFocusEnabled.value = restoreFocus
  trapActive.value = true
  lastEvent.value = \`Focus trap activated with restore-focus: \${restoreFocus}\`
}

const deactivateTrap = () => {
  trapActive.value = false
}

const onDeactivate = () => {
  lastEvent.value = \`Focus trap deactivated with restore-focus: \${restoreFocusEnabled.value}\`
}
<\/script>`

const example7Code = `<template>
  <div>
    <div class="mb-3">
      <CButton color="primary" class="me-2" @click="trapActive = !trapActive">
        {{ trapActive ? 'Deactivate' : 'Activate' }} Focus Trap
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
              :active="trapActive"
              :restore-focus="true"
              @activate="onActivate"
              @deactivate="onDeactivate"
            >
              <div class="border p-3 bg-light">
                <h5>Interactive Content</h5>
                <p>This area demonstrates focus trap event handling.</p>

                <div class="mb-3">
                  <CFormLabel for="username">Username</CFormLabel>
                  <CFormInput
                    id="username"
                    v-model="formData.username"
                    placeholder="Enter username"
                    @focus="logEvent('Username field focused')"
                  />
                </div>

                <div class="mb-3">
                  <CFormLabel for="email">Email</CFormLabel>
                  <CFormInput
                    id="email"
                    v-model="formData.email"
                    type="email"
                    placeholder="Enter email"
                    @focus="logEvent('Email field focused')"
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
</template>

<script setup>
import { ref, reactive } from 'vue'
import { CButton, CFormInput, CFormLabel, CFormCheck, CFocusTrap } from '@coreui/vue'

const trapActive = ref(false)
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

const onActivate = () => {
  logEvent('🟢 Focus trap activated')
  // Announce to screen readers
  setTimeout(() => {
    const announcement = document.createElement('div')
    announcement.setAttribute('aria-live', 'polite')
    announcement.setAttribute('aria-atomic', 'true')
    announcement.className = 'visually-hidden'
    announcement.textContent = 'Focus trap is now active. Use Tab to navigate within this area.'
    document.body.appendChild(announcement)
    setTimeout(() => document.body.removeChild(announcement), 1000)
  }, 100)
}

const onDeactivate = () => {
  logEvent('🔴 Focus trap deactivated')
  // Announce to screen readers
  setTimeout(() => {
    const announcement = document.createElement('div')
    announcement.setAttribute('aria-live', 'polite')
    announcement.setAttribute('aria-atomic', 'true')
    announcement.className = 'visually-hidden'
    announcement.textContent =
      'Focus trap has been deactivated. You can now navigate the entire page.'
    document.body.appendChild(announcement)
    setTimeout(() => document.body.removeChild(announcement), 1000)
  }, 100)
}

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
}
<\/script>`

const example7PugCode = `<template lang="pug">
  div
    div.mb-3
      CButton.me-2(color="primary" @click="trapActive = !trapActive") {{ trapActive ? 'Deactivate' : 'Activate' }} Focus Trap
      CButton(color="secondary" @click="clearLog") Clear Log
    div.row
      div.col-md-8
        div.card
          div.card-header
            strong Focus Trap with Event Handling
          div.card-body
            CFocusTrap(
              :active="trapActive"
              :restore-focus="true"
              @activate="onActivate"
              @deactivate="onDeactivate"
            )
              div.border.p-3.bg-light
                h5 Interactive Content
                p This area demonstrates focus trap event handling.
                div.mb-3
                  CFormLabel(for="username") Username
                  CFormInput#username(
                    v-model="formData.username"
                    placeholder="Enter username"
                    @focus="logEvent('Username field focused')"
                  )
                div.mb-3
                  CFormLabel(for="email") Email
                  CFormInput#email(
                    v-model="formData.email"
                    type="email"
                    placeholder="Enter email"
                    @focus="logEvent('Email field focused')"
                  )
                div.mb-3
                  CFormCheck#subscribe(
                    v-model="formData.subscribe"
                    label="Subscribe to newsletter"
                    @change="logEvent('Checkbox toggled: ' + formData.subscribe)"
                  )
                div.d-flex.gap-2
                  CButton(color="success" @click="handleSubmit") Submit
                  CButton(color="secondary" @click="handleCancel") Cancel
      div.col-md-4
        div.card
          div.card-header
            strong Event Log
          div.card-body(style="height: 300px; overflow-y: auto")
            div.text-muted(v-if="eventLog.length === 0") No events logged yet.
            div.small.mb-1.p-2.border-bottom(v-for="(event, index) in eventLog" :key="index")
              strong {{ event.timestamp }}:
              |  {{ event.message }}
</template>

<script setup>
import { ref, reactive } from 'vue'
import { CButton, CFormInput, CFormLabel, CFormCheck, CFocusTrap } from '@coreui/vue'

const trapActive = ref(false)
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

const onActivate = () => {
  logEvent('🟢 Focus trap activated')
  // Announce to screen readers
  setTimeout(() => {
    const announcement = document.createElement('div')
    announcement.setAttribute('aria-live', 'polite')
    announcement.setAttribute('aria-atomic', 'true')
    announcement.className = 'visually-hidden'
    announcement.textContent = 'Focus trap is now active. Use Tab to navigate within this area.'
    document.body.appendChild(announcement)
    setTimeout(() => document.body.removeChild(announcement), 1000)
  }, 100)
}

const onDeactivate = () => {
  logEvent('🔴 Focus trap deactivated')
  // Announce to screen readers
  setTimeout(() => {
    const announcement = document.createElement('div')
    announcement.setAttribute('aria-live', 'polite')
    announcement.setAttribute('aria-atomic', 'true')
    announcement.className = 'visually-hidden'
    announcement.textContent =
      'Focus trap has been deactivated. You can now navigate the entire page.'
    document.body.appendChild(announcement)
    setTimeout(() => document.body.removeChild(announcement), 1000)
  }, 100)
}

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
}
<\/script>`

const example8Code = `<template>
  <div>
    <div class="mb-4">
      <h5>Conditional Focus Trap Demo</h5>
      <p class="text-muted">
        This example shows how focus traps can be conditionally activated based on application
        state.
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
              <CFormLabel>User Role</CFormLabel>
              <CFormSelect v-model="userRole" @change="updateTrapStates">
                <option value="guest">Guest</option>
                <option value="user">Authenticated User</option>
                <option value="admin">Administrator</option>
              </CFormSelect>
            </div>

            <div class="mb-3">
              <CFormCheck
                id="editing-mode"
                v-model="isEditingMode"
                label="Editing Mode"
                @change="updateTrapStates"
              />
            </div>

            <div class="mb-3">
              <CFormCheck
                id="mobile-view"
                v-model="isMobileView"
                label="Mobile View"
                @change="updateTrapStates"
              />
            </div>

            <div class="mb-3">
              <CFormCheck
                id="high-contrast"
                v-model="isHighContrastMode"
                label="High Contrast Mode"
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
            <div class="mb-2">
              <CBadge :color="mainPanelTrapActive ? 'success' : 'secondary'">
                Main Panel: {{ mainPanelTrapActive ? 'Active' : 'Inactive' }}
              </CBadge>
            </div>
            <div class="mb-2">
              <CBadge :color="sidebarTrapActive ? 'success' : 'secondary'">
                Sidebar: {{ sidebarTrapActive ? 'Active' : 'Inactive' }}
              </CBadge>
            </div>
            <div class="mb-2">
              <CBadge :color="toolbarTrapActive ? 'success' : 'secondary'">
                Toolbar: {{ toolbarTrapActive ? 'Active' : 'Inactive' }}
              </CBadge>
            </div>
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

      <!-- Sidebar -->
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
                  <CNavItem>
                    <CNavLink href="#" active>Dashboard</CNavLink>
                  </CNavItem>
                  <CNavItem>
                    <CNavLink href="#" :disabled="userRole === 'guest'"> My Documents </CNavLink>
                  </CNavItem>
                  <CNavItem>
                    <CNavLink href="#" :disabled="userRole !== 'admin'"> Admin Panel </CNavLink>
                  </CNavItem>
                  <CNavItem>
                    <CNavLink href="#">Settings</CNavLink>
                  </CNavItem>
                </CNav>
              </div>
            </CFocusTrap>
          </div>
        </div>

        <!-- Toolbar -->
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
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  CButton,
  CFormInput,
  CFormTextarea,
  CFormLabel,
  CFormSelect,
  CFormCheck,
  CBadge,
  CNav,
  CNavItem,
  CNavLink,
  CFocusTrap,
} from '@coreui/vue'

const userRole = ref('guest')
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
}
<\/script>`

const example8PugCode = `<template lang="pug">
  div
    div.mb-4
      h5 Conditional Focus Trap Demo
      p.text-muted This example shows how focus traps can be conditionally activated based on application state.
    div.row.mb-4
      div.col-md-6
        div.card
          div.card-header
            strong Application State
          div.card-body
            div.mb-3
              CFormLabel User Role
              CFormSelect(v-model="userRole" @change="updateTrapStates")
                option(value="guest") Guest
                option(value="user") Authenticated User
                option(value="admin") Administrator
            div.mb-3
              CFormCheck#editing-mode(
                v-model="isEditingMode"
                label="Editing Mode"
                @change="updateTrapStates"
              )
            div.mb-3
              CFormCheck#mobile-view(
                v-model="isMobileView"
                label="Mobile View"
                @change="updateTrapStates"
              )
            div.mb-3
              CFormCheck#high-contrast(
                v-model="isHighContrastMode"
                label="High Contrast Mode"
                @change="updateTrapStates"
              )
      div.col-md-6
        div.card
          div.card-header
            strong Focus Trap Status
          div.card-body
            div.mb-2
              CBadge(:color="mainPanelTrapActive ? 'success' : 'secondary'")
                | Main Panel: {{ mainPanelTrapActive ? 'Active' : 'Inactive' }}
            div.mb-2
              CBadge(:color="sidebarTrapActive ? 'success' : 'secondary'") Sidebar: {{ sidebarTrapActive ? 'Active' : 'Inactive' }}
            div.mb-2
              CBadge(:color="toolbarTrapActive ? 'success' : 'secondary'") Toolbar: {{ toolbarTrapActive ? 'Active' : 'Inactive' }}
    div.row
      // Main Panel
      div.col-md-8
        div.card
          div.card-header.d-flex.justify-content-between.align-items-center
            strong Main Content Panel
            small.text-muted Trap Active: {{ mainPanelTrapActive }}
          div.card-body
            CFocusTrap(:active="mainPanelTrapActive")
              div.border.p-3(:class="{ 'border-success': mainPanelTrapActive }")
                h6 Content Editor
                div.mb-3
                  CFormInput(placeholder="Document title..." :disabled="!isEditingMode")
                div.mb-3
                  CFormTextarea(rows="4" placeholder="Document content..." :disabled="!isEditingMode")
                div.d-flex.gap-2
                  CButton(color="primary" size="sm" :disabled="!isEditingMode") Save
                  CButton(color="secondary" size="sm" :disabled="!isEditingMode") Preview
      // Sidebar
      div.col-md-4
        div.card.mb-3
          div.card-header.d-flex.justify-content-between.align-items-center
            strong Sidebar Navigation
            small.text-muted Trap Active: {{ sidebarTrapActive }}
          div.card-body
            CFocusTrap(:active="sidebarTrapActive")
              div.border.p-2(:class="{ 'border-success': sidebarTrapActive }")
                CNav(variant="pills" orientation="vertical")
                  CNavItem
                    CNavLink(href="#" active) Dashboard
                  CNavItem
                    CNavLink(href="#" :disabled="userRole === 'guest'") My Documents
                  CNavItem
                    CNavLink(href="#" :disabled="userRole !== 'admin'") Admin Panel
                  CNavItem
                    CNavLink(href="#") Settings
        // Toolbar
        div.card
          div.card-header.d-flex.justify-content-between.align-items-center
            strong Quick Actions
            small.text-muted Trap Active: {{ toolbarTrapActive }}
          div.card-body
            CFocusTrap(:active="toolbarTrapActive")
              div.border.p-2(:class="{ 'border-success': toolbarTrapActive }")
                div.d-grid.gap-2
                  CButton(color="primary" variant="outline" size="sm" :disabled="userRole === 'guest'") New Document
                  CButton(color="secondary" variant="outline" size="sm") Help
                  CButton(color="info" variant="outline" size="sm" :disabled="userRole === 'guest'") Keyboard Shortcuts
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  CButton,
  CFormInput,
  CFormTextarea,
  CFormLabel,
  CFormSelect,
  CFormCheck,
  CBadge,
  CNav,
  CNavItem,
  CNavLink,
  CFocusTrap,
} from '@coreui/vue'

const userRole = ref('guest')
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
}
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CFocusTrap',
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
