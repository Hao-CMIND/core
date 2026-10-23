<template>
  <h2 id="basic-usage">Basic usage</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CNavbar expand="lg" color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarBrand href="#">{{ c[25] }}</CNavbarBrand>
        <CNavbarToggler @click="vis[0] = !vis[0]" />
        <CCollapse class="navbar-collapse" :visible="vis[0]">
          <CNavbarNav>
            <CNavItem>
              <CNavLink href="#" active> {{ c[26] }} </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">{{ c[27] }}</CNavLink>
            </CNavItem>
            <CDropdown variant="nav-item" :popper="false">
              <CDropdownToggle color="secondary">{{ c[28] }}</CDropdownToggle>
              <CDropdownMenu>
                <CDropdownItem v-for="t in dropdownItems" :key="t" href="#">{{ t }}</CDropdownItem>
                <CDropdownDivider />
                <CDropdownItem href="#">{{ c[31] }}</CDropdownItem>
              </CDropdownMenu>
            </CDropdown>
            <CNavItem>
              <CNavLink href="#" disabled> {{ c[32] }} </CNavLink>
            </CNavItem>
          </CNavbarNav>
          <CForm class="d-flex">
            <CFormInput type="search" class="me-2" :placeholder="c[33]" />
            <CButton type="submit" color="success" variant="outline">{{ c[33] }}</CButton>
          </CForm>
        </CCollapse>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <h3 id="brand">Brand</h3>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CNavbar color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarBrand href="#">{{ c[25] }}</CNavbarBrand>
      </CContainer>
    </CNavbar>
    <br />
    <CNavbar color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarBrand class="mb-0 h1">{{ c[25] }}</CNavbarBrand>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <TestDocCard
    v-for="b in brandImgs"
    :key="b.exIdx"
    :code="ex[b.exIdx][0]"
    :pug-code="ex[b.exIdx][1]"
  >
    <CNavbar color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarBrand href="#">
          <img :src="signetImg" alt="" width="22" height="24" :class="b.cls" />
          {{ b.text }}
        </CNavbarBrand>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <h3 id="nav">Nav</h3>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CNavbar expand="lg" color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarBrand href="#">{{ c[25] }}</CNavbarBrand>
        <CNavbarToggler
          :aria-label="c[35]"
          aria-expanded="{visible}"
          @click="vis[1] = !vis[1]"
        />
        <CCollapse class="navbar-collapse" :visible="vis[1]">
          <CNavbarNav>
            <CNavItem v-for="item in navLinks" :key="item.text">
              <CNavLink href="#" :active="item.active" :disabled="item.disabled">{{
                item.hText
              }}</CNavLink>
            </CNavItem>
          </CNavbarNav>
        </CCollapse>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <CNavbar expand="lg" color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarBrand href="#">{{ c[25] }}</CNavbarBrand>
        <CNavbarToggler
          :aria-label="c[35]"
          aria-expanded="{visible}"
          @click="vis[2] = !vis[2]"
        />
        <CCollapse class="navbar-collapse" :visible="vis[2]">
          <CNavbarNav as="nav">
            <CNavLink
              v-for="item in navLinks"
              :key="item.text"
              href="#"
              :active="item.active"
              :disabled="item.disabled"
              >{{ item.hText }}</CNavLink
            >
          </CNavbarNav>
        </CCollapse>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <CNavbar expand="lg" color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarBrand href="#">{{ c[25] }}</CNavbarBrand>
        <CNavbarToggler
          :aria-label="c[35]"
          aria-expanded="{visible}"
          @click="vis[3] = !vis[3]"
        />
        <CCollapse class="navbar-collapse" :visible="vis[3]">
          <CNavbarNav>
            <CNavItem v-for="item in navLinks.slice(0, 3)" :key="item.text">
              <CNavLink href="#" :active="item.active">{{ item.hText }}</CNavLink>
            </CNavItem>
            <CDropdown variant="nav-item" :popper="false">
              <CDropdownToggle>{{ c[38] }}</CDropdownToggle>
              <CDropdownMenu>
                <CDropdownItem v-for="t in dropdownItems" :key="t" href="#">{{ t }}</CDropdownItem>
                <CDropdownDivider />
                <CDropdownItem href="#">{{ c[31] }}</CDropdownItem>
              </CDropdownMenu>
            </CDropdown>
          </CNavbarNav>
        </CCollapse>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <h3 id="forms">Forms</h3>
  <TestDocCard
    v-for="f in [7, 8]"
    :key="f"
    :code="ex[f][0]"
    :pug-code="ex[f][1]"
  >
    <CNavbar color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarBrand v-if="f === 8" href="#">{{ c[25] }}</CNavbarBrand>
        <CForm class="d-flex">
          <CFormInput type="search" class="me-2" :placeholder="c[33]" />
          <CButton type="submit" color="success" variant="outline">{{ c[33] }}</CButton>
        </CForm>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <TestDocCard :code="ex[9][0]" :pug-code="ex[9][1]">
    <CNavbar color-scheme="light" class="bg-light">
      <CForm class="container-fluid">
        <CInputGroup>
          <CInputGroupText id="basic-addon1">@</CInputGroupText>
          <CFormInput :placeholder="c[39]" :aria-label="c[39]" aria-describedby="basic-addon1" />
        </CInputGroup>
      </CForm>
    </CNavbar>
  </TestDocCard>
  <TestDocCard :code="ex[10][0]" :pug-code="ex[10][1]">
    <CNavbar color-scheme="light" class="bg-light">
      <CForm class="container-fluid justify-content-start">
        <CButton type="button" color="success" variant="outline" class="me-2">{{ c[40] }}</CButton>
        <CButton type="button" color="secondary" variant="outline" size="sm">{{ c[41] }}</CButton>
      </CForm>
    </CNavbar>
  </TestDocCard>
  <h3 id="text">Text</h3>
  <TestDocCard :code="ex[11][0]" :pug-code="ex[11][1]">
    <CNavbar color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarText>{{ c[42] }}</CNavbarText>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <h2 id="color-schemes">Color schemes</h2>
  <TestDocCard :code="ex[12][0]" :pug-code="ex[12][1]">
    <template v-for="(cs, idx) in colorSchemes" :key="idx">
      <br v-if="idx" />
      <CNavbar expand="lg" :color-scheme="cs.scheme" :class="cs.cls" :style="cs.style">
        <CContainer fluid>
          <CNavbarBrand href="#">{{ c[25] }}</CNavbarBrand>
          <CNavbarToggler
            :aria-label="c[35]"
            aria-expanded="{visible}"
            @click="vis[4] = !vis[4]"
          />
          <CCollapse class="navbar-collapse" :visible="vis[4]">
            <CNavbarNav>
              <CNavItem>
                <CNavLink href="#" active> {{ c[26] }} </CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink href="#">{{ c[27] }}</CNavLink>
              </CNavItem>
              <CDropdown variant="nav-item" :popper="false">
                <CDropdownToggle color="secondary">{{ c[28] }}</CDropdownToggle>
                <CDropdownMenu>
                  <CDropdownItem v-for="t in dropdownItems" :key="t" href="#">{{ t }}</CDropdownItem>
                  <CDropdownDivider />
                  <CDropdownItem href="#">{{ c[31] }}</CDropdownItem>
                </CDropdownMenu>
              </CDropdown>
              <CNavItem>
                <CNavLink href="#" disabled> {{ c[32] }} </CNavLink>
              </CNavItem>
            </CNavbarNav>
            <CForm class="d-flex">
              <CFormInput type="search" class="me-2" :placeholder="c[33]" />
              <CButton type="submit" :color="cs.btn" variant="outline">{{ c[33] }}</CButton>
            </CForm>
          </CCollapse>
        </CContainer>
      </CNavbar>
    </template>
  </TestDocCard>
  <h2 id="containers">Containers</h2>
  <TestDocCard :code="ex[13][0]" :pug-code="ex[13][1]">
    <CContainer>
      <CNavbar color-scheme="light" class="bg-light">
        <CContainer fluid>
          <CNavbarBrand href="#">{{ c[25] }}</CNavbarBrand>
        </CContainer>
      </CNavbar>
    </CContainer>
  </TestDocCard>
  <TestDocCard :code="ex[14][0]" :pug-code="ex[14][1]">
    <CNavbar color-scheme="light" class="bg-light">
      <CContainer breakpoint="md">
        <CNavbarBrand href="#">{{ c[25] }}</CNavbarBrand>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <h2 id="placement">Placement</h2>
  <TestDocCard
    v-for="p in placements"
    :key="p.exIdx"
    :code="ex[p.exIdx][0]"
    :pug-code="ex[p.exIdx][1]"
  >
    <div
      v-if="p.wrap"
      class="position-relative overflow-hidden"
      style="height: 60px; transform: translate(0)"
    >
      <CNavbar color-scheme="light" class="bg-light" :placement="p.placement">
        <CContainer fluid>
          <CNavbarBrand href="#">{{ p.text }}</CNavbarBrand>
        </CContainer>
      </CNavbar>
    </div>
    <CNavbar v-else color-scheme="light" class="bg-light" :placement="p.placement">
      <CContainer fluid>
        <CNavbarBrand href="#">{{ p.text }}</CNavbarBrand>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <h2 id="responsive-behaviors">Responsive behaviors</h2>
  <h3 id="toggler">Toggler</h3>
  <TestDocCard
    v-for="t in togglers"
    :key="t.exIdx"
    :code="ex[t.exIdx][0]"
    :pug-code="ex[t.exIdx][1]"
  >
    <CNavbar expand="lg" color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarBrand v-if="t.pos === 1" href="#">{{ c[25] }}</CNavbarBrand>
        <CNavbarToggler
          :aria-label="c[35]"
          aria-expanded="{visible}"
          @click="vis[t.visIdx] = !vis[t.visIdx]"
        />
        <CNavbarBrand v-if="t.pos === 2" href="#">{{ c[25] }}</CNavbarBrand>
        <CCollapse class="navbar-collapse" :visible="vis[t.visIdx]">
          <CNavbarBrand v-if="t.pos === 0" href="#">{{ c[47] }}</CNavbarBrand>
          <CNavbarNav class="me-auto mb-2 mb-lg-0">
            <CNavItem v-for="item in basicNavLinks" :key="item.text">
              <CNavLink href="#" :active="item.active" :disabled="item.disabled">{{
                item.hText
              }}</CNavLink>
            </CNavItem>
          </CNavbarNav>
          <CForm class="d-flex">
            <CFormInput type="search" class="me-2" :placeholder="c[33]" />
            <CButton type="submit" color="success" variant="outline">{{ c[33] }}</CButton>
          </CForm>
        </CCollapse>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <h3 id="external-content">External content</h3>
  <TestDocCard :code="ex[22][0]" :pug-code="ex[22][1]">
    <CCollapse id="navbarToggleExternalContent" :visible="vis[8]" data-theme="dark">
      <div class="bg-dark p-4">
        <h5 class="text-body-emphasis h4">{{ c[48] }}</h5>
        <span class="text-body-secondary">{{ c[49] }}</span>
      </div>
    </CCollapse>
    <CNavbar color-scheme="dark" class="bg-dark">
      <CContainer fluid>
        <CNavbarToggler
          aria-controls="navbarToggleExternalContent"
          :aria-label="c[35]"
          @click="vis[8] = !vis[8]"
        />
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <h3 id="offcanvas">Offcanvas</h3>
  <TestDocCard
    v-for="o in offcanvases"
    :key="o.exIdx"
    :code="ex[o.exIdx][0]"
    :pug-code="ex[o.exIdx][1]"
  >
    <CNavbar color-scheme="light" class="bg-light" :expand="o.expand">
      <CContainer fluid>
        <CNavbarBrand>{{ c[50] }}</CNavbarBrand>
        <CNavbarToggler
          :aria-controls="o.id"
          :aria-label="c[35]"
          @click="vis[o.visIdx] = !vis[o.visIdx]"
        />
        <COffcanvas
          :id="o.id"
          placement="end"
          :visible="vis[o.visIdx]"
          @hide="vis[o.visIdx] = false"
        >
          <COffcanvasHeader>
            <COffcanvasTitle>{{ c[51] }}</COffcanvasTitle>
            <CCloseButton class="text-reset" @click="vis[o.visIdx] = false" />
          </COffcanvasHeader>
          <COffcanvasBody>
            <CNavbarNav>
              <CNavItem>
                <CNavLink href="#" active> {{ c[26] }} </CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink href="#">{{ c[27] }}</CNavLink>
              </CNavItem>
              <CDropdown variant="nav-item" :popper="false">
                <CDropdownToggle color="secondary">{{ c[28] }}</CDropdownToggle>
                <CDropdownMenu>
                  <CDropdownItem v-for="t in dropdownItems" :key="t" href="#">{{ t }}</CDropdownItem>
                  <CDropdownDivider />
                  <CDropdownItem href="#">{{ c[31] }}</CDropdownItem>
                </CDropdownMenu>
              </CDropdown>
              <CNavItem>
                <CNavLink href="#" disabled> {{ c[32] }} </CNavLink>
              </CNavItem>
            </CNavbarNav>
            <CForm class="d-flex">
              <CFormInput type="search" class="me-2" :placeholder="c[33]" />
              <CButton type="submit" color="success" variant="outline"> {{ c[33] }} </CButton>
            </CForm>
          </COffcanvasBody>
        </COffcanvas>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import signetImg from '@/assets/coreui-signet.svg'
