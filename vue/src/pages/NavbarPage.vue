<template>
  <h2 id="basic-usage">Basic usage</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CNavbar expand="lg" color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarBrand href="#">Navbar</CNavbarBrand>
        <CNavbarToggler @click="visible1 = !visible1" />
        <CCollapse class="navbar-collapse" :visible="visible1">
          <CNavbarNav>
            <CNavItem>
              <CNavLink href="#" active> Home </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">Link</CNavLink>
            </CNavItem>
            <CDropdown variant="nav-item" :popper="false">
              <CDropdownToggle color="secondary">Dropdown button</CDropdownToggle>
              <CDropdownMenu>
                <CDropdownItem href="#">Action</CDropdownItem>
                <CDropdownItem href="#">Another action</CDropdownItem>
                <CDropdownDivider />
                <CDropdownItem href="#">Something else here</CDropdownItem>
              </CDropdownMenu>
            </CDropdown>
            <CNavItem>
              <CNavLink href="#" disabled> Disabled </CNavLink>
            </CNavItem>
          </CNavbarNav>
          <CForm class="d-flex">
            <CFormInput type="search" class="me-2" placeholder="Search" />
            <CButton type="submit" color="success" variant="outline">Search</CButton>
          </CForm>
        </CCollapse>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <h3 id="brand">Brand</h3>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CNavbar color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarBrand href="#">Navbar</CNavbarBrand>
      </CContainer>
    </CNavbar>
    <br />
    <CNavbar color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarBrand class="mb-0 h1">Navbar</CNavbarBrand>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CNavbar color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarBrand href="#">
          <img :src="signetImg" alt="" width="22" height="24" />
        </CNavbarBrand>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CNavbar color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarBrand href="#">
          <img
            :src="signetImg"
            alt=""
            width="22"
            height="24"
            class="d-inline-block align-top"
          />
          CoreUI
        </CNavbarBrand>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <h3 id="nav">Nav</h3>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CNavbar expand="lg" color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarBrand href="#">Navbar</CNavbarBrand>
        <CNavbarToggler
          aria-label="Toggle navigation"
          aria-expanded="{visible}"
          @click="visible5 = !visible5"
        />
        <CCollapse class="navbar-collapse" :visible="visible5">
          <CNavbarNav>
            <CNavItem>
              <CNavLink href="#" active> Home </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">Features</CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">Pricing</CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#" disabled>Disabled</CNavLink>
            </CNavItem>
          </CNavbarNav>
        </CCollapse>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CNavbar expand="lg" color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarBrand href="#">Navbar</CNavbarBrand>
        <CNavbarToggler
          aria-label="Toggle navigation"
          aria-expanded="{visible}"
          @click="visible6 = !visible6"
        />
        <CCollapse class="navbar-collapse" :visible="visible6">
          <CNavbarNav as="nav">
            <CNavLink href="#" active> Home </CNavLink>
            <CNavLink href="#">Features</CNavLink>
            <CNavLink href="#">Pricing</CNavLink>
            <CNavLink href="#" disabled>Disabled</CNavLink>
          </CNavbarNav>
        </CCollapse>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CNavbar expand="lg" color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarBrand href="#">Navbar</CNavbarBrand>
        <CNavbarToggler
          aria-label="Toggle navigation"
          aria-expanded="{visible}"
          @click="visible7 = !visible7"
        />
        <CCollapse class="navbar-collapse" :visible="visible7">
          <CNavbarNav>
            <CNavItem>
              <CNavLink href="#" active> Home </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">Features</CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">Pricing</CNavLink>
            </CNavItem>
            <CDropdown variant="nav-item" :popper="false">
              <CDropdownToggle>Dropdown link</CDropdownToggle>
              <CDropdownMenu>
                <CDropdownItem href="#">Action</CDropdownItem>
                <CDropdownItem href="#">Another action</CDropdownItem>
                <CDropdownDivider />
                <CDropdownItem href="#">Something else here</CDropdownItem>
              </CDropdownMenu>
            </CDropdown>
          </CNavbarNav>
        </CCollapse>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <h3 id="forms">Forms</h3>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <CNavbar color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CForm class="d-flex">
          <CFormInput type="search" class="me-2" placeholder="Search" />
          <CButton type="submit" color="success" variant="outline">Search</CButton>
        </CForm>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <CNavbar color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarBrand href="#">Navbar</CNavbarBrand>
        <CForm class="d-flex">
          <CFormInput type="search" class="me-2" placeholder="Search" />
          <CButton type="submit" color="success" variant="outline">Search</CButton>
        </CForm>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <CNavbar color-scheme="light" class="bg-light">
      <CForm class="container-fluid">
        <CInputGroup>
          <CInputGroupText id="basic-addon1">@</CInputGroupText>
          <CFormInput placeholder="Username" aria-label="Username" aria-describedby="basic-addon1" />
        </CInputGroup>
      </CForm>
    </CNavbar>
  </TestDocCard>
  <TestDocCard :code="example11Code" :pug-code="example11PugCode">
    <CNavbar color-scheme="light" class="bg-light">
      <CForm class="container-fluid justify-content-start">
        <CButton type="button" color="success" variant="outline" class="me-2">Main button</CButton>
        <CButton type="button" color="secondary" variant="outline" size="sm">Smaller button</CButton>
      </CForm>
    </CNavbar>
  </TestDocCard>
  <h3 id="text">Text</h3>
  <TestDocCard :code="example12Code" :pug-code="example12PugCode">
    <CNavbar color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarText>Navbar text with an inline element</CNavbarText>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <h2 id="color-schemes">Color schemes</h2>
  <TestDocCard :code="example13Code" :pug-code="example13PugCode">
    <CNavbar expand="lg" color-scheme="dark" class="bg-dark">
      <CContainer fluid>
        <CNavbarBrand href="#">Navbar</CNavbarBrand>
        <CNavbarToggler
          aria-label="Toggle navigation"
          aria-expanded="{visible}"
          @click="visible13 = !visible13"
        />
        <CCollapse class="navbar-collapse" :visible="visible13">
          <CNavbarNav>
            <CNavItem>
              <CNavLink href="#" active> Home </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">Link</CNavLink>
            </CNavItem>
            <CDropdown variant="nav-item" :popper="false">
              <CDropdownToggle color="secondary">Dropdown button</CDropdownToggle>
              <CDropdownMenu>
                <CDropdownItem href="#">Action</CDropdownItem>
                <CDropdownItem href="#">Another action</CDropdownItem>
                <CDropdownDivider />
                <CDropdownItem href="#">Something else here</CDropdownItem>
              </CDropdownMenu>
            </CDropdown>
            <CNavItem>
              <CNavLink href="#" disabled> Disabled </CNavLink>
            </CNavItem>
          </CNavbarNav>
          <CForm class="d-flex">
            <CFormInput type="search" class="me-2" placeholder="Search" />
            <CButton type="submit" color="light" variant="outline">Search</CButton>
          </CForm>
        </CCollapse>
      </CContainer>
    </CNavbar>
    <br />
    <CNavbar expand="lg" color-scheme="dark" class="bg-primary">
      <CContainer fluid>
        <CNavbarBrand href="#">Navbar</CNavbarBrand>
        <CNavbarToggler
          aria-label="Toggle navigation"
          aria-expanded="{visible}"
          @click="visible13 = !visible13"
        />
        <CCollapse class="navbar-collapse" :visible="visible13">
          <CNavbarNav>
            <CNavItem>
              <CNavLink href="#" active> Home </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">Link</CNavLink>
            </CNavItem>
            <CDropdown variant="nav-item" :popper="false">
              <CDropdownToggle color="secondary">Dropdown button</CDropdownToggle>
              <CDropdownMenu>
                <CDropdownItem href="#">Action</CDropdownItem>
                <CDropdownItem href="#">Another action</CDropdownItem>
                <CDropdownDivider />
                <CDropdownItem href="#">Something else here</CDropdownItem>
              </CDropdownMenu>
            </CDropdown>
            <CNavItem>
              <CNavLink href="#" disabled> Disabled </CNavLink>
            </CNavItem>
          </CNavbarNav>
          <CForm class="d-flex">
            <CFormInput type="search" class="me-2" placeholder="Search" />
            <CButton type="submit" color="light" variant="outline">Search</CButton>
          </CForm>
        </CCollapse>
      </CContainer>
    </CNavbar>
    <br />
    <CNavbar expand="lg" color-scheme="light" style="background-color: #e3f2fd">
      <CContainer fluid>
        <CNavbarBrand href="#">Navbar</CNavbarBrand>
        <CNavbarToggler
          aria-label="Toggle navigation"
          aria-expanded="{visible}"
          @click="visible13 = !visible13"
        />
        <CCollapse class="navbar-collapse" :visible="visible13">
          <CNavbarNav>
            <CNavItem>
              <CNavLink href="#" active> Home </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">Link</CNavLink>
            </CNavItem>
            <CDropdown variant="nav-item" :popper="false">
              <CDropdownToggle color="secondary">Dropdown button</CDropdownToggle>
              <CDropdownMenu>
                <CDropdownItem href="#">Action</CDropdownItem>
                <CDropdownItem href="#">Another action</CDropdownItem>
                <CDropdownDivider />
                <CDropdownItem href="#">Something else here</CDropdownItem>
              </CDropdownMenu>
            </CDropdown>
            <CNavItem>
              <CNavLink href="#" disabled> Disabled </CNavLink>
            </CNavItem>
          </CNavbarNav>
          <CForm class="d-flex">
            <CFormInput type="search" class="me-2" placeholder="Search" />
            <CButton type="submit" color="primary" variant="outline">Search</CButton>
          </CForm>
        </CCollapse>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <h2 id="containers">Containers</h2>
  <TestDocCard :code="example14Code" :pug-code="example14PugCode">
    <CContainer>
      <CNavbar color-scheme="light" class="bg-light">
        <CContainer fluid>
          <CNavbarBrand href="#">Navbar</CNavbarBrand>
        </CContainer>
      </CNavbar>
    </CContainer>
  </TestDocCard>
  <TestDocCard :code="example15Code" :pug-code="example15PugCode">
    <CNavbar color-scheme="light" class="bg-light">
      <CContainer breakpoint="md">
        <CNavbarBrand href="#">Navbar</CNavbarBrand>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <h2 id="placement">Placement</h2>
  <TestDocCard :code="example16Code" :pug-code="example16PugCode">
    <CNavbar color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarBrand href="#">Default</CNavbarBrand>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <TestDocCard :code="example17Code" :pug-code="example17PugCode">
    <div class="position-relative overflow-hidden" style="height: 60px; transform: translate(0)">
      <CNavbar color-scheme="light" class="bg-light" placement="fixed-top">
        <CContainer fluid>
          <CNavbarBrand href="#">Fixed top</CNavbarBrand>
        </CContainer>
      </CNavbar>
    </div>
  </TestDocCard>
  <TestDocCard :code="example18Code" :pug-code="example18PugCode">
    <div class="position-relative overflow-hidden" style="height: 60px; transform: translate(0)">
      <CNavbar color-scheme="light" class="bg-light" placement="fixed-bottom">
        <CContainer fluid>
          <CNavbarBrand href="#">Fixed bottom</CNavbarBrand>
        </CContainer>
      </CNavbar>
    </div>
  </TestDocCard>
  <TestDocCard :code="example19Code" :pug-code="example19PugCode">
    <CNavbar color-scheme="light" class="bg-light" placement="sticky-top">
      <CContainer fluid>
        <CNavbarBrand href="#">Sticky top</CNavbarBrand>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <h2 id="responsive-behaviors">Responsive behaviors</h2>
  <h3 id="toggler">Toggler</h3>
  <TestDocCard :code="example20Code" :pug-code="example20PugCode">
    <CNavbar expand="lg" color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarToggler
          aria-label="Toggle navigation"
          aria-expanded="{visible}"
          @click="visible20 = !visible20"
        />
        <CCollapse class="navbar-collapse" :visible="visible20">
          <CNavbarBrand href="#">Hidden brand</CNavbarBrand>
          <CNavbarNav class="me-auto mb-2 mb-lg-0">
            <CNavItem>
              <CNavLink href="#" active> Home </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">Link</CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#" disabled> Disabled </CNavLink>
            </CNavItem>
          </CNavbarNav>
          <CForm class="d-flex">
            <CFormInput type="search" class="me-2" placeholder="Search" />
            <CButton type="submit" color="success" variant="outline">Search</CButton>
          </CForm>
        </CCollapse>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <TestDocCard :code="example21Code" :pug-code="example21PugCode">
    <CNavbar expand="lg" color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarBrand href="#">Navbar</CNavbarBrand>
        <CNavbarToggler
          aria-label="Toggle navigation"
          aria-expanded="{visible}"
          @click="visible21 = !visible21"
        />
        <CCollapse class="navbar-collapse" :visible="visible21">
          <CNavbarNav class="me-auto mb-2 mb-lg-0">
            <CNavItem>
              <CNavLink href="#" active> Home </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">Link</CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#" disabled> Disabled </CNavLink>
            </CNavItem>
          </CNavbarNav>
          <CForm class="d-flex">
            <CFormInput type="search" class="me-2" placeholder="Search" />
            <CButton type="submit" color="success" variant="outline">Search</CButton>
          </CForm>
        </CCollapse>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <TestDocCard :code="example22Code" :pug-code="example22PugCode">
    <CNavbar expand="lg" color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarToggler
          aria-label="Toggle navigation"
          aria-expanded="{visible}"
          @click="visible22 = !visible22"
        />
        <CNavbarBrand href="#">Navbar</CNavbarBrand>
        <CCollapse class="navbar-collapse" :visible="visible22">
          <CNavbarNav class="me-auto mb-2 mb-lg-0">
            <CNavItem>
              <CNavLink href="#" active> Home </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">Link</CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#" disabled> Disabled </CNavLink>
            </CNavItem>
          </CNavbarNav>
          <CForm class="d-flex">
            <CFormInput type="search" class="me-2" placeholder="Search" />
            <CButton type="submit" color="success" variant="outline">Search</CButton>
          </CForm>
        </CCollapse>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <h3 id="external-content">External content</h3>
  <TestDocCard :code="example23Code" :pug-code="example23PugCode">
    <CCollapse
      id="navbarToggleExternalContent"
      :visible="visibleExternalContent"
      data-theme="dark"
    >
      <div class="bg-dark p-4">
        <h5 class="text-body-emphasis h4">Collapsed content</h5>
        <span class="text-body-secondary">Toggleable via the navbar brand.</span>
      </div>
    </CCollapse>
    <CNavbar color-scheme="dark" class="bg-dark">
      <CContainer fluid>
        <CNavbarToggler
          aria-controls="navbarToggleExternalContent"
          aria-label="Toggle navigation"
          @click="visibleExternalContent = !visibleExternalContent"
        />
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <h3 id="offcanvas">Offcanvas</h3>
  <TestDocCard :code="example24Code" :pug-code="example24PugCode">
    <CNavbar color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarBrand>Offcanvas navbar</CNavbarBrand>
        <CNavbarToggler
          aria-controls="offcanvasNavbar"
          aria-label="Toggle navigation"
          @click="visibleOffcanvas = !visibleOffcanvas"
        />
        <COffcanvas
          id="offcanvasNavbar"
          placement="end"
          :visible="visibleOffcanvas"
          @hide="visibleOffcanvas = false"
        >
          <COffcanvasHeader>
            <COffcanvasTitle>Offcanvas</COffcanvasTitle>
            <CCloseButton class="text-reset" @click="visibleOffcanvas = false" />
          </COffcanvasHeader>
          <COffcanvasBody>
            <CNavbarNav>
              <CNavItem>
                <CNavLink href="#" active> Home </CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink href="#">Link</CNavLink>
              </CNavItem>
              <CDropdown variant="nav-item" :popper="false">
                <CDropdownToggle color="secondary">Dropdown button</CDropdownToggle>
                <CDropdownMenu>
                  <CDropdownItem href="#">Action</CDropdownItem>
                  <CDropdownItem href="#">Another action</CDropdownItem>
                  <CDropdownDivider />
                  <CDropdownItem href="#">Something else here</CDropdownItem>
                </CDropdownMenu>
              </CDropdown>
              <CNavItem>
                <CNavLink href="#" disabled> Disabled </CNavLink>
              </CNavItem>
            </CNavbarNav>
            <CForm class="d-flex">
              <CFormInput type="search" class="me-2" placeholder="Search" />
              <CButton type="submit" color="success" variant="outline"> Search </CButton>
            </CForm>
          </COffcanvasBody>
        </COffcanvas>
      </CContainer>
    </CNavbar>
  </TestDocCard>
  <TestDocCard :code="example25Code" :pug-code="example25PugCode">
    <CNavbar color-scheme="light" class="bg-light" expand="xxl">
      <CContainer fluid>
        <CNavbarBrand>Offcanvas navbar</CNavbarBrand>
        <CNavbarToggler
          aria-controls="offcanvasNavbar2"
          aria-label="Toggle navigation"
          @click="visibleOffcanvas2 = !visibleOffcanvas2"
        />
        <COffcanvas
          id="offcanvasNavbar2"
          placement="end"
          :visible="visibleOffcanvas2"
          @hide="visibleOffcanvas2 = false"
        >
          <COffcanvasHeader>
            <COffcanvasTitle>Offcanvas</COffcanvasTitle>
            <CCloseButton class="text-reset" @click="visibleOffcanvas2 = false" />
          </COffcanvasHeader>
          <COffcanvasBody>
            <CNavbarNav>
              <CNavItem>
                <CNavLink href="#" active> Home </CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink href="#">Link</CNavLink>
              </CNavItem>
              <CDropdown variant="nav-item" :popper="false">
                <CDropdownToggle color="secondary">Dropdown button</CDropdownToggle>
                <CDropdownMenu>
                  <CDropdownItem href="#">Action</CDropdownItem>
                  <CDropdownItem href="#">Another action</CDropdownItem>
                  <CDropdownDivider />
                  <CDropdownItem href="#">Something else here</CDropdownItem>
                </CDropdownMenu>
              </CDropdown>
              <CNavItem>
                <CNavLink href="#" disabled> Disabled </CNavLink>
              </CNavItem>
            </CNavbarNav>
            <CForm class="d-flex">
              <CFormInput type="search" class="me-2" placeholder="Search" />
              <CButton type="submit" color="success" variant="outline"> Search </CButton>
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

