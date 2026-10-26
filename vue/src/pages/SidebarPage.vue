<template>
  <h2 id="examples">Examples</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <div class="position-relative overflow-hidden" style="height: 900px; transform: translate(0)">
      <CSidebar class="border-end h-100" :unfoldable="unfoldable">
        <CSidebarHeader class="position-relative">
          <CSidebarBrand>
            <svg
              v-for="l in logos"
              :key="l.label"
              role="img"
              :aria-label="l.label"
              :class="l.cls"
              width="88"
              height="32"
              xmlns="http://www.w3.org/2000/svg"
              :viewBox="l.vb"
            >
              <g style="fill: currentColor">
                <path v-for="d in [c[21], c[22]]" :key="d" :d="d"></path>
                <g v-if="l.full" transform="translate(118 33)">
                  <path :d="c[23]"></path>
                  <rect width="8" height="38" x="186" y="1.067" rx="1"></rect>
                </g>
              </g>
            </svg>
          </CSidebarBrand>
          <CButton
            class="d-flex d-sidebar-narrow-none"
            size="sm"
            variant="ghost"
            @click="unfoldable = !unfoldable"
          >
            <CIcon class="icon icon-lg d-sidebar-narrow-unfoldable" :icon="cilSidebarOpen" />
            <CIcon class="icon icon-lg d-sidebar-narrow-unfoldable-none" :icon="cilSidebarClose" />
          </CButton>
        </CSidebarHeader>
        <CSidebarNav variant="tree">
          <CNavTitle>{{ c[24] }}</CNavTitle>
          <CNavItem v-for="dis in [false, true]" :key="String(dis)" :disabled="dis || undefined" href="#">
            <CIcon custom-class-name="nav-icon" :icon="cilSpeedometer" /> {{ c[25] }}
          </CNavItem>
          <CNavItem href="#">
            <CIcon custom-class-name="nav-icon" :icon="cilSpeedometer" /> {{ c[26] }}
            <CBadge color="primary" class="ms-auto">NEW</CBadge>
          </CNavItem>
          <CNavGroup compact visible>
            <template #togglerContent="{ visible }">
              <CIcon custom-class-name="nav-icon" :icon="cilPuzzle" /> {{ c[27] }}
              <span class="nav-group-toggle-indicator">
                <CIcon class="icon icon-sm" :icon="visible ? cilMinus : cilPlus" />
              </span>
            </template>
            <CNavItem v-for="n in 2" :key="n" href="#">{{ c[42] }}</CNavItem>
            <CNavGroup visible>
              <template #togglerContent="{ visible }">
                <span class="nav-icon"><span class="nav-icon-bullet"></span></span> Items group 2
                <span class="nav-group-toggle-indicator">
                  <CIcon class="icon icon-sm" :icon="visible ? cilMinus : cilPlus" />
                </span>
              </template>
              <CNavItem v-for="n in 2" :key="n" href="#">{{ c[42] }}</CNavItem>
              <CNavGroup>
                <template #togglerContent="{ visible }">
                  <span class="nav-icon"><span class="nav-icon-bullet"></span></span> Items group 3
                  <span class="nav-group-toggle-indicator">
                    <CIcon class="icon icon-sm" :icon="visible ? cilMinus : cilPlus" />
                  </span>
                </template>
                <CNavItem v-for="n in 2" :key="n" href="#">{{ c[42] }}</CNavItem>
              </CNavGroup>
            </CNavGroup>
          </CNavGroup>
          <CNavGroup>
            <template #togglerContent="{ visible }">
              <CIcon custom-class-name="nav-icon" :icon="cilSettings" /> Settings group
              <span class="nav-group-toggle-indicator">
                <CIcon class="icon icon-sm" :icon="visible ? cilMinus : cilPlus" />
              </span>
            </template>
            <CNavItem v-for="n in 2" :key="n" href="#">{{ c[42] }}</CNavItem>
            <CNavGroup>
              <template #togglerContent="{ visible }">
                <span class="nav-icon"><span class="nav-icon-bullet"></span></span> {{ c[37] }}
                <span class="nav-group-toggle-indicator">
                  <CIcon class="icon icon-sm" :icon="visible ? cilMinus : cilPlus" />
                </span>
              </template>
              <CNavItem v-for="n in 2" :key="n" href="#">{{ c[42] }}</CNavItem>
            </CNavGroup>
          </CNavGroup>
          <CNavItem :href="c[30]">
            <CIcon custom-class-name="nav-icon" :icon="cilCloudDownload" /> {{ c[29] }}
          </CNavItem>
        </CSidebarNav>
        <CSidebarFooter>
          <CDropdown class="w-100" direction="dropup">
            <CDropdownToggle
              :caret="false"
              class="w-100 d-flex gap-2 p-1 align-items-center"
              variant="ghost"
            >
              <CAvatar shape="rounded" size="md" :src="avatar1" />
              <div class="small text-start d-sidebar-narrow-none">
                <div class="fw-semibold">{{ c[32] }}</div>
                <div>{{ c[33] }}</div>
              </div>
              <CIcon class="nav-icon ms-auto d-sidebar-narrow-none" :icon="cilOptions" />
            </CDropdownToggle>
            <CDropdownMenu class="w-100">
              <div class="d-flex gap-2 px-2">
                <CAvatar shape="rounded" size="md" :src="avatar1" />
                <div class="small text-start">
                  <div class="fw-semibold">{{ c[32] }}</div>
                  <div>{{ c[33] }}</div>
                </div>
              </div>
              <CDropdownDivider />
              <CDropdownItem v-for="item in dropdownItems" :key="item.text" href="#">
                <div class="d-flex align-items-center gap-2">
                  <CIcon :icon="item.icon" />
                  {{ item.text }}
                </div>
              </CDropdownItem>
              <CDropdownDivider />
              <CDropdownItem href="#">
                <div class="d-flex align-items-center gap-2">
                  <CIcon :icon="cilAccountLogout" />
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
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CSidebar class="border-end" narrow>
      <CSidebarHeader class="border-bottom">
        <CSidebarBrand>
          <svg
            role="img"
            :aria-label="c[20]"
            width="88"
            height="32"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 102 115"
          >
            <g style="fill: currentColor">
              <path v-for="d in [c[21], c[22]]" :key="d" :d="d"></path>
            </g>
          </svg>
        </CSidebarBrand>
      </CSidebarHeader>
      <CSidebarNav>
        <CTooltip v-for="(item, i) in narrowItems" :key="i" :content="item.text" placement="right">
          <template #toggler="{ id, on }">
            <CNavItem :href="item.href" :aria-describedby="id" v-on="on">
              <CIcon custom-class-name="nav-icon" :icon="item.icon" />
            </CNavItem>
          </template>
        </CTooltip>
      </CSidebarNav>
    </CSidebar>
  </TestDocCard>
  <h3 id="unfoldable-sidebar">Unfoldable sidebar</h3>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <div class="position-relative overflow-hidden" style="height: 30rem; transform: translate(0)">
      <CSidebar class="border-end" unfoldable>
        <CSidebarHeader class="border-bottom">
          <CSidebarBrand>
            <svg
              v-for="l in logos"
              :key="l.label"
              role="img"
              :aria-label="l.label"
              :class="l.cls"
              width="88"
              height="32"
              xmlns="http://www.w3.org/2000/svg"
              :viewBox="l.vb"
            >
              <g style="fill: currentColor">
                <path v-for="d in [c[21], c[22]]" :key="d" :d="d"></path>
                <g v-if="l.full" transform="translate(118 33)">
                  <path :d="c[23]"></path>
                  <rect width="8" height="38" x="186" y="1.067" rx="1"></rect>
                </g>
              </g>
            </svg>
          </CSidebarBrand>
        </CSidebarHeader>
        <CSidebarNav>
          <CNavTitle>{{ c[24] }}</CNavTitle>
          <CNavItem href="#">
            <CIcon custom-class-name="nav-icon" :icon="cilSpeedometer" /> {{ c[25] }}
          </CNavItem>
          <CNavItem href="#">
            <CIcon custom-class-name="nav-icon" :icon="cilSpeedometer" /> {{ c[26] }}
            <CBadge color="primary" class="ms-auto">NEW</CBadge>
          </CNavItem>
          <CNavGroup visible>
            <template #togglerContent>
              <CIcon custom-class-name="nav-icon" :icon="cilPuzzle" /> {{ c[27] }}
            </template>
            <CNavItem v-for="n in 2" :key="n" href="#">
              <span class="nav-icon"><span class="nav-icon-bullet"></span></span> {{ c[28] }}
            </CNavItem>
          </CNavGroup>
          <CNavItem class="mt-auto" :href="c[30]">
            <CIcon custom-class-name="nav-icon" :icon="cilCloudDownload" /> {{ c[29] }}
          </CNavItem>
          <CNavItem :href="c[31]">
            <CIcon custom-class-name="nav-icon" :icon="cilLayers" /> Try CoreUI <strong>PRO</strong>
          </CNavItem>
        </CSidebarNav>
      </CSidebar>
    </div>
  </TestDocCard>
  <h2 id="navigation">Navigation</h2>
  <h3 id="compact-navigation">Compact navigation</h3>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CSidebar class="border-end">
      <CSidebarNav compact>
        <CNavTitle>Compact nav</CNavTitle>
        <CNavItem v-for="item in compactItems" :key="item.text" href="#">
          <CIcon custom-class-name="nav-icon" :icon="item.icon" /> {{ item.text }}
        </CNavItem>
        <CNavGroup visible>
          <template #togglerContent>
            <CIcon custom-class-name="nav-icon" :icon="cilPuzzle" /> {{ c[37] }}
          </template>
          <CNavItem v-for="n in 2" :key="n" href="#">{{ c[38] }}</CNavItem>
        </CNavGroup>
      </CSidebarNav>
    </CSidebar>
  </TestDocCard>
  <h3 id="tree-navigation">Tree navigation</h3>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CSidebar class="border-end">
      <CSidebarNav variant="tree">
        <CNavGroup visible>
          <template #togglerContent>
            <CIcon custom-class-name="nav-icon" :icon="cilFolder" /> Parent item
          </template>
          <CNavItem href="#">
            <span class="nav-icon"><span class="nav-icon-bullet"></span></span> Child item
          </CNavItem>
          <CNavGroup visible>
            <template #togglerContent>
              <span class="nav-icon"><span class="nav-icon-bullet"></span></span> {{ c[37] }}
            </template>
            <CNavItem v-for="n in 2" :key="n" href="#">
              <span class="nav-icon"><span class="nav-icon-bullet"></span></span> Nested child
            </CNavItem>
          </CNavGroup>
        </CNavGroup>
      </CSidebarNav>
    </CSidebar>
  </TestDocCard>
  <h3 id="group-indicator">Group indicator</h3>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <CSidebar class="border-end">
      <CSidebarNav>
        <CNavGroup visible>
          <template #togglerContent>
            <CIcon custom-class-name="nav-icon" :icon="cilPuzzle" /> {{ c[27] }}
          </template>
          <CNavItem v-for="n in 2" :key="n" href="#">{{ c[28] }}</CNavItem>
        </CNavGroup>
      </CSidebarNav>
    </CSidebar>
  </TestDocCard>
  <h3 id="custom-group-indicator">Custom group indicator</h3>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <CSidebar class="border-end">
      <CSidebarNav>
        <CNavGroup v-for="g in customIndGroups" :key="g.text" :visible="g.visible">
          <template #togglerContent="{ visible }">
            <CIcon custom-class-name="nav-icon" :icon="cilPuzzle" /> {{ g.text }}
            <span class="nav-group-toggle-indicator">
              <CIcon class="icon icon-sm" :icon="visible ? g.openIcon : g.closeIcon" />
            </span>
          </template>
          <CNavItem v-for="n in 2" :key="n" href="#">{{ c[28] }}</CNavItem>
        </CNavGroup>
      </CSidebarNav>
    </CSidebar>
  </TestDocCard>
  <h3 id="controlled-navigation-group">Controlled navigation group</h3>
  <TestDocCard :code="ex[7][0]" :pug-code="ex[7][1]">
    <CSidebar class="border-end">
      <CSidebarNav>
        <CNavItem href="#">
          <CIcon custom-class-name="nav-icon" :icon="cilSpeedometer" /> {{ c[35] }}
        </CNavItem>
        <CNavGroup :visible="visible" @update:visible="handleVisibleChange">
          <template #togglerContent>
            <CIcon custom-class-name="nav-icon" :icon="cilPuzzle" /> Active section
          </template>
          <CNavItem v-for="t in ['Overview', c[39]]" :key="t" href="#">{{ t }}</CNavItem>
        </CNavGroup>
        <CNavGroup>
          <template #togglerContent>
            <CIcon custom-class-name="nav-icon" :icon="cilLayers" /> {{ c[36] }}
          </template>
          <CNavItem v-for="t in ['Base', 'Buttons']" :key="t" href="#">{{ t }}</CNavItem>
          <CNavGroup>
            <template #togglerContent>
              <span class="nav-icon"><span class="nav-icon-bullet"></span></span> Forms
            </template>
            <CNavItem v-for="t in ['Inputs', 'Selects']" :key="t" href="#">{{ t }}</CNavItem>
          </CNavGroup>
        </CNavGroup>
        <CNavGroup>
          <template #togglerContent>
            <CIcon custom-class-name="nav-icon" :icon="cilSettings" /> {{ c[39] }}
          </template>
          <CNavItem v-for="t in ['Profile', 'Security']" :key="t" href="#">{{ t }}</CNavItem>
        </CNavGroup>
        <CNavItem :href="c[30]">
          <CIcon custom-class-name="nav-icon" :icon="cilCloudDownload" /> {{ c[29] }}
        </CNavItem>
      </CSidebarNav>
      <CSidebarFooter class="border-top">
        <CButton color="primary" size="sm" @click="locked = !locked">
          {{ locked ? c[40] : c[41] }}
        </CButton>
      </CSidebarFooter>
    </CSidebar>
  </TestDocCard>
  <h2 id="dark-sidebar">Dark sidebar</h2>
  <TestDocCard :code="ex[8][0]" :pug-code="ex[8][1]">
    <CSidebar class="border-end" color-scheme="dark">
      <CSidebarHeader class="border-bottom">
        <CSidebarBrand>
          <svg
            role="img"
            :aria-label="c[19]"
            width="88"
            height="32"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 312 115"
          >
            <g style="fill: currentColor">
              <path v-for="d in [c[21], c[22]]" :key="d" :d="d"></path>
              <g transform="translate(118 33)">
                <path :d="c[23]"></path>
                <rect width="8" height="38" x="186" y="1.067" rx="1"></rect>
              </g>
            </g>
          </svg>
        </CSidebarBrand>
      </CSidebarHeader>
      <CSidebarNav>
        <CNavTitle>{{ c[24] }}</CNavTitle>
        <CNavItem href="#">
          <CIcon custom-class-name="nav-icon" :icon="cilSpeedometer" /> {{ c[25] }}
        </CNavItem>
        <CNavItem href="#">
          <CIcon custom-class-name="nav-icon" :icon="cilSpeedometer" /> {{ c[26] }}
          <CBadge color="primary" class="ms-auto">NEW</CBadge>
        </CNavItem>
        <CNavGroup>
          <template #togglerContent>
            <CIcon custom-class-name="nav-icon" :icon="cilPuzzle" /> Nav dropdown
          </template>
          <CNavItem v-for="n in 2" :key="n" href="#">
            <span class="nav-icon"><span class="nav-icon-bullet"></span></span> Nav dropdown item
          </CNavItem>
        </CNavGroup>
        <CNavItem :href="c[30]">
          <CIcon custom-class-name="nav-icon" :icon="cilCloudDownload" /> {{ c[29] }}
        </CNavItem>
        <CNavItem :href="c[31]">
          <CIcon custom-class-name="nav-icon" :icon="cilLayers" /> Try CoreUI <strong>PRO</strong>
        </CNavItem>
      </CSidebarNav>
    </CSidebar>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import avatar1 from '@/assets/1.jpg'