import { ref } from 'vue'
import CNavbar from '@/coreui/components/CNavbar.vue'
import CContainer from '@/coreui/components/CContainer.vue'
import CNavbarBrand from '@/coreui/components/CNavbarBrand.vue'
import CNavbarToggler from '@/coreui/components/CNavbarToggler.vue'
import CCollapse from '@/coreui/components/CCollapse.vue'
import CNavbarNav from '@/coreui/components/CNavbarNav.vue'
import CNavItem from '@/coreui/components/CNavItem.vue'
import CNavLink from '@/coreui/components/CNavLink.vue'
import CDropdown from '@/coreui/components/CDropdown.vue'
import CDropdownToggle from '@/coreui/components/CDropdownToggle.vue'
import CDropdownMenu from '@/coreui/components/CDropdownMenu.vue'
import CDropdownItem from '@/coreui/components/CDropdownItem.vue'
import CDropdownDivider from '@/coreui/components/CDropdownDivider.vue'
import CForm from '@/coreui/components/CForm.vue'
import CFormInput from '@/coreui/components/CFormInput.vue'
import CButton from '@/coreui/components/CButton.vue'
import CInputGroup from '@/coreui/components/CInputGroup.vue'
import CInputGroupText from '@/coreui/components/CInputGroupText.vue'
import CNavbarText from '@/coreui/components/CNavbarText.vue'
import COffcanvas from '@/coreui/components/COffcanvas.vue'
import COffcanvasHeader from '@/coreui/components/COffcanvasHeader.vue'
import COffcanvasTitle from '@/coreui/components/COffcanvasTitle.vue'
import CCloseButton from '@/coreui/components/CCloseButton.vue'
import COffcanvasBody from '@/coreui/components/COffcanvasBody.vue'