// example 1 (renamed: visible->visible1)
const visible1 = ref(true)

// example 5 (renamed: visible->visible5)
const visible5 = ref(true)

// example 6 (renamed: visible->visible6)
const visible6 = ref(true)

// example 7 (renamed: visible->visible7)
const visible7 = ref(true)

// example 13 (renamed: visible->visible13)
const visible13 = ref(true)

// example 20 (renamed: visible->visible20)
const visible20 = ref(true)

// example 21 (renamed: visible->visible21)
const visible21 = ref(true)

// example 22 (renamed: visible->visible22)
const visible22 = ref(true)

// example 23
const visibleExternalContent = ref(false)

// example 24
const visibleOffcanvas = ref(false)

// example 25
const visibleOffcanvas2 = ref(false)

// ---- example code: generated verbatim from doc/navbar.md; do not edit by hand ----
const example1Code = `<template>
  <CNavbar expand="lg" color-scheme="light" class="bg-light">
    <CContainer fluid>
      <CNavbarBrand href="#">Navbar</CNavbarBrand>
      <CNavbarToggler @click="visible = !visible" />
      <CCollapse class="navbar-collapse" :visible="visible">
        <CNavbarNav>
          <CNavItem>
            <CNavLink href="#" active> Home </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#">Link</CNavLink>
          </CNavItem>
          <CDropdown variant="nav-item" :popper="false">
            <CDropdownToggle color="secondary">Dropdown button</CDropdownToggle>
            <CDropdownMenu>
              <CDropdownItem href="#">Action</CDropdownItem>
              <CDropdownItem href="#">Another action</CDropdownItem>
              <CDropdownDivider />
              <CDropdownItem href="#">Something else here</CDropdownItem>
            </CDropdownMenu>
          </CDropdown>
          <CNavItem>
            <CNavLink href="#" disabled> Disabled </CNavLink>
          </CNavItem>
        </CNavbarNav>
        <CForm class="d-flex">
          <CFormInput type="search" class="me-2" placeholder="Search" />
          <CButton type="submit" color="success" variant="outline">Search</CButton>
        </CForm>
      </CCollapse>
    </CContainer>
  </CNavbar>
</template>

<script setup>
import {
  CNavbar,
  CContainer,
  CNavbarBrand,
  CNavbarToggler,
  CCollapse,
  CNavbarNav,
  CNavItem,
  CNavLink,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CForm,
  CFormInput,
  CButton,
} from '@coreui/vue'
import { ref } from 'vue'
const visible = ref(true)
<\/script>`

