<template>
  <aside class="sidebar-container">
    <div class="sidebar-header">
      <h5 class="m-0 text-white">CoreUI Vue</h5>
    </div>
    <div class="syntax-switch">
      <CNav variant="enclosed-pills">
        <CNavItem>
          <CNavLink
            href="#"
            :active="syntaxMode === 'html'"
            @click="setSyntaxMode('html')"
          >
            HTML
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink
            href="#"
            :active="syntaxMode === 'pug'"
            @click="setSyntaxMode('pug')"
          >
            PUG
          </CNavLink>
        </CNavItem>
      </CNav>
    </div>
    <div class="sidebar-search">
      <div class="input-group input-group-sm">
        <input
          v-model="searchQuery"
          type="text"
          name="search"
          class="form-control form-control-sm sidebar-search-input"
          placeholder="搜尋組件"
        />
        <button
          v-if="searchQuery"
          class="btn btn-outline-light btn-sm"
          type="button"
          @click="searchQuery = ''"
        >
          ✕
        </button>
      </div>
    </div>
    <nav class="sidebar-nav">
      <ul class="nav flex-column">
        <li
          v-for="item in filteredRoutes"
          :key="item.path"
          class="nav-item"
          :data-kw="tocData[item.path]?.kw"
        >
          <CButtonGroup class="w-100">
            <router-link
              :to="item.path"
              class="nav-link sidebar-link"
              :class="{
                active: currentPath === item.path
              }"
            >
              {{ tocData[item.path]?.title || item.name }}
            </router-link>
            <button
              v-if="showToc(item)"
              class="btn btn-primary toc-toggle"
              type="button"
              :aria-expanded="tocOpen"
              aria-label="切換頁面目錄"
              @click="tocOpen = !tocOpen"
            >
              {{ tocOpen ? '▾' : '▸' }}
            </button>
          </CButtonGroup>
          <CCollapse v-if="showToc(item)" :visible="tocOpen">
            <nav class="toc-nav">
              <ul class="list-unstyled m-0">
                <li v-for="h2 in currentTocItems" :key="h2.id">
                  <a
                    :href="`#${h2.id}`"
                    class="toc-link"
                    :class="{
                      active: activeId === h2.id,
                      'is-parent': isParentOf(h2.id)
                    }"
                    @click.prevent="scrollToItem(h2)"
                  >{{ h2.title }}</a>
                  <ul v-if="h2.children && h2.children.length" class="toc-sub">
                    <li v-for="h3 in h2.children" :key="h3.id">
                      <a
                        :href="`#${h3.id}`"
                        class="toc-link toc-link-sub"
                        :class="{ active: activeId === h3.id }"
                        @click.prevent="scrollToItem(h3)"
                      >
                        {{ h3.title }}
                      </a>
                    </li>
                  </ul>
                </li>
              </ul>
            </nav>
          </CCollapse>
        </li>
      </ul>
    </nav>
  </aside>
  <main ref="scrollContainer" class="main-content">
    <header class="navbar main-header">
      <h1 class="main-title fs-4">
        {{ currentTitle }}
      </h1>
      <div class="d-flex gap-2">
        <router-link
          :to="prevRoute || currentPath"
          class="btn btn-sm btn-outline-secondary"
          :class="{ disabled: !prevRoute }"
          :aria-disabled="!prevRoute ? 'true' : undefined"
          :tabindex="!prevRoute ? -1 : undefined"
          @click="!prevRoute && $event.preventDefault()"
        >
          ← 上一個
        </router-link>
        <router-link
          :to="nextRoute || currentPath"
          class="btn btn-sm btn-outline-secondary"
          :class="{ disabled: !nextRoute }"
          :aria-disabled="!nextRoute ? 'true' : undefined"
          :tabindex="!nextRoute ? -1 : undefined"
          @click="!nextRoute && $event.preventDefault()"
        >
          下一個 →
        </router-link>
        <a
          :href="downloadHref"
          :download="currentSlug ? `${currentSlug}.zip` : undefined"
          class="btn btn-sm btn-outline-secondary"
          :class="{ disabled: !currentSlug }"
          :aria-disabled="!currentSlug ? 'true' : undefined"
          :tabindex="!currentSlug ? -1 : undefined"
          @click="!currentSlug && $event.preventDefault()"
        >
          下載元件
        </a>
      </div>
    </header>
    <div class="content-body doc-page">
      <div v-if="pageError" class="alert alert-danger">
        <h6 class="alert-heading fw-bold mb-1">❌ Page error</h6>
        <p class="mb-1 fw-bold">{{ pageError.message }}</p>
        <p class="page-error-source">{{ pageError.source }}</p>
      </div>
      <router-view v-slot="{ Component, route: viewRoute }">
          <component :key="viewRoute.path" :is="Component" />
      </router-view>
    </div>
  </main>
