<template>
  <div class="app-layout">
    <!-- 側邊欄 (Side Menu) -->
    <aside class="sidebar-container bg-dark text-white border-end">
      <!-- 側邊欄頂部標題 -->
      <div
        class="sidebar-header p-3 border-bottom border-secondary d-flex align-items-center justify-content-between"
      >
        <div>
          <h5 class="m-0 fw-bold text-white">CoreUI Vue 測試</h5>
          <small class="text-secondary">共 {{ allRoutes.length }} 個組件</small>
        </div>
      </div>

      <!-- 語法切換 Switch (HTML / PUG) -->
      <div
        class="syntax-switch-container px-3 py-2 border-bottom border-secondary bg-dark bg-opacity-75 d-flex align-items-center justify-content-between"
      >
        <span
          class="small fw-bold user-select-none"
          :class="syntaxMode === 'html' ? 'text-primary' : 'text-secondary'"
          style="cursor: pointer"
          @click="setMode('html')"
        >
          HTML
        </span>
        <div class="form-check form-switch m-0 d-flex align-items-center">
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
          class="small fw-bold user-select-none"
          :class="syntaxMode === 'pug' ? 'text-warning' : 'text-secondary'"
          style="cursor: pointer"
          @click="setMode('pug')"
        >
          PUG
        </span>
      </div>

      <!-- 即時關鍵字搜尋框 -->
      <div class="p-3 border-bottom border-secondary bg-dark">
        <div class="input-group input-group-sm">
          <input
            v-model="searchQuery"
            type="text"
            class="form-control form-control-sm bg-secondary text-white border-secondary"
            placeholder="搜尋組件 (如 alert, table)..."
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
      <nav class="sidebar-nav flex-grow-1 p-2 overflow-auto">
        <ul class="nav nav-pills flex-column gap-1">
          <li v-for="item in filteredRoutes" :key="item.path" class="nav-item">
            <router-link
              :to="item.path"
              class="nav-link py-2 px-3 text-light d-flex align-items-center rounded"
              :class="{ 'active fw-bold': currentPath === item.path }"
            >
              <span class="text-truncate">{{ item.meta.title }}</span>
            </router-link>
          </li>
          <li
            v-if="filteredRoutes.length === 0"
            class="p-3 text-center text-muted"
          >
            查無符合「{{ searchQuery }}」的組件
          </li>
        </ul>
      </nav>
    </aside>

    <!-- 主要內容區 (Main Content) -->
    <main class="main-container flex-grow-1 d-flex flex-column bg-light">
      <!-- 頂部導航列 -->
      <header
        class="navbar navbar-expand navbar-light bg-white border-bottom px-4 py-2 sticky-top"
      >
        <div
          class="container-fluid p-0 d-flex justify-content-between align-items-center"
        >
          <div>
            <h1 class="m-0 fs-4 fw-bold text-dark">
              {{ currentTitle }}
            </h1>
          </div>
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
        </div>
      </header>

      <!-- 內容區與右側目錄區域 -->
      <div class="page-content-wrapper flex-grow-1 d-flex overflow-hidden">
        <!-- 頁面主體渲染區 -->
        <div
          ref="scrollContainer"
          class="content-body flex-grow-1 p-4 overflow-auto"
        >
          <div v-if="pageError" class="alert alert-danger">
            <h6 class="alert-heading fw-bold mb-1">❌ Page error</h6>
            <p class="mb-1 fw-bold">{{ pageError.message }}</p>
            <p class="mb-0 small text-muted">{{ pageError.source }}</p>
          </div>
          <router-view v-slot="{ Component, route: viewRoute }">
            <div :key="viewRoute.path" class="doc-page">
              <component :is="Component" />
            </div>
          </router-view>
        </div>

        <!-- 右側目錄次導航 (Right Aside Nav / On this page) -->
        <aside
          v-if="currentTocItems && currentTocItems.length"
          class="right-aside-nav border-start bg-white d-none d-xl-flex flex-column"
        >
          <div
            class="toc-header px-3 py-2 border-bottom d-flex align-items-center justify-content-between"
          >
            <span class="fw-bold text-uppercase text-secondary toc-heading">
              On this page
            </span>
          </div>

          <nav class="toc-nav flex-grow-1 p-2 overflow-auto">
            <ul class="list-unstyled m-0 p-0">
              <li
                v-for="h2 in currentTocItems"
                :key="h2.id"
                class="toc-item mb-1"
              >
                <!-- 一級選單 (Level 2) -->
                <a
                  href="javascript:void(0)"
                  class="toc-link d-block text-decoration-none fw-semibold rounded text-dark"
                  :class="{
                    active: activeId === h2.id,
                    'is-parent': isParentOf(h2.id)
                  }"
                  @click="scrollToItem(h2)"
                >
                  {{ h2.title }}
                </a>

                <!-- 二級選單 (Level 3) -->
                <ul
                  v-if="h2.children && h2.children.length"
                  class="toc-sublist list-unstyled ps-1 mt-1 border-start ms-1"
                >
                  <li
                    v-for="h3 in h2.children"
                    :key="h3.id"
                    class="toc-subitem mb-1"
                  >
                    <a
                      href="javascript:void(0)"
                      class="toc-link toc-link-sub d-block text-decoration-none rounded text-secondary"
                      :class="{ active: activeId === h3.id }"
                      @click="scrollToItem(h3)"
                    >
                      {{ h3.title }}
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </nav>
        </aside>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, watch, onErrorCaptured } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { docRoutes } from './router/index.js'