import { ref } from 'vue'
import {
  cilAccountLogout,
  cilCloudDownload,
  cilCreditCard,
  cilMinus,
  cilOptions,
  cilPlus,
  cilPuzzle,
  cilSettings,
  cilSidebarClose,
  cilSidebarOpen,
  cilSpeedometer,
  cilUser,
  cilCart,
  cilLayers,
  cilFolder,
  cilChevronCircleDownAlt,
  cilChevronCircleUpAlt
} from '@coreui/icons'
import CAvatar from '@/coreui/components/Avatar.vue'
import CBadge from '@/coreui/components/Badge.vue'
import CButton from '@/coreui/components/Button.vue'
import CDropdown from '@/coreui/components/Dropdown.vue'
import CDropdownDivider from '@/coreui/components/DropdownDivider.vue'
import CDropdownItem from '@/coreui/components/DropdownItem.vue'
import CDropdownMenu from '@/coreui/components/DropdownMenu.vue'
import CDropdownToggle from '@/coreui/components/DropdownToggle.vue'
import CNavGroup from '@/coreui/components/NavGroup.vue'
import CNavItem from '@/coreui/components/NavItem.vue'
import CNavTitle from '@/coreui/components/NavTitle.vue'
import CSidebar from '@/coreui/components/Sidebar.vue'
import CSidebarBrand from '@/coreui/components/SidebarBrand.vue'
import CSidebarFooter from '@/coreui/components/SidebarFooter.vue'
import CSidebarHeader from '@/coreui/components/SidebarHeader.vue'
import CSidebarNav from '@/coreui/components/SidebarNav.vue'
import CIcon from '@/coreui/components/Icon.vue'
import CTooltip from '@/coreui/components/Tooltip.vue'

