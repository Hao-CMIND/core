<template>
  <!-- 側邊欄 (Side Menu) -->
  <aside class="sidebar-container">
    <!-- 側邊欄頂部標題 -->
    <div class="sidebar-header">
      <div>
        <h5 class="m-0 text-white">CoreUI Vue</h5>
        <small class="text-secondary">共 {{ allRoutes.length }} 個組件</small>
      </div>
    </div>

    <!-- 語法切換 Switch (HTML / PUG) -->
    <div class="syntax-switch">
      <span
        class="syntax-label"
        :class="syntaxMode === 'html' ? 'text-primary' : 'text-secondary'"
        @click="setMode('html')"
      >
        HTML
      </span>
      <div class="form-check form-switch syntax-toggle">
        <input
          id="templateSyntaxSwitch"
          class="form-check-input cursor-pointer"
          type="checkbox"
          role="switch"
          :checked="syntaxMode === 'pug'"
          @change="toggleMode"
        />
      </div>
      <span
        class="syntax-label"
        :class="syntaxMode === 'pug' ? 'text-warning' : 'text-secondary'"
        @click="setMode('pug')"
      >
        PUG
      </span>
    </div>

    <!-- 即時關鍵字搜尋框 -->
    <div class="sidebar-search">
      <div class="input-group input-group-sm">
        <input
          v-model="searchQuery"
          type="text"
          class="form-control form-control-sm sidebar-search-input"
          placeholder="搜尋組件 (如 alert, forms)..."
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

    <!-- 頁面清單 -->
    <nav class="sidebar-nav">
      <ul class="nav nav-pills flex-column gap-1">
        <li
          v-for="item in filteredRoutes"
          :key="item.path"
          class="nav-item"
          :data-kw="item.meta.kw"
        >
          <CButtonGroup class="w-100">
            <router-link
              :to="item.path"
              class="nav-link sidebar-link"
              :class="{
                'active fw-bold': currentPath === item.path,
                'rounded-end-0': showToc(item)
              }"
            >
              {{ item.meta.title }}
            </router-link>
            <button
              v-if="showToc(item)"
              class="btn text-light toc-toggle"
              type="button"
              :aria-expanded="tocOpen"
              aria-label="切換頁面目錄"
              @click="tocOpen = !tocOpen"
            >
              {{ tocOpen ? '▾' : '▸' }}
            </button>
          </CButtonGroup>

          <!-- Scrollspy：只在目前頁面的 nav-item 內顯示，可折疊 -->
          <CCollapse v-if="showToc(item)" :visible="tocOpen">
            <nav class="toc-nav mt-1">
              <ul class="list-unstyled m-0">
                <li v-for="h2 in currentTocItems" :key="h2.id">
                  <!-- 一級選單 (Level 2) -->
                  <a
                    :href="`#${h2.id}`"
                    class="toc-link fw-semibold"
                    :class="{
                      active: activeId === h2.id,
                      'is-parent': isParentOf(h2.id)
                    }"
                    @click.prevent="scrollToItem(h2)"
                  >
                    {{ h2.title }}
                  </a>

                  <!-- 二級選單 (Level 3) -->
                  <ul
                    v-if="h2.children && h2.children.length"
                    class="toc-sub"
                  >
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

  <!-- 主要內容區 (Main Content) -->
  <main class="main-content">
    <!-- 頂部導航列 -->
    <header class="navbar main-header">
      <h1 class="main-title fs-4">
        {{ currentTitle }}
      </h1>
      <div class="d-flex gap-2">
        <button
          class="btn btn-sm btn-outline-secondary"
          :disabled="currentIndex <= 0"
          @click="navigateOffset(-1)"
        >
          ← 上一個
        </button>
        <button
          class="btn btn-sm btn-outline-secondary"
          :disabled="currentIndex >= allRoutes.length - 1"
          @click="navigateOffset(1)"
        >
          下一個 →
        </button>
      </div>
    </header>

    <!-- 頁面主體渲染區 -->
    <div ref="scrollContainer" class="content-body p-4 overflow-auto">
      <div v-if="pageError" class="alert alert-danger">
        <h6 class="alert-heading fw-bold mb-1">❌ Page error</h6>
        <p class="mb-1 fw-bold">{{ pageError.message }}</p>
        <p class="page-error-source">{{ pageError.source }}</p>
      </div>
      <router-view v-slot="{ Component, route: viewRoute }">
        <div :key="viewRoute.path" class="doc-page">
          <component :is="Component" />
        </div>
      </router-view>
    </div>
  </main>