const vis = ref([true, true, true, true, true, true, true, true, false, false, false])

const c = [
  'template',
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
  (list, refStr = '') => {
    const imp = list.length > 6 ? `{\n  ${list.join(',\n  ')},\n}` : `{ ${list.join(', ')} }`
    return `<script setup>\nimport ${imp} from '@coreui/vue'${refStr ? `\nimport { ref } from 'vue'\nconst ${refStr}` : ''}\n<\/script>`
  },
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`,
  (pad, color = 'success', btnText = c[33]) => [
    `${pad}<${c[14]} class="d-flex">\n${pad}  <${c[15]} type="search" class="me-2" placeholder="${c[33]}" />\n${pad}  <${c[16]} type="submit" color="${color}" variant="outline">${btnText}</${c[16]}>\n${pad}</${c[14]}>`,
    `${pad}${c[14]}.d-flex\n${pad}  ${c[15]}.me-2(type="search" placeholder="${c[33]}")\n${pad}  ${c[16]}(type="submit" color="${color}" variant="outline") ${c[33]}`
  ],
  (pad, toggleAttr = ' color="secondary"', togglePugAttr = '(color="secondary")', label = c[28]) => [
    `${pad}<${c[9]} variant="nav-item" :popper="false">\n${pad}  <${c[10]}${toggleAttr}>${label}</${c[10]}>\n${pad}  <${c[11]}>\n${pad}    <${c[12]} href="#">${c[29]}</${c[12]}>\n${pad}    <${c[12]} href="#">${c[30]}</${c[12]}>\n${pad}    <${c[13]} />\n${pad}    <${c[12]} href="#">${c[31]}</${c[12]}>\n${pad}  </${c[11]}>\n${pad}</${c[9]}>`,
    `${pad}${c[9]}(variant="nav-item" :popper="false")\n${pad}  ${c[10]}${togglePugAttr} ${label}\n${pad}  ${c[11]}\n${pad}    ${c[12]}(href="#") ${c[29]}\n${pad}    ${c[12]}(href="#") ${c[30]}\n${pad}    ${c[13]}\n${pad}    ${c[12]}(href="#") ${c[31]}`
  ],
  [
    `      <CNavbarToggler\n        aria-label="Toggle navigation"\n        aria-expanded="{visible}"\n        @click="visible = !visible"\n      />`,
    `      CNavbarToggler(\n        aria-label="Toggle navigation"\n        aria-expanded="{visible}"\n        @click="visible = !visible"\n      )`
  ],
  (hPlacement = '', pPlacement = '', brand = c[25], hCont = 'fluid', pCont = 'fluid') => [
    `  <${c[1]} color-scheme="light" class="bg-light"${hPlacement}>\n    <${c[2]} ${hCont}>\n      <${c[3]} href="#">${brand}</${c[3]}>\n    </${c[2]}>\n  </${c[1]}>`,
    `  ${c[1]}.bg-light(color-scheme="light"${pPlacement})\n    ${c[2]}(${pCont})\n      ${c[3]}(href="#") ${brand}`
  ],
  (pad = '        ') => [
    `${pad}<${c[6]}>\n${pad}  <${c[7]}>\n${pad}    <${c[8]} href="#" active> ${c[26]} </${c[8]}>\n${pad}  </${c[7]}>\n${pad}  <${c[7]}>\n${pad}    <${c[8]} href="#">${c[27]}</${c[8]}>\n${pad}  </${c[7]}>\n${c[57](pad + '  ')[0]}\n${pad}  <${c[7]}>\n${pad}    <${c[8]} href="#" disabled> ${c[32]} </${c[8]}>\n${pad}  </${c[7]}>\n${pad}</${c[6]}>`,
    `${pad}${c[6]}\n${pad}  ${c[7]}\n${pad}    ${c[8]}(href="#" active) ${c[26]}\n${pad}  ${c[7]}\n${pad}    ${c[8]}(href="#") ${c[27]}\n${c[57](pad + '  ')[1]}\n${pad}  ${c[7]}\n${pad}    ${c[8]}(href="#" disabled) ${c[32]}`
  ],
  (hExp = '', pExp = '', sfx = '') => [
    `  <${c[1]} color-scheme="light" class="bg-light"${hExp}>\n    <${c[2]} fluid>\n      <${c[3]}>${c[50]}</${c[3]}>\n      <${c[4]}\n        aria-controls="offcanvasNavbar${sfx}"\n        aria-label="${c[35]}"\n        @click="visibleOffcanvas${sfx} = !visibleOffcanvas${sfx}"\n      />\n      <${c[20]}\n        id="offcanvasNavbar${sfx}"\n        placement="end"\n        :visible="visibleOffcanvas${sfx}"\n        @hide="visibleOffcanvas${sfx} = false"\n      >\n        <${c[21]}>\n          <${c[22]}>${c[51]}</${c[22]}>\n          <${c[23]} class="text-reset" @click="visibleOffcanvas${sfx} = false" />\n        </${c[21]}>\n        <${c[24]}>\n${c[60]('          ')[0]}\n${c[56]('          ', 'success', ` ${c[33]} `)[0]}\n        </${c[24]}>\n      </${c[20]}>\n    </${c[2]}>\n  </${c[1]}>`,
    `  ${c[1]}.bg-light(color-scheme="light"${pExp})\n    ${c[2]}(fluid)\n      ${c[3]} ${c[50]}\n      ${c[4]}(\n        aria-controls="offcanvasNavbar${sfx}"\n        aria-label="${c[35]}"\n        @click="visibleOffcanvas${sfx} = !visibleOffcanvas${sfx}"\n      )\n      ${c[20]}#offcanvasNavbar${sfx}(\n        placement="end"\n        :visible="visibleOffcanvas${sfx}"\n        @hide="visibleOffcanvas${sfx} = false"\n      )\n        ${c[21]}\n          ${c[22]} ${c[51]}\n          ${c[23]}.text-reset(@click="visibleOffcanvas${sfx} = false")\n        ${c[24]}\n${c[60]('          ')[1]}\n${c[56]('          ')[1]}`
  ],
  (pos) => {
    const b6H = `      <${c[3]} href="#">${c[25]}</${c[3]}>`
    const b6P = `      ${c[3]}(href="#") ${c[25]}`
    const b8H = `        <${c[3]} href="#">${c[47]}</${c[3]}>\n`
    const b8P = `        ${c[3]}(href="#") ${c[47]}\n`
    return [
      `  <${c[1]} expand="lg" color-scheme="light" class="bg-light">\n    <${c[2]} fluid>\n${pos === 1 ? `${b6H}\n` : ''}${c[58][0]}${pos === 2 ? `\n${b6H}` : ''}\n      <${c[5]} class="navbar-collapse" :visible="visible">\n${pos === 0 ? b8H : ''}        <${c[6]} class="me-auto mb-2 mb-lg-0">${s[8]}\n        </${c[6]}>\n${c[56]('        ')[0]}\n      </${c[5]}>\n    </${c[2]}>\n  </${c[1]}>`,
      `  ${c[1]}.bg-light(expand="lg" color-scheme="light")\n    ${c[2]}(fluid)\n${pos === 1 ? `${b6P}\n` : ''}${c[58][1]}${pos === 2 ? `\n${b6P}` : ''}\n      ${c[5]}.navbar-collapse(:visible="visible")\n${pos === 0 ? b8P : ''}        ${c[6]}.me-auto.mb-2.mb-lg-0${s[9]}\n${c[56]('        ')[1]}`
    ]
  },
  (navH, navP) => [
    `  <${c[1]} expand="lg" color-scheme="light" class="bg-light">\n    <${c[2]} fluid>\n      <${c[3]} href="#">${c[25]}</${c[3]}>\n${c[58][0]}\n      <${c[5]} class="navbar-collapse" :visible="visible">\n${navH}\n      </${c[5]}>\n    </${c[2]}>\n  </${c[1]}>`,
    `  ${c[1]}.bg-light(expand="lg" color-scheme="light")\n    ${c[2]}(fluid)\n      ${c[3]}(href="#") ${c[25]}\n${c[58][1]}\n      ${c[5]}.navbar-collapse(:visible="visible")\n${navP}`
  ]
]