// example 1
const unfoldable = ref(false)

// example 8
const visible = ref(true)
const locked = ref(true)

const handleVisibleChange = (value) => {
  if (!value && locked.value) {
    return
  }

  visible.value = value
}

const c = [
  'template',
  'CAvatar',
  'CBadge',
  'CButton',
  'CDropdown',
  'CDropdownDivider',
  'CDropdownItem',
  'CDropdownMenu',
  'CDropdownToggle',
  'CNavGroup',
  'CNavItem',
  'CNavTitle',
  'CSidebar',
  'CSidebarBrand',
  'CSidebarFooter',
  'CSidebarHeader',
  'CSidebarNav',
  'CTooltip',
  'CIcon',
  'CoreUI Logo Full',
  'CoreUI Logo Signet',
  'M96 24.124 57 1.608a12 12 0 0 0-12 0L6 24.124a12.034 12.034 0 0 0-6 10.393V79.55a12.033 12.033 0 0 0 6 10.392l39 22.517a12 12 0 0 0 12 0l39-22.517a12.033 12.033 0 0 0 6-10.392V34.517a12.034 12.034 0 0 0-6-10.393ZM94 79.55a4 4 0 0 1-2 3.464l-39 22.517a4 4 0 0 1-4 0L10 83.014a4 4 0 0 1-2-3.464V34.517a4 4 0 0 1 2-3.464L49 8.536a4 4 0 0 1 4 0l39 22.517a4 4 0 0 1 2 3.464V79.55Z',
  'M74.022 70.071h-2.866a4 4 0 0 0-1.925.494L51.95 80.05 32 68.531V45.554l19.95-11.519 17.29 9.455a4 4 0 0 0 1.919.49h2.863a2 2 0 0 0 2-2v-2.71a2 2 0 0 0-1.04-1.756L55.793 27.02a8.04 8.04 0 0 0-7.843.09L28 38.626a8.025 8.025 0 0 0-4 6.929V68.53a8 8 0 0 0 4 6.928l19.95 11.519a8.043 8.043 0 0 0 7.843.088l19.19-10.532a2 2 0 0 0 1.038-1.753v-2.71a2 2 0 0 0-2-2Z',
  'M50.745.428c-8.28.01-14.99 6.72-15 15v17.277c0 8.285 6.715 15 15 15 8.284 0 15-6.715 15-15V15.428c-.01-8.28-6.72-14.99-15-15Zm7 32.277a7 7 0 0 1-14 0V15.428a7 7 0 0 1 14 0v17.277ZM14.079 8.488a7.01 7.01 0 0 1 7.868 6.075.99.99 0 0 0 .984.865h6.03a1.01 1.01 0 0 0 1-1.097C29.354 6.206 22.38.046 14.243.447 6.161 1-.086 7.762 0 15.864V32.27c-.087 8.101 6.161 14.864 14.244 15.416 8.137.401 15.11-5.759 15.716-13.883a1.01 1.01 0 0 0-.999-1.098h-6.03a.99.99 0 0 0-.985.865 7.01 7.01 0 0 1-7.868 6.076A7.164 7.164 0 0 1 8 32.461V15.672a7.164 7.164 0 0 1 6.079-7.184ZM96.922 27.994a12.158 12.158 0 0 0 7.184-11.077v-3.7c0-6.71-5.44-12.15-12.149-12.15H75a1 1 0 0 0-1 1v44a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-17h6.621l7.916 17.413a1 1 0 0 0 .91.587h6.591a1 1 0 0 0 .91-1.414l-8.026-17.659Zm-.816-11.077a4.154 4.154 0 0 1-4.148 4.15h-9.852v-12h9.852a4.154 4.154 0 0 1 4.148 4.15v3.7ZM139 1.067h-26a1 1 0 0 0-1 1v44a1 1 0 0 0 1 1h26a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-19v-12h13a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-13v-10h19a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1ZM177 1.067h-6a1 1 0 0 0-1 1v22.647a7.007 7.007 0 1 1-14 0V2.067a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v22.647a15.003 15.003 0 1 0 30 0V2.067a1 1 0 0 0-1-1Z',
  'Nav Title',
  'Nav item',
  'With badge',
  'Items group',
  'Items group item',
  'Download CoreUI',
  'https://coreui.io',
  'https://coreui.io/pricing/',
  'Lena Scaffold',
  'lena@acme.com',
  '/assets/img/avatars/7.jpg',
  'Dashboard',
  'Components',
  'Nested group',
  'Compact item',
  'Settings',
  'Unlock collapsing',
  'Lock the active section open',
  'Item',
  '<span class="nav-icon"><span class="nav-icon-bullet"></span></span>',
  'span.nav-icon\n            span.nav-icon-bullet',
  (full, cls = '', pad = '') =>
    `        <svg
          role="img"
          aria-label="${full ? c[19] : c[20]}"${cls ? `\n          class="${cls}"` : ''}
          width="88"
          height="32"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 ${full ? 312 : 102} 115"
        >
          <g style="fill: currentColor">
            <path
              d="${c[21]}"
            ></path>
            <path
              d="${c[22]}"
            ></path>${
              full
                ? `\n            <g transform="translate(118 33)">
              <path
                d="${c[23]}"
              ></path>
              <rect width="8" height="38" x="186" y="1.067" rx="1"></rect>
            </g>`
                : ''
            }
          </g>
        </svg>`.replace(/^/gm, pad),
  (full, cls = '', pad = '') =>
    `        svg${cls ? `.${cls}` : ''}(
          role="img"
          aria-label="${full ? c[19] : c[20]}"
          width="88"
          height="32"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 ${full ? 312 : 102} 115"
        )
          g(style="fill: currentColor")
            path(
              d="${c[21]}"
            )
            path(
              d="${c[22]}"
            )${
              full
                ? `\n            g(transform="translate(118 33)")
              path(
                d="${c[23]}"
              )
              rect(width="8" height="38" x="186" y="1.067" rx="1")`
                : ''
            }`.replace(/^/gm, pad),
  (vueList, iconList, pre = '', post = '') => {
    const fmt = (list, pkg) => {
      const str = list.join(', ')
      return `import {${str.length > 68 ? `\n  ${list.join(',\n  ')},\n` : ` ${str} `}} from '${pkg}'`
    }
    return `<script setup>\n${pre ? `${pre}\n` : ''}${fmt(vueList, '@coreui/vue')}\nimport { ${c[18]} } from '@coreui/icons-vue'\n${fmt(iconList, '@coreui/icons')}${post ? `\n\n${post}` : ''}\n<\/script>`
  },
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`,
  (isEx3) => [
    `  <${c[12]} class="border-end" ${isEx3 ? 'unfoldable' : 'color-scheme="dark"'}>
    <${c[15]} class="border-bottom">
      <${c[13]}>
${isEx3 ? `${c[45](true, 'd-sidebar-narrow-none')}\n${c[45](false, 'd-sidebar-narrow')}` : c[45](true)}
      </${c[13]}>
    </${c[15]}>
    <${c[16]}>
      <${c[11]}>${c[24]}</${c[11]}>
      <${c[10]} href="#">
        <${c[18]} custom-class-name="nav-icon" :icon="cilSpeedometer" /> ${c[25]}
      </${c[10]}>
      <${c[10]} href="#">
        <${c[18]} custom-class-name="nav-icon" :icon="cilSpeedometer" /> ${c[26]}
        <${c[2]} color="primary ms-auto">NEW</${c[2]}>
      </${c[10]}>
      <${c[9]}${isEx3 ? ' visible' : ''}>
        <${c[0]} #togglerContent>
          <${c[18]} custom-class-name="nav-icon" :icon="cilPuzzle" /> ${isEx3 ? c[27] : 'Nav dropdown'}
        </${c[0]}>${s[isEx3 ? 4 : 6]}
      </${c[9]}>
      <${c[10]}${isEx3 ? ' class="mt-auto"' : ''} href="${c[30]}">
        <${c[18]} custom-class-name="nav-icon" :icon="cilCloudDownload" /> ${c[29]}
      </${c[10]}>
      <${c[10]} href="${c[31]}">
        <${c[18]} custom-class-name="nav-icon" :icon="cilLayers" /> Try CoreUI <strong>PRO</strong>
      </${c[10]}>
    </${c[16]}>
  </${c[12]}>`,
    `  ${c[12]}.border-end(${isEx3 ? 'unfoldable' : 'color-scheme="dark"'})
    ${c[15]}.border-bottom
      ${c[13]}
${isEx3 ? `${c[46](true, 'd-sidebar-narrow-none')}\n${c[46](false, 'd-sidebar-narrow')}` : c[46](true)}
    ${c[16]}
      ${c[11]} ${c[24]}
      ${c[10]}(href="#")
        ${c[18]}(custom-class-name="nav-icon" :icon="cilSpeedometer")
        |  ${c[25]}
      ${c[10]}(href="#")
        ${c[18]}(custom-class-name="nav-icon" :icon="cilSpeedometer")
        |  ${c[26]} 
        ${c[2]}(color="primary ms-auto") NEW
      ${c[9]}${isEx3 ? '(visible)' : ''}
        ${c[0]}(#togglerContent)
          ${c[18]}(custom-class-name="nav-icon" :icon="cilPuzzle")
          |  ${isEx3 ? c[27] : 'Nav dropdown'}${s[isEx3 ? 5 : 7]}
      ${c[10]}${isEx3 ? '.mt-auto' : ''}(href="${c[30]}")
        ${c[18]}(custom-class-name="nav-icon" :icon="cilCloudDownload")
        |  ${c[29]}
      ${c[10]}(href="${c[31]}")
        ${c[18]}(custom-class-name="nav-icon" :icon="cilLayers")
        |  Try CoreUI 
        strong PRO`
  ],
  (pad, iconOrBullet, label) =>
    `${pad}<${c[0]} #togglerContent="{ visible }">\n${pad}  ${iconOrBullet} ${label}\n${pad}  <span class="nav-group-toggle-indicator">\n${pad}    <${c[18]} class="icon icon-sm" :icon="visible ? cilMinus : cilPlus" />\n${pad}  </span>\n${pad}</${c[0]}>\n${pad}<${c[10]} href="#">${c[42]}</${c[10]}>\n${pad}<${c[10]} href="#">${c[42]}</${c[10]}>`,
  (pad, iconOrBullet, label) =>
    `${pad}${c[0]}(#togglerContent="{ visible }")\n${pad}  ${iconOrBullet}\n${pad}  |  ${label} \n${pad}  span.nav-group-toggle-indicator\n${pad}    ${c[18]}.icon.icon-sm(:icon="visible ? cilMinus : cilPlus")\n${pad}${c[10]}(href="#") ${c[42]}\n${pad}${c[10]}(href="#") ${c[42]}`
]

const logos = [
  { label: c[19], cls: 'd-sidebar-narrow-none', vb: '0 0 312 115', full: true },
  { label: c[20], cls: 'd-sidebar-narrow', vb: '0 0 102 115', full: false }
]

const narrowItems = [
  { text: c[25], href: '#', icon: cilSpeedometer, iconName: 'cilSpeedometer' },
  { text: c[25], href: '#', icon: cilSpeedometer, iconName: 'cilSpeedometer' },
  { text: 'Download', href: c[30], icon: cilCloudDownload, iconName: 'cilCloudDownload' },
  { text: 'Get CoreUI PRO', href: c[31], icon: cilCart, iconName: 'cilCart' }
]

const dropdownItems = [
  { text: 'Account', icon: cilUser, iconName: 'cilUser' },
  { text: 'Billing', icon: cilCreditCard, iconName: 'cilCreditCard' },
  { text: c[39], icon: cilSettings, iconName: 'cilSettings' }
]

const compactItems = [
  { text: c[35], icon: cilSpeedometer, iconName: 'cilSpeedometer' },
  { text: c[36], icon: cilLayers, iconName: 'cilLayers' }
]

const customIndGroups = [
  {
    text: c[27],
    visible: true,
    openIcon: cilMinus,
    closeIcon: cilPlus,
    iconExpr: 'visible ? cilMinus : cilPlus'
  },
  {
    text: 'Alternate indicator',
    visible: false,
    openIcon: cilChevronCircleUpAlt,
    closeIcon: cilChevronCircleDownAlt,
    iconExpr: 'visible ? cilChevronCircleUpAlt : cilChevronCircleDownAlt'
  }
]

const s = Array(18).fill('')

for (const item of dropdownItems) {
  s[0] += `\n            <${c[6]} href="#">\n              <div class="d-flex align-items-center gap-2">\n                <${c[18]} :icon="${item.iconName}" />\n                ${item.text}\n              </div>\n            </${c[6]}>`
  s[1] += `\n            ${c[6]}(href="#")\n              div.d-flex.align-items-center.gap-2\n                ${c[18]}(:icon="${item.iconName}")\n                |  ${item.text}`
}

for (const item of narrowItems) {
  s[2] += `\n      <${c[17]} content="${item.text}" placement="right">\n        <${c[0]} #toggler="{ id, on }">\n          <${c[10]} href="${item.href}" :aria-describedby="id" v-on="on">\n            <${c[18]} custom-class-name="nav-icon" :icon="${item.iconName}" />\n          </${c[10]}>\n        </${c[0]}>\n      </${c[17]}>`
  s[3] += `\n      ${c[17]}(content="${item.text}" placement="right")\n        ${c[0]}(#toggler="{ id, on }")\n          ${c[10]}(href="${item.href}" :aria-describedby="id" v-on="on")\n            ${c[18]}(custom-class-name="nav-icon" :icon="${item.iconName}")`
}

for (let i = 0; i < 2; i++) {
  s[4] += `\n        <${c[10]} href="#">\n          ${c[43]} ${c[28]}\n        </${c[10]}>`
  s[5] += `\n        ${c[10]}(href="#")\n          ${c[44]}\n          |  ${c[28]}`
  s[6] += `\n        <${c[10]} href="#">\n          ${c[43]} Nav dropdown item\n        </${c[10]}>`
  s[7] += `\n        ${c[10]}(href="#")\n          ${c[44]}\n          |  Nav dropdown item`
  s[8] += `\n        <${c[10]} href="#">${c[38]}</${c[10]}>`
  s[9] += `\n        ${c[10]}(href="#") ${c[38]}`
  s[10] += `\n          <${c[10]} href="#">\n            ${c[43]} Nested child\n          </${c[10]}>`
  s[11] += `\n          ${c[10]}(href="#")\n            ${c[44].replace('\n', '\n  ')}\n            |  Nested child`
  s[12] += `\n        <${c[10]} href="#">${c[28]}</${c[10]}>`
  s[13] += `\n        ${c[10]}(href="#") ${c[28]}`
}

for (const item of compactItems) {
  s[14] += `\n      <${c[10]} href="#">\n        <${c[18]} custom-class-name="nav-icon" :icon="${item.iconName}" /> ${item.text}\n      </${c[10]}>`
  s[15] += `\n      ${c[10]}(href="#")\n        ${c[18]}(custom-class-name="nav-icon" :icon="${item.iconName}")\n        |  ${item.text}`
}

for (const g of customIndGroups) {
  const iconTag = g.visible
    ? `<${c[18]} class="icon icon-sm" :icon="${g.iconExpr}" />`
    : `<${c[18]}\n              class="icon icon-sm"\n              :icon="${g.iconExpr}"\n            />`
  s[16] += `\n      <${c[9]}${g.visible ? ' visible' : ''}>\n        <${c[0]} #togglerContent="{ visible }">\n          <${c[18]} custom-class-name="nav-icon" :icon="cilPuzzle" /> ${g.text}\n          <span class="nav-group-toggle-indicator">\n            ${iconTag}\n          </span>\n        </${c[0]}>${s[12]}\n      </${c[9]}>`
  s[17] += `\n      ${c[9]}${g.visible ? '(visible)' : ''}\n        ${c[0]}(#togglerContent="{ visible }")\n          ${c[18]}(custom-class-name="nav-icon" :icon="cilPuzzle")\n          |  ${g.text} \n          span.nav-group-toggle-indicator\n            ${c[18]}.icon.icon-sm(:icon="${g.iconExpr}")${s[13]}`
}

const sc = [
  c[47](
    c.slice(1, 17),
    [
      'cilAccountLogout',
      'cilCloudDownload',
      'cilCreditCard',
      'cilMinus',
      'cilOptions',
      'cilPlus',
      'cilPuzzle',
      'cilSettings',
      'cilSidebarClose',
      'cilSidebarOpen',
      'cilSpeedometer',
      'cilUser'
    ],
    "import { ref } from 'vue'",
    'const unfoldable = ref(false)'
  ),
  c[47]([c[10], c[12], c[13], c[15], c[16], c[17]], ['cilCart', 'cilCloudDownload', 'cilSpeedometer']),
  c[47](
    [c[2], c[9], c[10], c[11], c[12], c[13], c[15], c[16]],
    ['cilCloudDownload', 'cilLayers', 'cilPuzzle', 'cilSpeedometer']
  ),
  c[47]([c[9], c[10], c[11], c[12], c[16]], ['cilLayers', 'cilPuzzle', 'cilSpeedometer']),
  c[47]([c[9], c[10], c[12], c[16]], ['cilFolder']),
  c[47]([c[9], c[10], c[12], c[16]], ['cilPuzzle']),
  c[47](
    [c[9], c[10], c[12], c[16]],
    ['cilChevronCircleDownAlt', 'cilChevronCircleUpAlt', 'cilMinus', 'cilPlus', 'cilPuzzle']
  ),
  c[47](
    [c[3], c[9], c[10], c[12], c[14], c[16]],
    ['cilCloudDownload', 'cilLayers', 'cilPuzzle', 'cilSettings', 'cilSpeedometer'],
    "import { ref } from 'vue'",
    `const visible = ref(true)\nconst locked = ref(true)\n\nconst handleVisibleChange = (value) => {\n  if (!value && locked.value) {\n    return\n  }\n\n  visible.value = value\n}`
  )
]

const ex = [
  [
    `  <div style="height: 900px">
    <${c[12]} class="border-end h-100" :unfoldable="unfoldable">
      <${c[15]} class="position-relative">
        <${c[13]}>
${c[45](true, 'd-sidebar-narrow-none', '  ')}
${c[45](false, 'd-sidebar-narrow', '  ')}
        </${c[13]}>
        <${c[3]}
          class="d-flex d-sidebar-narrow-none"
          size="sm"
          variant="ghost"
          @click="unfoldable = !unfoldable"
        >
          <${c[18]} class="icon icon-lg d-sidebar-narrow-unfoldable" :icon="cilSidebarOpen" />
          <${c[18]} class="icon icon-lg d-sidebar-narrow-unfoldable-none" :icon="cilSidebarClose" />
        </${c[3]}>
      </${c[15]}>
      <${c[16]} variant="tree">
        <${c[11]}>${c[24]}</${c[11]}>
        <${c[10]} href="#">
          <${c[18]} custom-class-name="nav-icon" :icon="cilSpeedometer" /> ${c[25]}
        </${c[10]}>
        <${c[10]} disabled href="#">
          <${c[18]} custom-class-name="nav-icon" :icon="cilSpeedometer" /> ${c[25]}
        </${c[10]}>
        <${c[10]} href="#">
          <${c[18]} custom-class-name="nav-icon" :icon="cilSpeedometer" /> ${c[26]}
          <${c[2]} color="primary ms-auto">NEW</${c[2]}>
        </${c[10]}>
        <${c[9]} compact visible>
${c[51]('          ', `<${c[18]} custom-class-name="nav-icon" :icon="cilPuzzle" />`, c[27])}
          <${c[9]} visible>
${c[51]('            ', c[43], 'Items group 2')}
            <${c[9]}>
${c[51]('              ', c[43], 'Items group 3')}
            </${c[9]}>
          </${c[9]}>
        </${c[9]}>
        <${c[9]}>
${c[51]('          ', `<${c[18]} custom-class-name="nav-icon" :icon="cilSettings" />`, 'Settings group')}
          <${c[9]}>
${c[51]('            ', c[43], c[37])}
          </${c[9]}>
        </${c[9]}>
        <${c[10]} href="${c[30]}">
          <${c[18]} custom-class-name="nav-icon" :icon="cilCloudDownload" /> ${c[29]}
        </${c[10]}>
      </${c[16]}>
      <${c[14]}>
        <${c[4]} class="w-100" direction="dropup">
          <${c[8]}
            :caret="false"
            class="w-100 d-flex gap-2 p-1 align-items-center"
            variant="ghost"
          >
            <${c[1]} shape="rounded" size="md" src="${c[34]}" />
            <div class="small text-start d-sidebar-narrow-none">
              <div class="fw-semibold">${c[32]}</div>
              <div>${c[33]}</div>
            </div>
            <${c[18]} class="nav-icon ms-auto d-sidebar-narrow-none" :icon="cilOptions" />
          </${c[8]}>
          <${c[7]} class="w-100">
            <div class="d-flex gap-2 px-2">
              <${c[1]} shape="rounded" size="md" src="${c[34]}" />
              <div class="small text-start">
                <div class="fw-semibold">${c[32]}</div>
                <div>${c[33]}</div>
              </div>
            </div>
            <${c[5]} />${s[0]}
            <${c[5]} />
            <${c[6]} href="#">
              <div class="d-flex align-items-center gap-2">
                <${c[18]} :icon="cilAccountLogout" />
                Logout
              </div>
            </${c[6]}>
          </${c[7]}>
        </${c[4]}>
      </${c[14]}>
    </${c[12]}>
  </div>`,
    `  div(style="height: 900px")
    ${c[12]}.border-end.h-100(:unfoldable="unfoldable")
      ${c[15]}.position-relative
        ${c[13]}
${c[46](true, 'd-sidebar-narrow-none', '  ')}
${c[46](false, 'd-sidebar-narrow', '  ')}
        ${c[3]}.d-flex.d-sidebar-narrow-none(
          size="sm"
          variant="ghost"
          @click="unfoldable = !unfoldable"
        )
          ${c[18]}.icon.icon-lg.d-sidebar-narrow-unfoldable(:icon="cilSidebarOpen")
          ${c[18]}.icon.icon-lg.d-sidebar-narrow-unfoldable-none(:icon="cilSidebarClose")
      ${c[16]}(variant="tree")
        ${c[11]} ${c[24]}
        ${c[10]}(href="#")
          ${c[18]}(custom-class-name="nav-icon" :icon="cilSpeedometer")
          |  ${c[25]}
        ${c[10]}(disabled href="#")
          ${c[18]}(custom-class-name="nav-icon" :icon="cilSpeedometer")
          |  ${c[25]}
        ${c[10]}(href="#")
          ${c[18]}(custom-class-name="nav-icon" :icon="cilSpeedometer")
          |  ${c[26]} 
          ${c[2]}(color="primary ms-auto") NEW
        ${c[9]}(compact visible)
${c[52]('          ', `${c[18]}(custom-class-name="nav-icon" :icon="cilPuzzle")`, c[27])}
          ${c[9]}(visible)
${c[52]('            ', `span.nav-icon\n                span.nav-icon-bullet`, 'Items group 2')}
            ${c[9]}
${c[52]('              ', `span.nav-icon\n                  span.nav-icon-bullet`, 'Items group 3')}
        ${c[9]}
${c[52]('          ', `${c[18]}(custom-class-name="nav-icon" :icon="cilSettings")`, 'Settings group')}
          ${c[9]}
${c[52]('            ', `span.nav-icon\n                span.nav-icon-bullet`, c[37])}
        ${c[10]}(href="${c[30]}")
          ${c[18]}(custom-class-name="nav-icon" :icon="cilCloudDownload")
          |  ${c[29]}
      ${c[14]}
        ${c[4]}.w-100(direction="dropup")
          ${c[8]}.w-100.d-flex.gap-2.p-1.align-items-center(:caret="false" variant="ghost")
            ${c[1]}(shape="rounded" size="md" src="${c[34]}")
            div.small.text-start.d-sidebar-narrow-none
              div.fw-semibold ${c[32]}
              div ${c[33]}
            ${c[18]}.nav-icon.ms-auto.d-sidebar-narrow-none(:icon="cilOptions")
          ${c[7]}.w-100
            div.d-flex.gap-2.px-2
              ${c[1]}(shape="rounded" size="md" src="${c[34]}")
              div.small.text-start
                div.fw-semibold ${c[32]}
                div ${c[33]}
            ${c[5]}${s[1]}
            ${c[5]}
            ${c[6]}(href="#")
              div.d-flex.align-items-center.gap-2
                ${c[18]}(:icon="cilAccountLogout")
                |  Logout`,
    0
  ],
  [
    `  <${c[12]} class="border-end" narrow>
    <${c[15]} class="border-bottom">
      <${c[13]}>
${c[45](false)}
      </${c[13]}>
    </${c[15]}>
    <${c[16]}>${s[2]}
    </${c[16]}>
  </${c[12]}>`,
    `  ${c[12]}.border-end(narrow)
    ${c[15]}.border-bottom
      ${c[13]}
${c[46](false)}
    ${c[16]}${s[3]}`,
    1
  ],
  [...c[50](true), 2],
  [
    `  <${c[12]} class="border-end">
    <${c[16]} compact>
      <${c[11]}>Compact nav</${c[11]}>${s[14]}
      <${c[9]} visible>
        <${c[0]} #togglerContent>
          <${c[18]} custom-class-name="nav-icon" :icon="cilPuzzle" /> ${c[37]}
        </${c[0]}>${s[8]}
      </${c[9]}>
    </${c[16]}>
  </${c[12]}>`,
    `  ${c[12]}.border-end
    ${c[16]}(compact)
      ${c[11]} Compact nav${s[15]}
      ${c[9]}(visible)
        ${c[0]}(#togglerContent)
          ${c[18]}(custom-class-name="nav-icon" :icon="cilPuzzle")
          |  ${c[37]}${s[9]}`,
    3
  ],
  [
    `  <${c[12]} class="border-end">
    <${c[16]} variant="tree">
      <${c[9]} visible>
        <${c[0]} #togglerContent>
          <${c[18]} custom-class-name="nav-icon" :icon="cilFolder" /> Parent item
        </${c[0]}>
        <${c[10]} href="#">
          ${c[43]} Child item
        </${c[10]}>
        <${c[9]} visible>
          <${c[0]} #togglerContent>
            ${c[43]} ${c[37]}
          </${c[0]}>${s[10]}
        </${c[9]}>
      </${c[9]}>
    </${c[16]}>
  </${c[12]}>`,
    `  ${c[12]}.border-end
    ${c[16]}(variant="tree")
      ${c[9]}(visible)
        ${c[0]}(#togglerContent)
          ${c[18]}(custom-class-name="nav-icon" :icon="cilFolder")
          |  Parent item
        ${c[10]}(href="#")
          ${c[44]}
          |  Child item
        ${c[9]}(visible)
          ${c[0]}(#togglerContent)
            ${c[44].replace('\n', '\n  ')}
            |  ${c[37]}${s[11]}`,
    4
  ],
  [
    `  <${c[12]} class="border-end">
    <${c[16]}>
      <${c[9]} visible>
        <${c[0]} #togglerContent>
          <${c[18]} custom-class-name="nav-icon" :icon="cilPuzzle" /> ${c[27]}
        </${c[0]}>${s[12]}
      </${c[9]}>
    </${c[16]}>
  </${c[12]}>`,
    `  ${c[12]}.border-end
    ${c[16]}
      ${c[9]}(visible)
        ${c[0]}(#togglerContent)
          ${c[18]}(custom-class-name="nav-icon" :icon="cilPuzzle")
          |  ${c[27]}${s[13]}`,
    5
  ],
  [
    `  <${c[12]} class="border-end">\n    <${c[16]}>${s[16]}\n    </${c[16]}>\n  </${c[12]}>`,
    `  ${c[12]}.border-end\n    ${c[16]}${s[17]}`,
    6
  ],
  [
    `  <${c[12]} class="border-end">
    <${c[16]}>
      <${c[10]} href="#">
        <${c[18]} custom-class-name="nav-icon" :icon="cilSpeedometer" /> ${c[35]}
      </${c[10]}>
      <${c[9]} :visible="visible" @update:visible="handleVisibleChange">
        <${c[0]} #togglerContent>
          <${c[18]} custom-class-name="nav-icon" :icon="cilPuzzle" /> Active section
        </${c[0]}>
        <${c[10]} href="#">Overview</${c[10]}>
        <${c[10]} href="#">${c[39]}</${c[10]}>
      </${c[9]}>
      <${c[9]}>
        <${c[0]} #togglerContent>
          <${c[18]} custom-class-name="nav-icon" :icon="cilLayers" /> ${c[36]}
        </${c[0]}>
        <${c[10]} href="#">Base</${c[10]}>
        <${c[10]} href="#">Buttons</${c[10]}>
        <${c[9]}>
          <${c[0]} #togglerContent>
            ${c[43]} Forms
          </${c[0]}>
          <${c[10]} href="#">Inputs</${c[10]}>
          <${c[10]} href="#">Selects</${c[10]}>
        </${c[9]}>
      </${c[9]}>
      <${c[9]}>
        <${c[0]} #togglerContent>
          <${c[18]} custom-class-name="nav-icon" :icon="cilSettings" /> ${c[39]}
        </${c[0]}>
        <${c[10]} href="#">Profile</${c[10]}>
        <${c[10]} href="#">Security</${c[10]}>
      </${c[9]}>
      <${c[10]} href="${c[30]}">
        <${c[18]} custom-class-name="nav-icon" :icon="cilCloudDownload" /> ${c[29]}
      </${c[10]}>
    </${c[16]}>
    <${c[14]} class="border-top">
      <${c[3]} color="primary" size="sm" @click="locked = !locked">
        {{ locked ? '${c[40]}' : '${c[41]}' }}
      </${c[3]}>
    </${c[14]}>
  </${c[12]}>`,
    `  ${c[12]}.border-end
    ${c[16]}
      ${c[10]}(href="#")
        ${c[18]}(custom-class-name="nav-icon" :icon="cilSpeedometer")
        |  ${c[35]}
      ${c[9]}(:visible="visible" @update:visible="handleVisibleChange")
        ${c[0]}(#togglerContent)
          ${c[18]}(custom-class-name="nav-icon" :icon="cilPuzzle")
          |  Active section
        ${c[10]}(href="#") Overview
        ${c[10]}(href="#") ${c[39]}
      ${c[9]}
        ${c[0]}(#togglerContent)
          ${c[18]}(custom-class-name="nav-icon" :icon="cilLayers")
          |  ${c[36]}
        ${c[10]}(href="#") Base
        ${c[10]}(href="#") Buttons
        ${c[9]}
          ${c[0]}(#togglerContent)
            ${c[44].replace('\n', '\n  ')}
            |  Forms
          ${c[10]}(href="#") Inputs
          ${c[10]}(href="#") Selects
      ${c[9]}
        ${c[0]}(#togglerContent)
          ${c[18]}(custom-class-name="nav-icon" :icon="cilSettings")
          |  ${c[39]}
        ${c[10]}(href="#") Profile
        ${c[10]}(href="#") Security
      ${c[10]}(href="${c[30]}")
        ${c[18]}(custom-class-name="nav-icon" :icon="cilCloudDownload")
        |  ${c[29]}
    ${c[14]}.border-top
      ${c[3]}(color="primary" size="sm" @click="locked = !locked") {{ locked ? '${c[40]}' : '${c[41]}' }}`,
    7
  ],
  [...c[50](false), 2]
].map(([h, p, i]) => [c[48](h, sc[i]), c[49](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[12],
    note: '此元件的根節點是 Fragment（側邊欄 .sidebar 加上手機版的背景遮罩），只有 class 會被手動套用到 .sidebar，其他原生屬性與事件監聽不會落在任何元素上。',
    props: [
      { name: 'colorScheme', type: "'dark' | 'light'", desc: '側邊欄配色，加上 .sidebar-dark 或 .sidebar-light。' },
      { name: 'narrow', type: 'boolean', default: 'false', desc: '縮窄模式，只顯示圖示（.sidebar-narrow）。' },
      { name: 'overlaid', type: 'boolean', default: 'false', desc: '浮動模式（.sidebar-overlaid），蓋在內容上而不佔位；此模式下預設為隱藏，需由 visible 開啟。' },
      { name: 'placement', type: "'start' | 'end'", desc: '側邊欄位於起始側或結束側（.sidebar-start / .sidebar-end）。' },
      { name: 'position', type: "'fixed'", desc: '固定定位（.sidebar-fixed）。' },
      { name: 'size', type: "'sm' | 'lg' | 'xl'", desc: '側邊欄寬度（.sidebar-sm / .sidebar-lg / .sidebar-xl）。' },
      { name: 'unfoldable', type: 'boolean', default: 'false', desc: '縮窄模式下滑鼠移入時自動展開（.sidebar-narrow-unfoldable）。' },
      { name: 'visible', type: 'boolean', desc: '控制顯示狀態：桌面版控制是否隱藏（false 會加上 .hide），手機版或 overlaid 模式控制是否展開（.show）。未設定時初始狀態為「非 overlaid 即顯示」；之後只在此值變更時才會同步。' }
    ],
    events: [
      { name: 'visible-change', args: '(visible: boolean)', desc: '側邊欄進出視窗範圍時（含動畫結束後與視窗縮放時重新計算）以及手機版點擊外部關閉時觸發，參數為是否可見。' },
      { name: 'show', desc: '側邊欄進入視窗範圍時觸發。' },
      { name: 'hide', desc: '側邊欄離開視窗範圍時觸發。' }
    ]
  },
  {
    name: c[13],
    props: [
      { name: 'as', type: 'string', default: "'div'", desc: '渲染的 HTML 標籤。因為預設值為 div，只傳 href 不會自動變成 a，需另外設定 as="a"。' },
      { name: 'href', type: 'string', desc: '連結位址，直接設為渲染元素的 href 屬性。' }
    ]
  },
  {
    name: c[16],
    props: [
      { name: 'as', type: 'object | string', default: "'ul'", desc: '渲染的標籤或元件。' },
      { name: 'compact', type: 'boolean', default: 'false', desc: '緊湊模式，加上 .compact 縮小項目間距。' },
      { name: 'variant', type: "'tree'", desc: '傳入 tree 時加上 .sidebar-nav-tree，樣式改為樹狀；其他值無效果。' }
    ]
  }
]
</script>