const example1PugCode = `<template lang="pug">
  CNavbar.bg-light(expand="lg" color-scheme="light")
    CContainer(fluid)
      CNavbarBrand(href="#") Navbar
      CNavbarToggler(@click="visible = !visible")
      CCollapse.navbar-collapse(:visible="visible")
        CNavbarNav
          CNavItem
            CNavLink(href="#" active) Home
          CNavItem
            CNavLink(href="#") Link
          CDropdown(variant="nav-item" :popper="false")
            CDropdownToggle(color="secondary") Dropdown button
            CDropdownMenu
              CDropdownItem(href="#") Action
              CDropdownItem(href="#") Another action
              CDropdownDivider
              CDropdownItem(href="#") Something else here
          CNavItem
            CNavLink(href="#" disabled) Disabled
        CForm.d-flex
          CFormInput.me-2(type="search" placeholder="Search")
          CButton(type="submit" color="success" variant="outline") Search
</template>

<script setup>
import {
  CNavbar,
  CContainer,
  CNavbarBrand,
  CNavbarToggler,
  CCollapse,
  CNavbarNav,
  CNavItem,
  CNavLink,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CForm,
  CFormInput,
  CButton,
} from '@coreui/vue'
import { ref } from 'vue'
const visible = ref(true)
<\/script>`

const example2Code = `<template>
  <CNavbar color-scheme="light" class="bg-light">
    <CContainer fluid>
      <CNavbarBrand href="#">Navbar</CNavbarBrand>
    </CContainer>
  </CNavbar>
  <br />
  <CNavbar color-scheme="light" class="bg-light">
    <CContainer fluid>
      <CNavbarBrand class="mb-0 h1">Navbar</CNavbarBrand>
    </CContainer>
  </CNavbar>
</template>

<script setup>
import { CNavbar, CContainer, CNavbarBrand } from '@coreui/vue'
<\/script>`