</template>
<script setup>
import { ref, computed, watch, onErrorCaptured } from 'vue'
import { useRoute } from 'vue-router'
import { docRoutes } from './router/index.js'
import { tocData } from './data/tocData.js'
import { useSyntaxMode } from './composables/useSyntaxMode.js'
import { useScrollSpy } from './composables/useScrollSpy.js'
import { apiTocItem } from './composables/useApiToc.js'
import CCollapse from '@/coreui/components/Collapse.vue'
import CButtonGroup from '@/coreui/components/ButtonGroup.vue'
import CNav from '@/coreui/components/Nav.vue'
import CNavItem from '@/coreui/components/NavItem.vue'
import CNavLink from '@/coreui/components/NavLink.vue'
const route = useRoute()
const { syntaxMode, setSyntaxMode } = useSyntaxMode()
const allRoutes = docRoutes
const searchQuery = ref('')
const scrollContainer = ref(null)
const tocOpen = ref(true)
const filteredRoutes = computed(() => {
  if (!searchQuery.value.trim()) return allRoutes
  const q = searchQuery.value.trim().toLowerCase()
  return allRoutes.filter(r => {
    const info = tocData[r.path]
    return (
      (info?.title || '').toLowerCase().includes(q) ||
      (info?.kw || '').toLowerCase().includes(q)
    )
  })
})
const currentPath = computed(() => route.path)
const showToc = item =>
  currentPath.value === item.path && currentTocItems.value.length > 0
const currentTitle = computed(
  () => tocData[route.path]?.heading || 'CoreUI Vue components'
)
const currentIndex = computed(() => {
  return allRoutes.findIndex(r => r.path === route.path)
})
// 側邊欄 TOC 資料
const currentToc = computed(() => {
  return tocData[route.path] || null
})
const currentTocItems = computed(() => {
  const items = currentToc.value ? currentToc.value.items : []
  // <ApiTable> registers its own "API" entry when the page has one
  return apiTocItem.value ? [...items, apiTocItem.value] : items
})
// 側邊欄目錄 Scrollspy：以 id 精確比對卡片，永遠只有一個 active
const { activeId, isParentOf, scrollToItem } = useScrollSpy(
  scrollContainer,
  currentTocItems,
  () => route.path
)
// Page-level error boundary: a page that throws in setup/render must not take the whole router-view down
const pageError = ref(null)
onErrorCaptured((err, instance, info) => {
  const name =
    instance?.$options?.name || instance?.$options?.__name || 'anonymous'
  pageError.value = {
    message: err?.message || String(err),
    source: `<${name}> · ${info}`
  }
  console.error(`[Page error] <${name}> (${info}):`, err)
  return false
})
// 切換頁面時重置滾動
watch(
  () => route.path,
  () => {
    pageError.value = null
    if (scrollContainer.value) {
      scrollContainer.value.scrollTop = 0
    }
  }
)
const prevRoute = computed(() =>
  currentIndex.value > 0 ? allRoutes[currentIndex.value - 1].path : null
)
const nextRoute = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < allRoutes.length - 1
    ? allRoutes[currentIndex.value + 1].path
    : null
)
const currentSlug = computed(
  () => allRoutes[currentIndex.value]?.path.replace(/^\/+/, '') || ''
)
const downloadHref = computed(() =>
  currentSlug.value
    ? `${import.meta.env.BASE_URL}download/${currentSlug.value}.zip`
    : undefined
)
</script>
<style>
body{
  --light-rgb: 243, 244, 247;
  --dark-rgb: 33, 38, 49;
  --secondary-rgb: 107, 119, 133;
  --white-rgb: 255, 255, 255;
  --border-radius: 0.375rem;
  --sidebar-nav-link-border-radius: 0.375rem;
  --border-width: 1px;
  --border-style: solid;
}

.doc-page > :is(h2, h3, h4, h5, h6) {
  margin-top: 2rem;
  margin-bottom: 1rem;
}