const dropdownItems = [c[29], c[30]]

const brandImgs = [
  { exIdx: 2 },
  { exIdx: 3, cls: 'd-inline-block align-top', text: c[34] }
]

const navLinks = [
  { text: c[26], hText: ` ${c[26]} `, active: true },
  { text: c[36], hText: c[36] },
  { text: c[37], hText: c[37] },
  { text: c[32], hText: c[32], disabled: true }
]

const basicNavLinks = [
  { text: c[26], hText: ` ${c[26]} `, active: true },
  { text: c[27], hText: c[27] },
  { text: c[32], hText: ` ${c[32]} `, disabled: true }
]

const colorSchemes = [
  {
    scheme: 'dark',
    cls: 'bg-dark',
    btn: 'light',
    hAttr: 'color-scheme="dark" class="bg-dark"',
    pAttr: '.bg-dark(expand="lg" color-scheme="dark")'
  },
  {
    scheme: 'dark',
    cls: 'bg-primary',
    btn: 'light',
    hAttr: 'color-scheme="dark" class="bg-primary"',
    pAttr: '.bg-primary(expand="lg" color-scheme="dark")'
  },
  {
    scheme: 'light',
    style: 'background-color: #e3f2fd',
    btn: 'primary',
    hAttr: 'color-scheme="light" style="background-color: #e3f2fd"',
    pAttr: '(expand="lg" color-scheme="light" style="background-color: #e3f2fd")'
  }
]