const example2PugCode = `<template lang="pug">
  CNavbar.bg-light(color-scheme="light")
    CContainer(fluid)
      CNavbarBrand(href="#") Navbar
  br
  CNavbar.bg-light(color-scheme="light")
    CContainer(fluid)
      CNavbarBrand.mb-0.h1 Navbar
</template>

<script setup>
import { CNavbar, CContainer, CNavbarBrand } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <CNavbar color-scheme="light" class="bg-light">
    <CContainer fluid>
      <CNavbarBrand href="#">
        <img src="/assets/brand/coreui-signet.svg" alt="" width="22" height="24" />
      </CNavbarBrand>
    </CContainer>
  </CNavbar>
</template>

<script setup>
import { CNavbar, CContainer, CNavbarBrand } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  CNavbar.bg-light(color-scheme="light")
    CContainer(fluid)
      CNavbarBrand(href="#")
        img(src="/assets/brand/coreui-signet.svg" alt="" width="22" height="24")
</template>

<script setup>
import { CNavbar, CContainer, CNavbarBrand } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CNavbar color-scheme="light" class="bg-light">
    <CContainer fluid>
      <CNavbarBrand href="#">
        <img
          src="/assets/brand/coreui-signet.svg"
          alt=""
          width="22"
          height="24"
          class="d-inline-block align-top"
        />
        CoreUI
      </CNavbarBrand>
    </CContainer>
  </CNavbar>
</template>

<script setup>
import { CNavbar, CContainer, CNavbarBrand } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  CNavbar.bg-light(color-scheme="light")
    CContainer(fluid)
      CNavbarBrand(href="#")
        img.d-inline-block.align-top(
          src="/assets/brand/coreui-signet.svg"
          alt=""
          width="22"
          height="24"
        )
        |  CoreUI
</template>

<script setup>
import { CNavbar, CContainer, CNavbarBrand } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CNavbar expand="lg" color-scheme="light" class="bg-light">
    <CContainer fluid>
      <CNavbarBrand href="#">Navbar</CNavbarBrand>
      <CNavbarToggler
        aria-label="Toggle navigation"
        aria-expanded="{visible}"
        @click="visible = !visible"
      />
      <CCollapse class="navbar-collapse" :visible="visible">
        <CNavbarNav>
          <CNavItem>
            <CNavLink href="#" active> Home </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#">Features</CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#">Pricing</CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#" disabled>Disabled</CNavLink>
          </CNavItem>
        </CNavbarNav>
      </CCollapse>
    </CContainer>
  </CNavbar>
</template>

<script setup>
import {
  CNavbar,
  CContainer,
  CNavbarBrand,
  CNavbarToggler,
  CCollapse,
  CNavbarNav,
  CNavItem,
  CNavLink,
} from '@coreui/vue'
import { ref } from 'vue'
const visible = ref(true)
<\/script>`

const example5PugCode = `<template lang="pug">
  CNavbar.bg-light(expand="lg" color-scheme="light")
    CContainer(fluid)
      CNavbarBrand(href="#") Navbar
      CNavbarToggler(
        aria-label="Toggle navigation"
        aria-expanded="{visible}"
        @click="visible = !visible"
      )
      CCollapse.navbar-collapse(:visible="visible")
        CNavbarNav
          CNavItem
            CNavLink(href="#" active) Home
          CNavItem
            CNavLink(href="#") Features
          CNavItem
            CNavLink(href="#") Pricing
          CNavItem
            CNavLink(href="#" disabled) Disabled
</template>

<script setup>
import {
  CNavbar,
  CContainer,
  CNavbarBrand,
  CNavbarToggler,
  CCollapse,
  CNavbarNav,
  CNavItem,
  CNavLink,
} from '@coreui/vue'
import { ref } from 'vue'
const visible = ref(true)
<\/script>`

const example6Code = `<template>
  <CNavbar expand="lg" color-scheme="light" class="bg-light">
    <CContainer fluid>
      <CNavbarBrand href="#">Navbar</CNavbarBrand>
      <CNavbarToggler
        aria-label="Toggle navigation"
        aria-expanded="{visible}"
        @click="visible = !visible"
      />
      <CCollapse class="navbar-collapse" :visible="visible">
        <CNavbarNav as="nav">
          <CNavLink href="#" active> Home </CNavLink>
          <CNavLink href="#">Features</CNavLink>
          <CNavLink href="#">Pricing</CNavLink>
          <CNavLink href="#" disabled>Disabled</CNavLink>
        </CNavbarNav>
      </CCollapse>
    </CContainer>
  </CNavbar>
</template>

<script setup>
import {
  CNavbar,
  CContainer,
  CNavbarBrand,
  CNavbarToggler,
  CCollapse,
  CNavbarNav,
  CNavLink,
} from '@coreui/vue'
import { ref } from 'vue'
const visible = ref(true)
<\/script>`

const example6PugCode = `<template lang="pug">
  CNavbar.bg-light(expand="lg" color-scheme="light")
    CContainer(fluid)
      CNavbarBrand(href="#") Navbar
      CNavbarToggler(
        aria-label="Toggle navigation"
        aria-expanded="{visible}"
        @click="visible = !visible"
      )
      CCollapse.navbar-collapse(:visible="visible")
        CNavbarNav(as="nav")
          CNavLink(href="#" active) Home
          CNavLink(href="#") Features
          CNavLink(href="#") Pricing
          CNavLink(href="#" disabled) Disabled
</template>

<script setup>
import {
  CNavbar,
  CContainer,
  CNavbarBrand,
  CNavbarToggler,
  CCollapse,
  CNavbarNav,
  CNavLink,
} from '@coreui/vue'
import { ref } from 'vue'
const visible = ref(true)
<\/script>`

const example7Code = `<template>
  <CNavbar expand="lg" color-scheme="light" class="bg-light">
    <CContainer fluid>
      <CNavbarBrand href="#">Navbar</CNavbarBrand>
      <CNavbarToggler
        aria-label="Toggle navigation"
        aria-expanded="{visible}"
        @click="visible = !visible"
      />
      <CCollapse class="navbar-collapse" :visible="visible">
        <CNavbarNav>
          <CNavItem>
            <CNavLink href="#" active> Home </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#">Features</CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#">Pricing</CNavLink>
          </CNavItem>
          <CDropdown variant="nav-item" :popper="false">
            <CDropdownToggle>Dropdown link</CDropdownToggle>
            <CDropdownMenu>
              <CDropdownItem href="#">Action</CDropdownItem>
              <CDropdownItem href="#">Another action</CDropdownItem>
              <CDropdownDivider />
              <CDropdownItem href="#">Something else here</CDropdownItem>
            </CDropdownMenu>
          </CDropdown>
        </CNavbarNav>
      </CCollapse>
    </CContainer>
  </CNavbar>
</template>

<script setup>
import {
  CNavbar,
  CContainer,
  CNavbarBrand,
  CNavbarToggler,
  CCollapse,
  CNavbarNav,
  CNavItem,
  CNavLink,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
} from '@coreui/vue'
import { ref } from 'vue'
const visible = ref(true)
<\/script>`

const example7PugCode = `<template lang="pug">
  CNavbar.bg-light(expand="lg" color-scheme="light")
    CContainer(fluid)
      CNavbarBrand(href="#") Navbar
      CNavbarToggler(
        aria-label="Toggle navigation"
        aria-expanded="{visible}"
        @click="visible = !visible"
      )
      CCollapse.navbar-collapse(:visible="visible")
        CNavbarNav
          CNavItem
            CNavLink(href="#" active) Home
          CNavItem
            CNavLink(href="#") Features
          CNavItem
            CNavLink(href="#") Pricing
          CDropdown(variant="nav-item" :popper="false")
            CDropdownToggle Dropdown link
            CDropdownMenu
              CDropdownItem(href="#") Action
              CDropdownItem(href="#") Another action
              CDropdownDivider
              CDropdownItem(href="#") Something else here
</template>

<script setup>
import {
  CNavbar,
  CContainer,
  CNavbarBrand,
  CNavbarToggler,
  CCollapse,
  CNavbarNav,
  CNavItem,
  CNavLink,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
} from '@coreui/vue'
import { ref } from 'vue'
const visible = ref(true)
<\/script>`

const example8Code = `<template>
  <CNavbar color-scheme="light" class="bg-light">
    <CContainer fluid>
      <CForm class="d-flex">
        <CFormInput type="search" class="me-2" placeholder="Search" />
        <CButton type="submit" color="success" variant="outline">Search</CButton>
      </CForm>
    </CContainer>
  </CNavbar>
</template>

<script setup>
import { CNavbar, CContainer, CForm, CFormInput, CButton } from '@coreui/vue'
<\/script>`

const example8PugCode = `<template lang="pug">
  CNavbar.bg-light(color-scheme="light")
    CContainer(fluid)
      CForm.d-flex
        CFormInput.me-2(type="search" placeholder="Search")
        CButton(type="submit" color="success" variant="outline") Search
</template>

<script setup>
import { CNavbar, CContainer, CForm, CFormInput, CButton } from '@coreui/vue'
<\/script>`

