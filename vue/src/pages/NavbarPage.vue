<template>
  <h2 id="basic-usage">Basic usage</h2>
  <TestDocCard :htm="ex[0][0]" :pug="ex[0][1]">
    <Navbar expand="lg" color-scheme="light" class="bg-light">
      <Container fluid>
        <NavbarBrand href="#">{{ c[25] }}</NavbarBrand>
        <NavbarToggler @click="vis[0] = !vis[0]" />
        <Collapse class="navbar-collapse" :visible="vis[0]">
          <NavbarNav>
            <NavItem>
              <NavLink href="#" active> {{ c[26] }} </NavLink>
            </NavItem>
            <NavItem>
              <NavLink href="#">{{ c[27] }}</NavLink>
            </NavItem>
            <Dropdown variant="nav-item" :popper="false">
              <DropdownToggle color="secondary">{{ c[28] }}</DropdownToggle>
              <DropdownMenu>
                <DropdownItem v-for="t in dropdownItems" :key="t" href="#">{{ t }}</DropdownItem>
                <DropdownDivider />
                <DropdownItem href="#">{{ c[31] }}</DropdownItem>
              </DropdownMenu>
            </Dropdown>
            <NavItem>
              <NavLink href="#" disabled> {{ c[32] }} </NavLink>
            </NavItem>
          </NavbarNav>
          <Form class="d-flex">
            <FormInput type="search" class="me-2" :placeholder="c[33]" />
            <Button type="submit" color="success" variant="outline">{{ c[33] }}</Button>
          </Form>
        </Collapse>
      </Container>
    </Navbar>
  </TestDocCard>
  <h3 id="brand">Brand</h3>
  <TestDocCard :htm="ex[1][0]" :pug="ex[1][1]">
    <Navbar color-scheme="light" class="bg-light">
      <Container fluid>
        <NavbarBrand href="#">{{ c[25] }}</NavbarBrand>
      </Container>
    </Navbar>
    <br />
    <Navbar color-scheme="light" class="bg-light">
      <Container fluid>
        <NavbarBrand class="mb-0 h1">{{ c[25] }}</NavbarBrand>
      </Container>
    </Navbar>
  </TestDocCard>
  <TestDocCard
    v-for="b in brandImgs"
    :key="b.exIdx"
    :htm="ex[b.exIdx][0]"
    :pug="ex[b.exIdx][1]"
  >
    <Navbar color-scheme="light" class="bg-light">
      <Container fluid>
        <NavbarBrand href="#">
          <img :src="signetImg" alt="" width="22" height="24" :class="b.cls" />
          {{ b.text }}
        </NavbarBrand>
      </Container>
    </Navbar>
  </TestDocCard>
  <h3 id="nav">Nav</h3>
  <TestDocCard :htm="ex[4][0]" :pug="ex[4][1]">
    <Navbar expand="lg" color-scheme="light" class="bg-light">
      <Container fluid>
        <NavbarBrand href="#">{{ c[25] }}</NavbarBrand>
        <NavbarToggler
          :aria-label="c[35]"
          aria-expanded="{visible}"
          @click="vis[1] = !vis[1]"
        />
        <Collapse class="navbar-collapse" :visible="vis[1]">
          <NavbarNav>
            <NavItem v-for="item in navLinks" :key="item.text">
              <NavLink href="#" :active="item.active" :disabled="item.disabled">{{
                item.hText
              }}</NavLink>
            </NavItem>
          </NavbarNav>
        </Collapse>
      </Container>
    </Navbar>
  </TestDocCard>
  <TestDocCard :htm="ex[5][0]" :pug="ex[5][1]">
    <Navbar expand="lg" color-scheme="light" class="bg-light">
      <Container fluid>
        <NavbarBrand href="#">{{ c[25] }}</NavbarBrand>
        <NavbarToggler
          :aria-label="c[35]"
          aria-expanded="{visible}"
          @click="vis[2] = !vis[2]"
        />
        <Collapse class="navbar-collapse" :visible="vis[2]">
          <NavbarNav as="nav">
            <NavLink
              v-for="item in navLinks"
              :key="item.text"
              href="#"
              :active="item.active"
              :disabled="item.disabled"
              >{{ item.hText }}</NavLink
            >
          </NavbarNav>
        </Collapse>
      </Container>
    </Navbar>
  </TestDocCard>
  <TestDocCard :htm="ex[6][0]" :pug="ex[6][1]">
    <Navbar expand="lg" color-scheme="light" class="bg-light">
      <Container fluid>
        <NavbarBrand href="#">{{ c[25] }}</NavbarBrand>
        <NavbarToggler
          :aria-label="c[35]"
          aria-expanded="{visible}"
          @click="vis[3] = !vis[3]"
        />
        <Collapse class="navbar-collapse" :visible="vis[3]">
          <NavbarNav>
            <NavItem v-for="item in navLinks.slice(0, 3)" :key="item.text">
              <NavLink href="#" :active="item.active">{{ item.hText }}</NavLink>
            </NavItem>
            <Dropdown variant="nav-item" :popper="false">
              <DropdownToggle>{{ c[38] }}</DropdownToggle>
              <DropdownMenu>
                <DropdownItem v-for="t in dropdownItems" :key="t" href="#">{{ t }}</DropdownItem>
                <DropdownDivider />
                <DropdownItem href="#">{{ c[31] }}</DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </NavbarNav>
        </Collapse>
      </Container>
    </Navbar>
  </TestDocCard>
  <h3 id="forms">Forms</h3>
  <TestDocCard
    v-for="f in [7, 8]"
    :key="f"
    :htm="ex[f][0]"
    :pug="ex[f][1]"
  >
    <Navbar color-scheme="light" class="bg-light">
      <Container fluid>
        <NavbarBrand v-if="f === 8" href="#">{{ c[25] }}</NavbarBrand>
        <Form class="d-flex">
          <FormInput type="search" class="me-2" :placeholder="c[33]" />
          <Button type="submit" color="success" variant="outline">{{ c[33] }}</Button>
        </Form>
      </Container>
    </Navbar>
  </TestDocCard>
  <TestDocCard :htm="ex[9][0]" :pug="ex[9][1]">
    <Navbar color-scheme="light" class="bg-light">
      <Form class="container-fluid">
        <InputGroup>
          <InputGroupText id="basic-addon1">@</InputGroupText>
          <FormInput :placeholder="c[39]" :aria-label="c[39]" aria-describedby="basic-addon1" />
        </InputGroup>
      </Form>
    </Navbar>
  </TestDocCard>
  <TestDocCard :htm="ex[10][0]" :pug="ex[10][1]">
    <Navbar color-scheme="light" class="bg-light">
      <Form class="container-fluid justify-content-start">
        <Button type="button" color="success" variant="outline" class="me-2">{{ c[40] }}</Button>
        <Button type="button" color="secondary" variant="outline" size="sm">{{ c[41] }}</Button>
      </Form>
    </Navbar>
  </TestDocCard>
  <h3 id="text">Text</h3>
  <TestDocCard :htm="ex[11][0]" :pug="ex[11][1]">
    <Navbar color-scheme="light" class="bg-light">
      <Container fluid>
        <NavbarText>{{ c[42] }}</NavbarText>
      </Container>
    </Navbar>
  </TestDocCard>
  <h2 id="color-schemes">Color schemes</h2>
  <TestDocCard :htm="ex[12][0]" :pug="ex[12][1]">
    <template v-for="(cs, idx) in colorSchemes" :key="idx">
      <br v-if="idx" />
      <Navbar expand="lg" :color-scheme="cs.scheme" :class="cs.cls" :style="cs.style">
        <Container fluid>
          <NavbarBrand href="#">{{ c[25] }}</NavbarBrand>
          <NavbarToggler
            :aria-label="c[35]"
            aria-expanded="{visible}"
            @click="vis[4] = !vis[4]"
          />
          <Collapse class="navbar-collapse" :visible="vis[4]">
            <NavbarNav>
              <NavItem>
                <NavLink href="#" active> {{ c[26] }} </NavLink>
              </NavItem>
              <NavItem>
                <NavLink href="#">{{ c[27] }}</NavLink>
              </NavItem>
              <Dropdown variant="nav-item" :popper="false">
                <DropdownToggle color="secondary">{{ c[28] }}</DropdownToggle>
                <DropdownMenu>
                  <DropdownItem v-for="t in dropdownItems" :key="t" href="#">{{ t }}</DropdownItem>
                  <DropdownDivider />
                  <DropdownItem href="#">{{ c[31] }}</DropdownItem>
                </DropdownMenu>
              </Dropdown>
              <NavItem>
                <NavLink href="#" disabled> {{ c[32] }} </NavLink>
              </NavItem>
            </NavbarNav>
            <Form class="d-flex">
              <FormInput type="search" class="me-2" :placeholder="c[33]" />
              <Button type="submit" :color="cs.btn" variant="outline">{{ c[33] }}</Button>
            </Form>
          </Collapse>
        </Container>
      </Navbar>
    </template>
  </TestDocCard>
  <h2 id="containers">Containers</h2>
  <TestDocCard :htm="ex[13][0]" :pug="ex[13][1]">
    <Container>
      <Navbar color-scheme="light" class="bg-light">
        <Container fluid>
          <NavbarBrand href="#">{{ c[25] }}</NavbarBrand>
        </Container>
      </Navbar>
    </Container>
  </TestDocCard>
  <TestDocCard :htm="ex[14][0]" :pug="ex[14][1]">
    <Navbar color-scheme="light" class="bg-light">
      <Container breakpoint="md">
        <NavbarBrand href="#">{{ c[25] }}</NavbarBrand>
      </Container>
    </Navbar>
  </TestDocCard>
  <h2 id="placement">Placement</h2>
  <TestDocCard
    v-for="p in placements"
    :key="p.exIdx"
    :htm="ex[p.exIdx][0]"
    :pug="ex[p.exIdx][1]"
  >
    <div
      v-if="p.wrap"
      class="position-relative overflow-hidden"
      style="height: 60px; transform: translate(0)"
    >
      <Navbar color-scheme="light" class="bg-light" :placement="p.placement">
        <Container fluid>
          <NavbarBrand href="#">{{ p.text }}</NavbarBrand>
        </Container>
      </Navbar>
    </div>
    <Navbar v-else color-scheme="light" class="bg-light" :placement="p.placement">
      <Container fluid>
        <NavbarBrand href="#">{{ p.text }}</NavbarBrand>
      </Container>
    </Navbar>
  </TestDocCard>
  <h2 id="responsive-behaviors">Responsive behaviors</h2>
  <h3 id="toggler">Toggler</h3>
  <TestDocCard
    v-for="t in togglers"
    :key="t.exIdx"
    :htm="ex[t.exIdx][0]"
    :pug="ex[t.exIdx][1]"
  >
    <Navbar expand="lg" color-scheme="light" class="bg-light">
      <Container fluid>
        <NavbarBrand v-if="t.pos === 1" href="#">{{ c[25] }}</NavbarBrand>
        <NavbarToggler
          :aria-label="c[35]"
          aria-expanded="{visible}"
          @click="vis[t.visIdx] = !vis[t.visIdx]"
        />
        <NavbarBrand v-if="t.pos === 2" href="#">{{ c[25] }}</NavbarBrand>
        <Collapse class="navbar-collapse" :visible="vis[t.visIdx]">
          <NavbarBrand v-if="t.pos === 0" href="#">{{ c[47] }}</NavbarBrand>
          <NavbarNav class="me-auto mb-2 mb-lg-0">
            <NavItem v-for="item in basicNavLinks" :key="item.text">
              <NavLink href="#" :active="item.active" :disabled="item.disabled">{{
                item.hText
              }}</NavLink>
            </NavItem>
          </NavbarNav>
          <Form class="d-flex">
            <FormInput type="search" class="me-2" :placeholder="c[33]" />
            <Button type="submit" color="success" variant="outline">{{ c[33] }}</Button>
          </Form>
        </Collapse>
      </Container>
    </Navbar>
  </TestDocCard>
  <h3 id="external-content">External content</h3>
  <TestDocCard :htm="ex[22][0]" :pug="ex[22][1]">
    <Collapse id="navbarToggleExternalContent" :visible="vis[8]" data-theme="dark">
      <div class="bg-dark p-4">
        <h5 class="text-body-emphasis h4">{{ c[48] }}</h5>
        <span class="text-body-secondary">{{ c[49] }}</span>
      </div>
    </Collapse>
    <Navbar color-scheme="dark" class="bg-dark">
      <Container fluid>
        <NavbarToggler
          aria-controls="navbarToggleExternalContent"
          :aria-label="c[35]"
          @click="vis[8] = !vis[8]"
        />
      </Container>
    </Navbar>
  </TestDocCard>
  <h3 id="offcanvas">Offcanvas</h3>
  <TestDocCard
    v-for="o in offcanvases"
    :key="o.exIdx"
    :htm="ex[o.exIdx][0]"
    :pug="ex[o.exIdx][1]"
  >
    <Navbar color-scheme="light" class="bg-light" :expand="o.expand">
      <Container fluid>
        <NavbarBrand>{{ c[50] }}</NavbarBrand>
        <NavbarToggler
          :aria-controls="o.id"
          :aria-label="c[35]"
          @click="vis[o.visIdx] = !vis[o.visIdx]"
        />
        <Offcanvas
          :id="o.id"
          placement="end"
          :visible="vis[o.visIdx]"
          @hide="vis[o.visIdx] = false"
        >
          <OffcanvasHeader>
            <OffcanvasTitle>{{ c[51] }}</OffcanvasTitle>
            <CloseButton class="text-reset" @click="vis[o.visIdx] = false" />
          </OffcanvasHeader>
          <OffcanvasBody>
            <NavbarNav>
              <NavItem>
                <NavLink href="#" active> {{ c[26] }} </NavLink>
              </NavItem>
              <NavItem>
                <NavLink href="#">{{ c[27] }}</NavLink>
              </NavItem>
              <Dropdown variant="nav-item" :popper="false">
                <DropdownToggle color="secondary">{{ c[28] }}</DropdownToggle>
                <DropdownMenu>
                  <DropdownItem v-for="t in dropdownItems" :key="t" href="#">{{ t }}</DropdownItem>
                  <DropdownDivider />
                  <DropdownItem href="#">{{ c[31] }}</DropdownItem>
                </DropdownMenu>
              </Dropdown>
              <NavItem>
                <NavLink href="#" disabled> {{ c[32] }} </NavLink>
              </NavItem>
            </NavbarNav>
            <Form class="d-flex">
              <FormInput type="search" class="me-2" :placeholder="c[33]" />
              <Button type="submit" color="success" variant="outline"> {{ c[33] }} </Button>
            </Form>
          </OffcanvasBody>
        </Offcanvas>
      </Container>
    </Navbar>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import signetImg from '@/assets/coreui-signet.svg'