const placements = [
  { exIdx: 15, text: c[43] },
  { exIdx: 16, placement: 'fixed-top', text: c[44], wrap: true },
  { exIdx: 17, placement: 'fixed-bottom', text: c[45], wrap: true },
  { exIdx: 18, placement: 'sticky-top', text: c[46] }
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
  c[53](c.slice(1, 17), 'visible = ref(true)'),
  c[53](c.slice(1, 4)),
  c[53](c.slice(1, 9), 'visible = ref(true)'),
  c[53]([...c.slice(1, 7), c[8]], 'visible = ref(true)'),
  c[53](c.slice(1, 14), 'visible = ref(true)'),
  c[53]([c[1], c[2], c[14], c[15], c[16]]),
  c[53]([...c.slice(1, 4), c[14], c[15], c[16]]),
  c[53]([c[1], c[14], c[17], c[18], c[15]]),
  c[53]([c[1], c[14], c[16]]),
  c[53]([c[1], c[2], c[19]]),
  c[53]([c[2], c[1], c[3]]),
  c[53]([c[1], c[2], c[4], c[5], c[3], ...c.slice(6, 9), ...c.slice(14, 17)], 'visible = ref(true)'),
  c[53]([...c.slice(1, 9), ...c.slice(14, 17)], 'visible = ref(true)'),
  c[53]([c[1], c[2], c[4], c[3], ...c.slice(5, 9), ...c.slice(14, 17)], 'visible = ref(true)'),
  c[53]([c[5], c[1], c[2], c[4]], 'visibleExternalContent = ref(false)'),
  c[53]([...c.slice(1, 5), ...c.slice(20, 25), ...c.slice(6, 17)], 'visibleOffcanvas = ref(false)'),
  c[53]([...c.slice(1, 5), ...c.slice(20, 25), ...c.slice(6, 17)], 'visibleOffcanvas2 = ref(false)')
]