const example9Code = `<template>
  <CNavbar color-scheme="light" class="bg-light">
    <CContainer fluid>
      <CNavbarBrand href="#">Navbar</CNavbarBrand>
      <CForm class="d-flex">
        <CFormInput type="search" class="me-2" placeholder="Search" />
        <CButton type="submit" color="success" variant="outline">Search</CButton>
      </CForm>
    </CContainer>
  </CNavbar>
</template>

<script setup>
import { CNavbar, CContainer, CNavbarBrand, CForm, CFormInput, CButton } from '@coreui/vue'
<\/script>`

const example9PugCode = `<template lang="pug">
  CNavbar.bg-light(color-scheme="light")
    CContainer(fluid)
      CNavbarBrand(href="#") Navbar
      CForm.d-flex
        CFormInput.me-2(type="search" placeholder="Search")
        CButton(type="submit" color="success" variant="outline") Search
</template>

<script setup>
import { CNavbar, CContainer, CNavbarBrand, CForm, CFormInput, CButton } from '@coreui/vue'
<\/script>`

const example10Code = `<template>
  <CNavbar color-scheme="light" class="bg-light">
    <CForm class="container-fluid">
      <CInputGroup>
        <CInputGroupText id="basic-addon1">@</CInputGroupText>
        <CFormInput placeholder="Username" aria-label="Username" aria-describedby="basic-addon1" />
      </CInputGroup>
    </CForm>
  </CNavbar>
</template>

<script setup>
import { CNavbar, CForm, CInputGroup, CInputGroupText, CFormInput } from '@coreui/vue'
<\/script>`

const example10PugCode = `<template lang="pug">
  CNavbar.bg-light(color-scheme="light")
    CForm.container-fluid
      CInputGroup
        CInputGroupText#basic-addon1
          | @
        CFormInput(placeholder="Username" aria-label="Username" aria-describedby="basic-addon1")
</template>

<script setup>
import { CNavbar, CForm, CInputGroup, CInputGroupText, CFormInput } from '@coreui/vue'
<\/script>`

const example11Code = `<template>
  <CNavbar color-scheme="light" class="bg-light">
    <CForm class="container-fluid justify-content-start">
      <CButton type="button" color="success" variant="outline" class="me-2">Main button</CButton>
      <CButton type="button" color="secondary" variant="outline" size="sm">Smaller button</CButton>
    </CForm>
  </CNavbar>
</template>

<script setup>
import { CNavbar, CForm, CButton } from '@coreui/vue'
<\/script>`

const example11PugCode = `<template lang="pug">
  CNavbar.bg-light(color-scheme="light")
    CForm.container-fluid.justify-content-start
      CButton.me-2(type="button" color="success" variant="outline") Main button
      CButton(type="button" color="secondary" variant="outline" size="sm") Smaller button
</template>

<script setup>
import { CNavbar, CForm, CButton } from '@coreui/vue'
<\/script>`

const example12Code = `<template>
  <CNavbar color-scheme="light" class="bg-light">
    <CContainer fluid>
      <CNavbarText>Navbar text with an inline element</CNavbarText>
    </CContainer>
  </CNavbar>
</template>

<script setup>
import { CNavbar, CContainer, CNavbarText } from '@coreui/vue'
<\/script>`

const example12PugCode = `<template lang="pug">
  CNavbar.bg-light(color-scheme="light")
    CContainer(fluid)
      CNavbarText Navbar text with an inline element
</template>

<script setup>
import { CNavbar, CContainer, CNavbarText } from '@coreui/vue'
<\/script>`

const example13Code = `<template>
  <CNavbar expand="lg" color-scheme="dark" class="bg-dark">
    <CContainer fluid>
      <CNavbarBrand href="#">Navbar</CNavbarBrand>
      <CNavbarToggler
        aria-label="Toggle navigation"
        aria-expanded="{visible}"
        @click="visible = !visible"
      />
      <CCollapse class="navbar-collapse" :visible="visible">
        <CNavbarNav>
          <CNavItem>
            <CNavLink href="#" active> Home </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#">Link</CNavLink>
          </CNavItem>
          <CDropdown variant="nav-item" :popper="false">
            <CDropdownToggle color="secondary">Dropdown button</CDropdownToggle>
            <CDropdownMenu>
              <CDropdownItem href="#">Action</CDropdownItem>
              <CDropdownItem href="#">Another action</CDropdownItem>
              <CDropdownDivider />
              <CDropdownItem href="#">Something else here</CDropdownItem>
            </CDropdownMenu>
          </CDropdown>
          <CNavItem>
            <CNavLink href="#" disabled> Disabled </CNavLink>
          </CNavItem>
        </CNavbarNav>
        <CForm class="d-flex">
          <CFormInput type="search" class="me-2" placeholder="Search" />
          <CButton type="submit" color="light" variant="outline">Search</CButton>
        </CForm>
      </CCollapse>
    </CContainer>
  </CNavbar>
  <br />
  <CNavbar expand="lg" color-scheme="dark" class="bg-primary">
    <CContainer fluid>
      <CNavbarBrand href="#">Navbar</CNavbarBrand>
      <CNavbarToggler
        aria-label="Toggle navigation"
        aria-expanded="{visible}"
        @click="visible = !visible"
      />
      <CCollapse class="navbar-collapse" :visible="visible">
        <CNavbarNav>
          <CNavItem>
            <CNavLink href="#" active> Home </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#">Link</CNavLink>
          </CNavItem>
          <CDropdown variant="nav-item" :popper="false">
            <CDropdownToggle color="secondary">Dropdown button</CDropdownToggle>
            <CDropdownMenu>
              <CDropdownItem href="#">Action</CDropdownItem>
              <CDropdownItem href="#">Another action</CDropdownItem>
              <CDropdownDivider />
              <CDropdownItem href="#">Something else here</CDropdownItem>
            </CDropdownMenu>
          </CDropdown>
          <CNavItem>
            <CNavLink href="#" disabled> Disabled </CNavLink>
          </CNavItem>
        </CNavbarNav>
        <CForm class="d-flex">
          <CFormInput type="search" class="me-2" placeholder="Search" />
          <CButton type="submit" color="light" variant="outline">Search</CButton>
        </CForm>
      </CCollapse>
    </CContainer>
  </CNavbar>
  <br />
  <CNavbar expand="lg" color-scheme="light" style="background-color: #e3f2fd">
    <CContainer fluid>
      <CNavbarBrand href="#">Navbar</CNavbarBrand>
      <CNavbarToggler
        aria-label="Toggle navigation"
        aria-expanded="{visible}"
        @click="visible = !visible"
      />
      <CCollapse class="navbar-collapse" :visible="visible">
        <CNavbarNav>
          <CNavItem>
            <CNavLink href="#" active> Home </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#">Link</CNavLink>
          </CNavItem>
          <CDropdown variant="nav-item" :popper="false">
            <CDropdownToggle color="secondary">Dropdown button</CDropdownToggle>
            <CDropdownMenu>
              <CDropdownItem href="#">Action</CDropdownItem>
              <CDropdownItem href="#">Another action</CDropdownItem>
              <CDropdownDivider />
              <CDropdownItem href="#">Something else here</CDropdownItem>
            </CDropdownMenu>
          </CDropdown>
          <CNavItem>
            <CNavLink href="#" disabled> Disabled </CNavLink>
          </CNavItem>
        </CNavbarNav>
        <CForm class="d-flex">
          <CFormInput type="search" class="me-2" placeholder="Search" />
          <CButton type="submit" color="primary" variant="outline">Search</CButton>
        </CForm>
      </CCollapse>
    </CContainer>
  </CNavbar>
</template>

<script setup>
import {
  CNavbar,
  CContainer,
  CNavbarBrand,
  CNavbarToggler,
  CCollapse,
  CNavbarNav,
  CNavItem,
  CNavLink,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CForm,
  CFormInput,
  CButton,
} from '@coreui/vue'
import { ref } from 'vue'
const visible = ref(true)
<\/script>`