import { ref } from 'vue'
import Navbar from '@/coreui/components/Navbar.vue'
import Container from '@/coreui/components/Container.vue'
import NavbarBrand from '@/coreui/components/NavbarBrand.vue'
import NavbarToggler from '@/coreui/components/NavbarToggler.vue'
import Collapse from '@/coreui/components/Collapse.vue'
import NavbarNav from '@/coreui/components/NavbarNav.vue'
import NavItem from '@/coreui/components/NavItem.vue'
import NavLink from '@/coreui/components/NavLink.vue'
import Dropdown from '@/coreui/components/Dropdown.vue'
import DropdownToggle from '@/coreui/components/DropdownToggle.vue'
import DropdownMenu from '@/coreui/components/DropdownMenu.vue'
import DropdownItem from '@/coreui/components/DropdownItem.vue'
import DropdownDivider from '@/coreui/components/DropdownDivider.vue'
import Form from '@/coreui/components/Form.vue'
import FormInput from '@/coreui/components/FormInput.vue'
import Button from '@/coreui/components/Button.vue'
import InputGroup from '@/coreui/components/InputGroup.vue'
import InputGroupText from '@/coreui/components/InputGroupText.vue'
import NavbarText from '@/coreui/components/NavbarText.vue'
import Offcanvas from '@/coreui/components/Offcanvas.vue'
import OffcanvasHeader from '@/coreui/components/OffcanvasHeader.vue'
import OffcanvasTitle from '@/coreui/components/OffcanvasTitle.vue'
import CloseButton from '@/coreui/components/CloseButton.vue'
import OffcanvasBody from '@/coreui/components/OffcanvasBody.vue'

const vis = ref([true, true, true, true, true, true, true, true, false, false, false])

const c = [
  'template',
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
    `      <NavbarToggler\n        aria-label="Toggle navigation"\n        aria-expanded="{visible}"\n        @click="visible = !visible"\n      />`,
    `      NavbarToggler(\n        aria-label="Toggle navigation"\n        aria-expanded="{visible}"\n        @click="visible = !visible"\n      )`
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