</template>

<script setup>
import { ref, computed, watch, onErrorCaptured } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { docRoutes } from './router/index.js'
import { tocData } from './data/tocData.js'
import { useSyntaxMode } from './composables/useSyntaxMode.js'
import { useScrollSpy } from './composables/useScrollSpy.js'
import { apiTocItem } from './composables/useApiToc.js'
import CCollapse from '@/coreui/components/CCollapse.vue'
import CButtonGroup from '@/coreui/components/CButtonGroup.vue'

const route = useRoute()
const router = useRouter()
const { syntaxMode, toggleMode, setMode } = useSyntaxMode()

const allRoutes = docRoutes
const searchQuery = ref('')
const scrollContainer = ref(null)
const tocOpen = ref(true)

const filteredRoutes = computed(() => {
  if (!searchQuery.value.trim()) return allRoutes
  const q = searchQuery.value.trim().toLowerCase()
  return allRoutes.filter(
    r =>
      r.meta.title.toLowerCase().includes(q) ||
      (r.meta.kw || '').toLowerCase().includes(q)
  )
})

const currentPath = computed(() => route.path)

const showToc = item =>
  currentPath.value === item.path && currentTocItems.value.length > 0

const currentTitle = computed(
  () => tocData[route.path]?.heading || 'CoreUI Vue components'
)

const currentDoc = computed(() => {
  const current = allRoutes.find(r => r.path === route.path)
  return current ? current.meta.doc : ''
})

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
    tocOpen.value = true
    if (scrollContainer.value) {
      scrollContainer.value.scrollTop = 0
    }
  }
)

const navigateOffset = offset => {
  const nextIdx = currentIndex.value + offset
  if (nextIdx >= 0 && nextIdx < allRoutes.length) {
    router.push(allRoutes[nextIdx].path)
  }
}
</script>

<style>
.sidebar-container {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  width: 200px;
  background-color: rgba(var(--dark-rgb), 1);
}

.sidebar-header {
  padding: 1rem;
  border-bottom: var(--border-width) var(--border-style)
    rgba(var(--secondary-rgb), 1);
}

.syntax-switch {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 1rem;
  border-bottom: var(--border-width) var(--border-style)
    rgba(var(--secondary-rgb), 1);
}

.syntax-label {
  font-size: 0.875em;
  font-weight: 700;
  user-select: none;
  cursor: pointer;
}

.syntax-toggle {
  display: flex;
  align-items: center;
  margin: 0;
}

.sidebar-search {
  padding: 1rem;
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
  overflow: auto;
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
  flex-direction: column;
  overflow: hidden;
}

.main-header {
  padding: 0.5rem 1.5rem;
  border-bottom: var(--border-width) var(--border-style) var(--border-color);
}

.main-title {
  margin: 0;
  font-weight: 700;
  color: rgba(var(--dark-rgb), 1);
}

.content-body {
  background-color: #f8f9fa;
}

.page-error-source {
  margin-bottom: 0;
  font-size: 0.875em;
  color: var(--secondary-color);
}

.toc-toggle {
  line-height: 1;
  padding: 0.25rem 0.5rem;
  background-color: #0d6efd;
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
  font-size: 0.72rem;
  padding: 0.2rem 0.4rem 0.2rem 0.5rem;
}

.toc-link:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.toc-link.active {
  color: #6ea8fe !important;
  background-color: rgba(13, 110, 253, 0.2);
}

.toc-link-sub.active {
  font-weight: 700;
}

.toc-link.is-parent:not(.active) {
  color: #fff !important;
  box-shadow: inset 2px 0 0 rgba(13, 110, 253, 0.7);
}

.sidebar-nav .nav-link {
  transition: all 0.15s ease-in-out;
}

.sidebar-nav .sidebar-link {
  flex-grow: 1;
  padding: 0.5rem 1rem;
  border-radius: var(--border-radius);
  color: rgba(var(--light-rgb), 1) !important;
}

.sidebar-nav .nav-link:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.sidebar-nav .nav-link.active {
  background-color: #0d6efd !important;
  color: #fff !important;
}

.cursor-pointer {
  cursor: pointer;
}
</style>