const example13PugCode = `<template lang="pug">
  CNavbar.bg-dark(expand="lg" color-scheme="dark")
    CContainer(fluid)
      CNavbarBrand(href="#") Navbar
      CNavbarToggler(
        aria-label="Toggle navigation"
        aria-expanded="{visible}"
        @click="visible = !visible"
      )
      CCollapse.navbar-collapse(:visible="visible")
        CNavbarNav
          CNavItem
            CNavLink(href="#" active) Home
          CNavItem
            CNavLink(href="#") Link
          CDropdown(variant="nav-item" :popper="false")
            CDropdownToggle(color="secondary") Dropdown button
            CDropdownMenu
              CDropdownItem(href="#") Action
              CDropdownItem(href="#") Another action
              CDropdownDivider
              CDropdownItem(href="#") Something else here
          CNavItem
            CNavLink(href="#" disabled) Disabled
        CForm.d-flex
          CFormInput.me-2(type="search" placeholder="Search")
          CButton(type="submit" color="light" variant="outline") Search
  br
  CNavbar.bg-primary(expand="lg" color-scheme="dark")
    CContainer(fluid)
      CNavbarBrand(href="#") Navbar
      CNavbarToggler(
        aria-label="Toggle navigation"
        aria-expanded="{visible}"
        @click="visible = !visible"
      )
      CCollapse.navbar-collapse(:visible="visible")
        CNavbarNav
          CNavItem
            CNavLink(href="#" active) Home
          CNavItem
            CNavLink(href="#") Link
          CDropdown(variant="nav-item" :popper="false")
            CDropdownToggle(color="secondary") Dropdown button
            CDropdownMenu
              CDropdownItem(href="#") Action
              CDropdownItem(href="#") Another action
              CDropdownDivider
              CDropdownItem(href="#") Something else here
          CNavItem
            CNavLink(href="#" disabled) Disabled
        CForm.d-flex
          CFormInput.me-2(type="search" placeholder="Search")
          CButton(type="submit" color="light" variant="outline") Search
  br
  CNavbar(expand="lg" color-scheme="light" style="background-color: #e3f2fd")
    CContainer(fluid)
      CNavbarBrand(href="#") Navbar
      CNavbarToggler(
        aria-label="Toggle navigation"
        aria-expanded="{visible}"
        @click="visible = !visible"
      )
      CCollapse.navbar-collapse(:visible="visible")
        CNavbarNav
          CNavItem
            CNavLink(href="#" active) Home
          CNavItem
            CNavLink(href="#") Link
          CDropdown(variant="nav-item" :popper="false")
            CDropdownToggle(color="secondary") Dropdown button
            CDropdownMenu
              CDropdownItem(href="#") Action
              CDropdownItem(href="#") Another action
              CDropdownDivider
              CDropdownItem(href="#") Something else here
          CNavItem
            CNavLink(href="#" disabled) Disabled
        CForm.d-flex
          CFormInput.me-2(type="search" placeholder="Search")
          CButton(type="submit" color="primary" variant="outline") Search
</template>

<script setup>
import {
  CNavbar,
  CContainer,
  CNavbarBrand,
  CNavbarToggler,
  CCollapse,
  CNavbarNav,
  CNavItem,
  CNavLink,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CForm,
  CFormInput,
  CButton,
} from '@coreui/vue'
import { ref } from 'vue'
const visible = ref(true)
<\/script>`

const example14Code = `<template>
  <CContainer>
    <CNavbar color-scheme="light" class="bg-light">
      <CContainer fluid>
        <CNavbarBrand href="#">Navbar</CNavbarBrand>
      </CContainer>
    </CNavbar>
  </CContainer>
</template>

<script setup>
import { CContainer, CNavbar, CNavbarBrand } from '@coreui/vue'
<\/script>`

const example14PugCode = `<template lang="pug">
  CContainer
    CNavbar.bg-light(color-scheme="light")
      CContainer(fluid)
        CNavbarBrand(href="#") Navbar
</template>

<script setup>
import { CContainer, CNavbar, CNavbarBrand } from '@coreui/vue'
<\/script>`

const example15Code = `<template>
  <CNavbar color-scheme="light" class="bg-light">
    <CContainer breakpoint="md">
      <CNavbarBrand href="#">Navbar</CNavbarBrand>
    </CContainer>
  </CNavbar>
</template>

<script setup>
import { CNavbar, CContainer, CNavbarBrand } from '@coreui/vue'
<\/script>`

const example15PugCode = `<template lang="pug">
  CNavbar.bg-light(color-scheme="light")
    CContainer(breakpoint="md")
      CNavbarBrand(href="#") Navbar
</template>

<script setup>
import { CNavbar, CContainer, CNavbarBrand } from '@coreui/vue'
<\/script>`

const example16Code = `<template>
  <CNavbar color-scheme="light" class="bg-light">
    <CContainer fluid>
      <CNavbarBrand href="#">Default</CNavbarBrand>
    </CContainer>
  </CNavbar>
</template>

<script setup>
import { CNavbar, CContainer, CNavbarBrand } from '@coreui/vue'
<\/script>`

const example16PugCode = `<template lang="pug">
  CNavbar.bg-light(color-scheme="light")
    CContainer(fluid)
      CNavbarBrand(href="#") Default
</template>

<script setup>
import { CNavbar, CContainer, CNavbarBrand } from '@coreui/vue'
<\/script>`

const example17Code = `<template>
  <CNavbar color-scheme="light" class="bg-light" placement="fixed-top">
    <CContainer fluid>
      <CNavbarBrand href="#">Fixed top</CNavbarBrand>
    </CContainer>
  </CNavbar>
</template>

<script setup>
import { CNavbar, CContainer, CNavbarBrand } from '@coreui/vue'
<\/script>`

const example17PugCode = `<template lang="pug">
  CNavbar.bg-light(color-scheme="light" placement="fixed-top")
    CContainer(fluid)
      CNavbarBrand(href="#") Fixed top
</template>

<script setup>
import { CNavbar, CContainer, CNavbarBrand } from '@coreui/vue'
<\/script>`

const example18Code = `<template>
  <CNavbar color-scheme="light" class="bg-light" placement="fixed-bottom">
    <CContainer fluid>
      <CNavbarBrand href="#">Fixed bottom</CNavbarBrand>
    </CContainer>
  </CNavbar>
</template>

<script setup>
import { CNavbar, CContainer, CNavbarBrand } from '@coreui/vue'
<\/script>`

const example18PugCode = `<template lang="pug">
  CNavbar.bg-light(color-scheme="light" placement="fixed-bottom")
    CContainer(fluid)
      CNavbarBrand(href="#") Fixed bottom
</template>

<script setup>
import { CNavbar, CContainer, CNavbarBrand } from '@coreui/vue'
<\/script>`

const example19Code = `<template>
  <CNavbar color-scheme="light" class="bg-light" placement="sticky-top">
    <CContainer fluid>
      <CNavbarBrand href="#">Sticky top</CNavbarBrand>
    </CContainer>
  </CNavbar>
</template>

<script setup>
import { CNavbar, CContainer, CNavbarBrand } from '@coreui/vue'
<\/script>`

const example19PugCode = `<template lang="pug">
  CNavbar.bg-light(color-scheme="light" placement="sticky-top")
    CContainer(fluid)
      CNavbarBrand(href="#") Sticky top
</template>

<script setup>
import { CNavbar, CContainer, CNavbarBrand } from '@coreui/vue'
<\/script>`

const example20Code = `<template>
  <CNavbar expand="lg" color-scheme="light" class="bg-light">
    <CContainer fluid>
      <CNavbarToggler
        aria-label="Toggle navigation"
        aria-expanded="{visible}"
        @click="visible = !visible"
      />
      <CCollapse class="navbar-collapse" :visible="visible">
        <CNavbarBrand href="#">Hidden brand</CNavbarBrand>
        <CNavbarNav class="me-auto mb-2 mb-lg-0">
          <CNavItem>
            <CNavLink href="#" active> Home </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#">Link</CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#" disabled> Disabled </CNavLink>
          </CNavItem>
        </CNavbarNav>
        <CForm class="d-flex">
          <CFormInput type="search" class="me-2" placeholder="Search" />
          <CButton type="submit" color="success" variant="outline">Search</CButton>
        </CForm>
      </CCollapse>
    </CContainer>
  </CNavbar>
</template>

<script setup>
import {
  CNavbar,
  CContainer,
  CNavbarToggler,
  CCollapse,
  CNavbarBrand,
  CNavbarNav,
  CNavItem,
  CNavLink,
  CForm,
  CFormInput,
  CButton,
} from '@coreui/vue'
import { ref } from 'vue'
const visible = ref(true)
<\/script>`