import { tocData } from './data/tocData.js'
import { useSyntaxMode } from './composables/useSyntaxMode.js'
import { useScrollSpy } from './composables/useScrollSpy.js'
import { apiTocItem } from './composables/useApiToc.js'

const route = useRoute()
const router = useRouter()
const { syntaxMode, toggleMode, setMode } = useSyntaxMode()

const allRoutes = docRoutes
const searchQuery = ref('')
const scrollContainer = ref(null)

const filteredRoutes = computed(() => {
  if (!searchQuery.value.trim()) return allRoutes
  const q = searchQuery.value.trim().toLowerCase()
  return allRoutes.filter(r => r.meta.title.toLowerCase().includes(q))
})

const currentPath = computed(() => route.path)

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

// 右側 TOC 資料
const currentToc = computed(() => {
  return tocData[route.path] || null
})

const currentTocItems = computed(() => {
  const items = currentToc.value ? currentToc.value.items : []
  // <ApiTable> registers its own "API" entry when the page has one
  return apiTocItem.value ? [...items, apiTocItem.value] : items
})

// 右側目錄 Scrollspy：以 id 精確比對卡片，永遠只有一個 active
const { activeId, isParentOf, scrollToItem } = useScrollSpy(
  scrollContainer,
  currentTocItems,
  () => route.path
)

// Page-level error boundary: a page that throws in setup/render must not take the whole router-view down
const pageError = ref(null)
onErrorCaptured((err, instance, info) => {
  const name = instance?.$options?.name || instance?.$options?.__name || 'anonymous'
  pageError.value = { message: err?.message || String(err), source: `<${name}> · ${info}` }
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

const navigateOffset = offset => {
  const nextIdx = currentIndex.value + offset
  if (nextIdx >= 0 && nextIdx < allRoutes.length) {
    router.push(allRoutes[nextIdx].path)
  }
}
</script>

<style scoped>
.app-layout {
  display: flex;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
}

.sidebar-container {
  width: 240px;
  min-width: 240px;
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.sidebar-nav {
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

.main-container {
  height: 100vh;
  overflow: hidden;
}

.page-content-wrapper {
  position: relative;
  height: 100%;
}

.content-body {
  background-color: #f8f9fa;
}

.right-aside-nav {
  width: 200px;
  min-width: 200px;
  max-width: 200px;
  height: 100%;
}

.toc-heading {
  font-size: 0.72rem;
  letter-spacing: 0.5px;
}

.toc-nav {
  scrollbar-width: thin;
  scrollbar-color: #dee2e6 transparent;
}

.toc-nav::-webkit-scrollbar {
  width: 4px;
}
.toc-nav::-webkit-scrollbar-thumb {
  background-color: #dee2e6;
  border-radius: 2px;
}

.toc-link {
  transition: all 0.15s ease-in-out;
  font-size: 0.78rem;
  padding: 0.25rem 0.5rem;
  line-height: 1.35;
  color: #495057;
}

.toc-link-sub {
  font-size: 0.72rem;
  padding: 0.2rem 0.4rem 0.2rem 0.5rem;
}

.toc-link:hover {
  background-color: rgba(13, 110, 253, 0.08);
}

.toc-link.active {
  color: #0d6efd !important;
  background-color: rgba(13, 110, 253, 0.1);
}

.toc-link-sub.active {
  font-weight: 700;
}

.toc-link.is-parent:not(.active) {
  color: #212529 !important;
  box-shadow: inset 2px 0 0 rgba(13, 110, 253, 0.45);
}

.nav-link {
  transition: all 0.15s ease-in-out;
}

.nav-link:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.nav-link.active {
  background-color: #0d6efd !important;
  color: #fff !important;
}

.cursor-pointer {
  cursor: pointer;
}

.syntax-switch-container {
  background-color: rgba(33, 37, 41, 0.6);
}

</style>