.doc-page > :first-child {
  margin-top: 0;
}
.app-body{
  display: flex;
  flex-wrap: wrap;
}
.sidebar-container {
  display: flex;
  flex-direction: column;
  flex-grow: 0;
  flex-shrink: 0;
  flex-basis: 250px;
  height: 100vh;
  background-color: rgba(var(--dark-rgb), 1);
}
.sidebar-header {
  padding: 1rem;
  border-bottom: var(--border-width) var(--border-style)
    rgba(var(--secondary-rgb), 1);
}
.syntax-switch {
  display: flex;
  justify-content: center;
  padding: 0.5rem 1rem;
  border-bottom: var(--border-width) var(--border-style)
    rgba(var(--secondary-rgb), 1);
}
.syntax-switch .nav-enclosed{
  --nav-enclosed-padding:.25rem;
  --nav-enclosed-bg: rgba(var(--secondary-rgb), 1) !important
}
.syntax-switch .nav-link{
  --nav-enclosed-link-padding-y: .125rem;
  --nav-link-font-size: .875rem;
  --nav-enclosed-bg: rgba(var(--secondary-rgb), 1) !important
}
.sidebar-search {
  padding: .5rem 1rem;
  border-bottom: var(--border-width) var(--border-style)
    rgba(var(--secondary-rgb), 1);
}
.sidebar-search-input {
  background-color: rgba(var(--secondary-rgb), 1) !important;
  border-color: rgba(var(--secondary-rgb), 1) !important;
  color: rgba(var(--white-rgb), 1) !important;
}
.sidebar-nav {
  flex-grow: 1;
  padding: 0.5rem;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: #6c757d #212529;
}
.sidebar-nav::-webkit-scrollbar {
  width: 6px;
}
.sidebar-nav::-webkit-scrollbar-thumb {
  background-color: #6c757d;
  border-radius: 3px;
}
.main-content {
  display: flex;
  flex-grow: 1;
  flex-direction: column;
  width: 0;
  height: 100vh;
  overflow-y: auto;
}
.main-header {
  padding: 0.5rem 1.5rem;
  border-bottom: var(--border-width) var(--border-style) var(--border-color);
  position: sticky;
  top: 0;
  z-index: 1020;
  background-color: #fff;
}
.main-title {
  margin: 0;
  font-weight: 700;
  color: rgba(var(--dark-rgb), 1);
}
.content-body {
  padding: 1.5rem;
  flex-grow: 1;
  background-color: #f8f9fa;
}
.page-error-source {
  margin-bottom: 0;
  font-size: 0.875em;
  color: var(--secondary-color);
}
.btn-group .toc-toggle {
  flex-grow: 0;
  line-height: 1;
  padding: 0.25rem 0.5rem;
  border-radius: 0 0.375rem 0.375rem 0;
}
.toc-link {
  display: block;
  border-radius: var(--border-radius);
  transition: all 0.15s ease-in-out;
  font-size: 0.78rem;
  padding: 0.25rem 0.5rem;
  line-height: 1.35;
  color: #adb5bd;
}
.toc-link,
.toc-link:hover {
  text-decoration: none;
}
.toc-sub {
  margin-top: 0.25rem;
  margin-left: 0.25rem;
  padding-left: 0.25rem;
  list-style: none;
  border-left: var(--border-width) var(--border-style)
    rgba(var(--secondary-rgb), 1);
}
.toc-link-sub {
  font-size: 0.75rem;
}
.toc-link:hover {
  background-color: rgba(255, 255, 255, 0.1);
}
.toc-link.active {
  color: #fff !important;
  background-color: #3634a3;
  font-weight: 600;
}
.toc-link-sub.active {
  font-weight: 700;
  color: #fff !important;
  background-color: #3634a3;
}
.toc-link.is-parent:not(.active) {
  color: #fff !important;
  box-shadow: inset 2px 0 0 #3634a3;
}
.sidebar-nav .nav-link {
  font-weight: bold;
  transition: all 0.15s ease-in-out;
}
.sidebar-nav .sidebar-link {
  padding: 0.5rem 1rem;
  color: rgba(var(--light-rgb), 1) !important;
}
.sidebar-nav .nav-link:hover {
  background-color: rgba(255, 255, 255, 0.1);
}
.sidebar-nav .nav-link.active,
.toc-toggle {
  background-color: #5856d6;
}
.sidebar-nav .nav-link.active {
  border-start-end-radius: 0 !important;
  border-end-end-radius: 0 !important;
}
.toc-nav {
  margin-top: 0.25rem;
  padding-left: 1rem;
  padding-bottom: 0.25rem;
  padding-right: 0.5rem;
  border-right: 1px dotted #6c757d;
  border-bottom: 1px dotted #6c757d;
  border-left: 1px dotted #6c757d;
  border-radius: var(--sidebar-nav-link-border-radius);
  color: #f3f4f7;
}

</style>