const example20PugCode = `<template lang="pug">
  CNavbar.bg-light(expand="lg" color-scheme="light")
    CContainer(fluid)
      CNavbarToggler(
        aria-label="Toggle navigation"
        aria-expanded="{visible}"
        @click="visible = !visible"
      )
      CCollapse.navbar-collapse(:visible="visible")
        CNavbarBrand(href="#") Hidden brand
        CNavbarNav.me-auto.mb-2.mb-lg-0
          CNavItem
            CNavLink(href="#" active) Home
          CNavItem
            CNavLink(href="#") Link
          CNavItem
            CNavLink(href="#" disabled) Disabled
        CForm.d-flex
          CFormInput.me-2(type="search" placeholder="Search")
          CButton(type="submit" color="success" variant="outline") Search
</template>

<script setup>
import {
  CNavbar,
  CContainer,
  CNavbarToggler,
  CCollapse,
  CNavbarBrand,
  CNavbarNav,
  CNavItem,
  CNavLink,
  CForm,
  CFormInput,
  CButton,
} from '@coreui/vue'
import { ref } from 'vue'
const visible = ref(true)
<\/script>`

const example21Code = `<template>
  <CNavbar expand="lg" color-scheme="light" class="bg-light">
    <CContainer fluid>
      <CNavbarBrand href="#">Navbar</CNavbarBrand>
      <CNavbarToggler
        aria-label="Toggle navigation"
        aria-expanded="{visible}"
        @click="visible = !visible"
      />
      <CCollapse class="navbar-collapse" :visible="visible">
        <CNavbarNav class="me-auto mb-2 mb-lg-0">
          <CNavItem>
            <CNavLink href="#" active> Home </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#">Link</CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#" disabled> Disabled </CNavLink>
          </CNavItem>
        </CNavbarNav>
        <CForm class="d-flex">
          <CFormInput type="search" class="me-2" placeholder="Search" />
          <CButton type="submit" color="success" variant="outline">Search</CButton>
        </CForm>
      </CCollapse>
    </CContainer>
  </CNavbar>
</template>

<script setup>
import {
  CNavbar,
  CContainer,
  CNavbarBrand,
  CNavbarToggler,
  CCollapse,
  CNavbarNav,
  CNavItem,
  CNavLink,
  CForm,
  CFormInput,
  CButton,
} from '@coreui/vue'
import { ref } from 'vue'
const visible = ref(true)
<\/script>`

const example21PugCode = `<template lang="pug">
  CNavbar.bg-light(expand="lg" color-scheme="light")
    CContainer(fluid)
      CNavbarBrand(href="#") Navbar
      CNavbarToggler(
        aria-label="Toggle navigation"
        aria-expanded="{visible}"
        @click="visible = !visible"
      )
      CCollapse.navbar-collapse(:visible="visible")
        CNavbarNav.me-auto.mb-2.mb-lg-0
          CNavItem
            CNavLink(href="#" active) Home
          CNavItem
            CNavLink(href="#") Link
          CNavItem
            CNavLink(href="#" disabled) Disabled
        CForm.d-flex
          CFormInput.me-2(type="search" placeholder="Search")
          CButton(type="submit" color="success" variant="outline") Search
</template>

<script setup>
import {
  CNavbar,
  CContainer,
  CNavbarBrand,
  CNavbarToggler,
  CCollapse,
  CNavbarNav,
  CNavItem,
  CNavLink,
  CForm,
  CFormInput,
  CButton,
} from '@coreui/vue'
import { ref } from 'vue'
const visible = ref(true)
<\/script>`

const example22Code = `<template>
  <CNavbar expand="lg" color-scheme="light" class="bg-light">
    <CContainer fluid>
      <CNavbarToggler
        aria-label="Toggle navigation"
        aria-expanded="{visible}"
        @click="visible = !visible"
      />
      <CNavbarBrand href="#">Navbar</CNavbarBrand>
      <CCollapse class="navbar-collapse" :visible="visible">
        <CNavbarNav class="me-auto mb-2 mb-lg-0">
          <CNavItem>
            <CNavLink href="#" active> Home </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#">Link</CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#" disabled> Disabled </CNavLink>
          </CNavItem>
        </CNavbarNav>
        <CForm class="d-flex">
          <CFormInput type="search" class="me-2" placeholder="Search" />
          <CButton type="submit" color="success" variant="outline">Search</CButton>
        </CForm>
      </CCollapse>
    </CContainer>
  </CNavbar>
</template>

<script setup>
import {
  CNavbar,
  CContainer,
  CNavbarToggler,
  CNavbarBrand,
  CCollapse,
  CNavbarNav,
  CNavItem,
  CNavLink,
  CForm,
  CFormInput,
  CButton,
} from '@coreui/vue'
import { ref } from 'vue'
const visible = ref(true)
<\/script>`

const example22PugCode = `<template lang="pug">
  CNavbar.bg-light(expand="lg" color-scheme="light")
    CContainer(fluid)
      CNavbarToggler(
        aria-label="Toggle navigation"
        aria-expanded="{visible}"
        @click="visible = !visible"
      )
      CNavbarBrand(href="#") Navbar
      CCollapse.navbar-collapse(:visible="visible")
        CNavbarNav.me-auto.mb-2.mb-lg-0
          CNavItem
            CNavLink(href="#" active) Home
          CNavItem
            CNavLink(href="#") Link
          CNavItem
            CNavLink(href="#" disabled) Disabled
        CForm.d-flex
          CFormInput.me-2(type="search" placeholder="Search")
          CButton(type="submit" color="success" variant="outline") Search
</template>

<script setup>
import {
  CNavbar,
  CContainer,
  CNavbarToggler,
  CNavbarBrand,
  CCollapse,
  CNavbarNav,
  CNavItem,
  CNavLink,
  CForm,
  CFormInput,
  CButton,
} from '@coreui/vue'
import { ref } from 'vue'
const visible = ref(true)
<\/script>`

const example23Code = `<template>
  <CCollapse
    id="navbarToggleExternalContent"
    :visible="visibleExternalContent"
    data-theme="dark"
  >
    <div class="bg-dark p-4">
      <h5 class="text-body-emphasis h4">Collapsed content</h5>
      <span class="text-body-secondary">Toggleable via the navbar brand.</span>
    </div>
  </CCollapse>
  <CNavbar color-scheme="dark" class="bg-dark">
    <CContainer fluid>
      <CNavbarToggler
        aria-controls="navbarToggleExternalContent"
        aria-label="Toggle navigation"
        @click="visibleExternalContent = !visibleExternalContent"
      />
    </CContainer>
  </CNavbar>
</template>

<script setup>
import { CCollapse, CNavbar, CContainer, CNavbarToggler } from '@coreui/vue'
import { ref } from 'vue'
const visibleExternalContent = ref(false)
<\/script>`

const example23PugCode = `<template lang="pug">
  CCollapse#navbarToggleExternalContent(:visible="visibleExternalContent" data-theme="dark")
    div.bg-dark.p-4
      h5.text-body-emphasis.h4 Collapsed content
      span.text-body-secondary Toggleable via the navbar brand.
  CNavbar.bg-dark(color-scheme="dark")
    CContainer(fluid)
      CNavbarToggler(
        aria-controls="navbarToggleExternalContent"
        aria-label="Toggle navigation"
        @click="visibleExternalContent = !visibleExternalContent"
      )
</template>

<script setup>
import { CCollapse, CNavbar, CContainer, CNavbarToggler } from '@coreui/vue'
import { ref } from 'vue'
const visibleExternalContent = ref(false)
<\/script>`