const s = Array(10).fill('')

for (const item of navLinks) {
  const attr = item.active ? ' active' : item.disabled ? ' disabled' : ''
  s[0] += `\n          <${c[7]}>\n            <${c[8]} href="#"${attr}>${item.hText}</${c[8]}>\n          </${c[7]}>`
  s[1] += `\n          ${c[7]}\n            ${c[8]}(href="#"${attr}) ${item.text}`
  s[2] += `\n          <${c[8]} href="#"${attr}>${item.hText}</${c[8]}>`
  s[3] += `\n          ${c[8]}(href="#"${attr}) ${item.text}`
  if (!item.disabled) {
    s[4] = s[0]
    s[5] = s[1]
  }
}

for (const [idx, cs] of colorSchemes.entries()) {
  s[6] += `${idx ? '\n  <br />\n' : ''}  <${c[1]} expand="lg" ${cs.hAttr}>\n    <${c[2]} fluid>\n      <${c[3]} href="#">${c[25]}</${c[3]}>\n${c[58][0]}\n      <${c[5]} class="navbar-collapse" :visible="visible">\n${c[60]()[0]}\n${c[56]('        ', cs.btn)[0]}\n      </${c[5]}>\n    </${c[2]}>\n  </${c[1]}>`
  s[7] += `${idx ? '\n  br\n' : ''}  ${c[1]}${cs.pAttr}\n    ${c[2]}(fluid)\n      ${c[3]}(href="#") ${c[25]}\n${c[58][1]}\n      ${c[5]}.navbar-collapse(:visible="visible")\n${c[60]()[1]}\n${c[56]('        ', cs.btn)[1]}`
}