const example24Code = `<template>
  <CNavbar color-scheme="light" class="bg-light">
    <CContainer fluid>
      <CNavbarBrand>Offcanvas navbar</CNavbarBrand>
      <CNavbarToggler
        aria-controls="offcanvasNavbar"
        aria-label="Toggle navigation"
        @click="visibleOffcanvas = !visibleOffcanvas"
      />
      <COffcanvas
        id="offcanvasNavbar"
        placement="end"
        :visible="visibleOffcanvas"
        @hide="visibleOffcanvas = false"
      >
        <COffcanvasHeader>
          <COffcanvasTitle>Offcanvas</COffcanvasTitle>
          <CCloseButton class="text-reset" @click="visibleOffcanvas = false" />
        </COffcanvasHeader>
        <COffcanvasBody>
          <CNavbarNav>
            <CNavItem>
              <CNavLink href="#" active> Home </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">Link</CNavLink>
            </CNavItem>
            <CDropdown variant="nav-item" :popper="false">
              <CDropdownToggle color="secondary">Dropdown button</CDropdownToggle>
              <CDropdownMenu>
                <CDropdownItem href="#">Action</CDropdownItem>
                <CDropdownItem href="#">Another action</CDropdownItem>
                <CDropdownDivider />
                <CDropdownItem href="#">Something else here</CDropdownItem>
              </CDropdownMenu>
            </CDropdown>
            <CNavItem>
              <CNavLink href="#" disabled> Disabled </CNavLink>
            </CNavItem>
          </CNavbarNav>
          <CForm class="d-flex">
            <CFormInput type="search" class="me-2" placeholder="Search" />
            <CButton type="submit" color="success" variant="outline"> Search </CButton>
          </CForm>
        </COffcanvasBody>
      </COffcanvas>
    </CContainer>
  </CNavbar>
</template>

<script setup>
import {
  CNavbar,
  CContainer,
  CNavbarBrand,
  CNavbarToggler,
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
  CNavbarNav,
  CNavItem,
  CNavLink,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CForm,
  CFormInput,
  CButton,
} from '@coreui/vue'
import { ref } from 'vue'
const visibleOffcanvas = ref(false)
<\/script>`

const example24PugCode = `<template lang="pug">
  CNavbar.bg-light(color-scheme="light")
    CContainer(fluid)
      CNavbarBrand Offcanvas navbar
      CNavbarToggler(
        aria-controls="offcanvasNavbar"
        aria-label="Toggle navigation"
        @click="visibleOffcanvas = !visibleOffcanvas"
      )
      COffcanvas#offcanvasNavbar(
        placement="end"
        :visible="visibleOffcanvas"
        @hide="visibleOffcanvas = false"
      )
        COffcanvasHeader
          COffcanvasTitle Offcanvas
          CCloseButton.text-reset(@click="visibleOffcanvas = false")
        COffcanvasBody
          CNavbarNav
            CNavItem
              CNavLink(href="#" active) Home
            CNavItem
              CNavLink(href="#") Link
            CDropdown(variant="nav-item" :popper="false")
              CDropdownToggle(color="secondary") Dropdown button
              CDropdownMenu
                CDropdownItem(href="#") Action
                CDropdownItem(href="#") Another action
                CDropdownDivider
                CDropdownItem(href="#") Something else here
            CNavItem
              CNavLink(href="#" disabled) Disabled
          CForm.d-flex
            CFormInput.me-2(type="search" placeholder="Search")
            CButton(type="submit" color="success" variant="outline") Search
</template>

<script setup>
import {
  CNavbar,
  CContainer,
  CNavbarBrand,
  CNavbarToggler,
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
  CNavbarNav,
  CNavItem,
  CNavLink,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CForm,
  CFormInput,
  CButton,
} from '@coreui/vue'
import { ref } from 'vue'
const visibleOffcanvas = ref(false)
<\/script>`

const example25Code = `<template>
  <CNavbar color-scheme="light" class="bg-light" expand="xxl">
    <CContainer fluid>
      <CNavbarBrand>Offcanvas navbar</CNavbarBrand>
      <CNavbarToggler
        aria-controls="offcanvasNavbar2"
        aria-label="Toggle navigation"
        @click="visibleOffcanvas2 = !visibleOffcanvas2"
      />
      <COffcanvas
        id="offcanvasNavbar2"
        placement="end"
        :visible="visibleOffcanvas2"
        @hide="visibleOffcanvas2 = false"
      >
        <COffcanvasHeader>
          <COffcanvasTitle>Offcanvas</COffcanvasTitle>
          <CCloseButton class="text-reset" @click="visibleOffcanvas2 = false" />
        </COffcanvasHeader>
        <COffcanvasBody>
          <CNavbarNav>
            <CNavItem>
              <CNavLink href="#" active> Home </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">Link</CNavLink>
            </CNavItem>
            <CDropdown variant="nav-item" :popper="false">
              <CDropdownToggle color="secondary">Dropdown button</CDropdownToggle>
              <CDropdownMenu>
                <CDropdownItem href="#">Action</CDropdownItem>
                <CDropdownItem href="#">Another action</CDropdownItem>
                <CDropdownDivider />
                <CDropdownItem href="#">Something else here</CDropdownItem>
              </CDropdownMenu>
            </CDropdown>
            <CNavItem>
              <CNavLink href="#" disabled> Disabled </CNavLink>
            </CNavItem>
          </CNavbarNav>
          <CForm class="d-flex">
            <CFormInput type="search" class="me-2" placeholder="Search" />
            <CButton type="submit" color="success" variant="outline"> Search </CButton>
          </CForm>
        </COffcanvasBody>
      </COffcanvas>
    </CContainer>
  </CNavbar>
</template>

<script setup>
import {
  CNavbar,
  CContainer,
  CNavbarBrand,
  CNavbarToggler,
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
  CNavbarNav,
  CNavItem,
  CNavLink,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CForm,
  CFormInput,
  CButton,
} from '@coreui/vue'
import { ref } from 'vue'
const visibleOffcanvas2 = ref(false)
<\/script>`

const example25PugCode = `<template lang="pug">
  CNavbar.bg-light(color-scheme="light" expand="xxl")
    CContainer(fluid)
      CNavbarBrand Offcanvas navbar
      CNavbarToggler(
        aria-controls="offcanvasNavbar2"
        aria-label="Toggle navigation"
        @click="visibleOffcanvas2 = !visibleOffcanvas2"
      )
      COffcanvas#offcanvasNavbar2(
        placement="end"
        :visible="visibleOffcanvas2"
        @hide="visibleOffcanvas2 = false"
      )
        COffcanvasHeader
          COffcanvasTitle Offcanvas
          CCloseButton.text-reset(@click="visibleOffcanvas2 = false")
        COffcanvasBody
          CNavbarNav
            CNavItem
              CNavLink(href="#" active) Home
            CNavItem
              CNavLink(href="#") Link
            CDropdown(variant="nav-item" :popper="false")
              CDropdownToggle(color="secondary") Dropdown button
              CDropdownMenu
                CDropdownItem(href="#") Action
                CDropdownItem(href="#") Another action
                CDropdownDivider
                CDropdownItem(href="#") Something else here
            CNavItem
              CNavLink(href="#" disabled) Disabled
          CForm.d-flex
            CFormInput.me-2(type="search" placeholder="Search")
            CButton(type="submit" color="success" variant="outline") Search
</template>

<script setup>
import {
  CNavbar,
  CContainer,
  CNavbarBrand,
  CNavbarToggler,
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
  CNavbarNav,
  CNavItem,
  CNavLink,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CForm,
  CFormInput,
  CButton,
} from '@coreui/vue'
import { ref } from 'vue'
const visibleOffcanvas2 = ref(false)
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CNavbar',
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
    name: 'CNavbarBrand',
    props: [
      { name: 'as', type: 'string', default: "'a'", desc: '要渲染的 HTML 標籤。' },
      { name: 'href', type: 'string', desc: '連結網址，作為 href 屬性輸出。' }
    ]
  },
  {
    name: 'CNavbarNav',
    props: [{ name: 'as', type: 'string', default: "'ul'", desc: '要渲染的 HTML 標籤。' }]
  }
]

</script>