for (const item of basicNavLinks) {
  const attr = item.active ? ' active' : item.disabled ? ' disabled' : ''
  s[8] += `\n          <${c[7]}>\n            <${c[8]} href="#"${attr}>${item.hText}</${c[8]}>\n          </${c[7]}>`
  s[9] += `\n          ${c[7]}\n            ${c[8]}(href="#"${attr}) ${item.text}`
}

const ex = [
  [
    `  <${c[1]} expand="lg" color-scheme="light" class="bg-light">\n    <${c[2]} fluid>\n      <${c[3]} href="#">${c[25]}</${c[3]}>\n      <${c[4]} @click="visible = !visible" />\n      <${c[5]} class="navbar-collapse" :visible="visible">\n${c[60]()[0]}\n${c[56]('        ')[0]}\n      </${c[5]}>\n    </${c[2]}>\n  </${c[1]}>`,
    `  ${c[1]}.bg-light(expand="lg" color-scheme="light")\n    ${c[2]}(fluid)\n      ${c[3]}(href="#") ${c[25]}\n      ${c[4]}(@click="visible = !visible")\n      ${c[5]}.navbar-collapse(:visible="visible")\n${c[60]()[1]}\n${c[56]('        ')[1]}`,
    0
  ],
  [
    `${c[59]()[0]}\n  <br />\n  <${c[1]} color-scheme="light" class="bg-light">\n    <${c[2]} fluid>\n      <${c[3]} class="mb-0 h1">${c[25]}</${c[3]}>\n    </${c[2]}>\n  </${c[1]}>`,
    `${c[59]()[1]}\n  br\n  ${c[1]}.bg-light(color-scheme="light")\n    ${c[2]}(fluid)\n      ${c[3]}.mb-0.h1 ${c[25]}`,
    1
  ],
  [
    `  <${c[1]} color-scheme="light" class="bg-light">\n    <${c[2]} fluid>\n      <${c[3]} href="#">\n        <img src="${c[52]}" alt="" width="22" height="24" />\n      </${c[3]}>\n    </${c[2]}>\n  </${c[1]}>`,
    `  ${c[1]}.bg-light(color-scheme="light")\n    ${c[2]}(fluid)\n      ${c[3]}(href="#")\n        img(src="${c[52]}" alt="" width="22" height="24")`,
    1
  ],
  [
    `  <${c[1]} color-scheme="light" class="bg-light">\n    <${c[2]} fluid>\n      <${c[3]} href="#">\n        <img\n          src="${c[52]}"\n          alt=""\n          width="22"\n          height="24"\n          class="d-inline-block align-top"\n        />\n        ${c[34]}\n      </${c[3]}>\n    </${c[2]}>\n  </${c[1]}>`,
    `  ${c[1]}.bg-light(color-scheme="light")\n    ${c[2]}(fluid)\n      ${c[3]}(href="#")\n        img.d-inline-block.align-top(\n          src="${c[52]}"\n          alt=""\n          width="22"\n          height="24"\n        )\n        |  ${c[34]}`,
    1
  ],
  [...c[63](`        <${c[6]}>${s[0]}\n        </${c[6]}>`, `        ${c[6]}${s[1]}`), 2],
  [...c[63](`        <${c[6]} as="nav">${s[2]}\n        </${c[6]}>`, `        ${c[6]}(as="nav")${s[3]}`), 3],
  [
    ...c[63](
      `        <${c[6]}>${s[4]}\n${c[57]('          ', '', '', c[38])[0]}\n        </${c[6]}>`,
      `        ${c[6]}${s[5]}\n${c[57]('          ', '', '', c[38])[1]}`
    ),
    4
  ],
  [
    `  <${c[1]} color-scheme="light" class="bg-light">\n    <${c[2]} fluid>\n${c[56]('      ')[0]}\n    </${c[2]}>\n  </${c[1]}>`,
    `  ${c[1]}.bg-light(color-scheme="light")\n    ${c[2]}(fluid)\n${c[56]('      ')[1]}`,
    5
  ],
  [
    `  <${c[1]} color-scheme="light" class="bg-light">\n    <${c[2]} fluid>\n      <${c[3]} href="#">${c[25]}</${c[3]}>\n${c[56]('      ')[0]}\n    </${c[2]}>\n  </${c[1]}>`,
    `  ${c[1]}.bg-light(color-scheme="light")\n    ${c[2]}(fluid)\n      ${c[3]}(href="#") ${c[25]}\n${c[56]('      ')[1]}`,
    6
  ],
  [
    `  <${c[1]} color-scheme="light" class="bg-light">\n    <${c[14]} class="container-fluid">\n      <${c[17]}>\n        <${c[18]} id="basic-addon1">@</${c[18]}>\n        <${c[15]} placeholder="${c[39]}" aria-label="${c[39]}" aria-describedby="basic-addon1" />\n      </${c[17]}>\n    </${c[14]}>\n  </${c[1]}>`,
    `  ${c[1]}.bg-light(color-scheme="light")\n    ${c[14]}.container-fluid\n      ${c[17]}\n        ${c[18]}#basic-addon1 @\n        ${c[15]}(placeholder="${c[39]}" aria-label="${c[39]}" aria-describedby="basic-addon1")`,
    7
  ],
  [
    `  <${c[1]} color-scheme="light" class="bg-light">\n    <${c[14]} class="container-fluid justify-content-start">\n      <${c[16]} type="button" color="success" variant="outline" class="me-2">${c[40]}</${c[16]}>\n      <${c[16]} type="button" color="secondary" variant="outline" size="sm">${c[41]}</${c[16]}>\n    </${c[14]}>\n  </${c[1]}>`,
    `  ${c[1]}.bg-light(color-scheme="light")\n    ${c[14]}.container-fluid.justify-content-start\n      ${c[16]}.me-2(type="button" color="success" variant="outline") ${c[40]}\n      ${c[16]}(type="button" color="secondary" variant="outline" size="sm") ${c[41]}`,
    8
  ],
  [
    `  <${c[1]} color-scheme="light" class="bg-light">\n    <${c[2]} fluid>\n      <${c[19]}>${c[42]}</${c[19]}>\n    </${c[2]}>\n  </${c[1]}>`,
    `  ${c[1]}.bg-light(color-scheme="light")\n    ${c[2]}(fluid)\n      ${c[19]} ${c[42]}`,
    9
  ],
  [s[6], s[7], 0],
  [
    `  <${c[2]}>\n    <${c[1]} color-scheme="light" class="bg-light">\n      <${c[2]} fluid>\n        <${c[3]} href="#">${c[25]}</${c[3]}>\n      </${c[2]}>\n    </${c[1]}>\n  </${c[2]}>`,
    `  ${c[2]}\n    ${c[1]}.bg-light(color-scheme="light")\n      ${c[2]}(fluid)\n        ${c[3]}(href="#") ${c[25]}`,
    10
  ],
  [...c[59]('', '', c[25], 'breakpoint="md"', 'breakpoint="md"'), 1],
  [...c[59]('', '', c[43]), 1],
  [...c[59](' placement="fixed-top"', ' placement="fixed-top"', c[44]), 1],
  [...c[59](' placement="fixed-bottom"', ' placement="fixed-bottom"', c[45]), 1],
  [...c[59](' placement="sticky-top"', ' placement="sticky-top"', c[46]), 1],
  [...c[62](0), 11],
  [...c[62](1), 12],
  [...c[62](2), 13],
  [
    `  <${c[5]}\n    id="navbarToggleExternalContent"\n    :visible="visibleExternalContent"\n    data-theme="dark"\n  >\n    <div class="bg-dark p-4">\n      <h5 class="text-body-emphasis h4">${c[48]}</h5>\n      <span class="text-body-secondary">${c[49]}</span>\n    </div>\n  </${c[5]}>\n  <${c[1]} color-scheme="dark" class="bg-dark">\n    <${c[2]} fluid>\n      <${c[4]}\n        aria-controls="navbarToggleExternalContent"\n        aria-label="${c[35]}"\n        @click="visibleExternalContent = !visibleExternalContent"\n      />\n    </${c[2]}>\n  </${c[1]}>`,
    `  ${c[5]}#navbarToggleExternalContent(:visible="visibleExternalContent" data-theme="dark")\n    div.bg-dark.p-4\n      h5.text-body-emphasis.h4 ${c[48]}\n      span.text-body-secondary ${c[49]}\n  ${c[1]}.bg-dark(color-scheme="dark")\n    ${c[2]}(fluid)\n      ${c[4]}(\n        aria-controls="navbarToggleExternalContent"\n        aria-label="${c[35]}"\n        @click="visibleExternalContent = !visibleExternalContent"\n      )`,
    14
  ],
  [...c[61](), 15],
  [...c[61](' expand="xxl"', ' expand="xxl"', '2'), 16]
].map(([h, p, i]) => [c[54](h, sc[i]), c[55](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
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
    name: c[3],
    props: [
      { name: 'as', type: 'string', default: "'a'", desc: '要渲染的 HTML 標籤。' },
      { name: 'href', type: 'string', desc: '連結網址，作為 href 屬性輸出。' }
    ]
  },
  {
    name: c[6],
    props: [{ name: 'as', type: 'string', default: "'ul'", desc: '要渲染的 HTML 標籤。' }]
  }
]
</script>
