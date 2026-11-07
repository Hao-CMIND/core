<template>
  <div class="card test-doc-card">
    <div class="card-body">
      <!-- 缺漏組件警示 -->
      <div v-if="missingList.length" class="alert alert-warning mb-3">
        <h6 class="alert-heading fw-bold mb-1">⚠️ CoreUI 組件缺漏通知</h6>
        <p class="mb-1">
          下列組件未在 <code>vue/src/coreui/components</code> 實作：
        </p>
        <ul class="mb-0">
          <li
            v-for="item in missingList"
            :key="item"
            class="fw-semibold text-danger"
          >
            {{ item }}
          </li>
        </ul>
      </div>

      <!-- 運行時錯誤捕獲警示 -->
      <div v-if="runtimeError" class="alert alert-danger mb-3">
        <h6 class="alert-heading fw-bold mb-1">
          ❌ 捕捉到組件運行時錯誤 (Runtime Error)
        </h6>
        <p class="mb-1 fw-bold">{{ runtimeError.message }}</p>
        <p v-if="errorSource" class="mb-1 small text-muted">
          {{ errorSource }}
        </p>
        <pre
          class="bg-dark text-white p-2 rounded small mt-2 mb-0"
          style="max-height: 200px; overflow: auto"
          >{{ runtimeError.stack }}</pre
        >
      </div>

      <!-- 範例渲染區塊 -->
      <div v-if="!runtimeError" class="test-preview-area">
        <slot>
          <div v-if="missingList.length" class="text-muted fst-italic">
            (因組件缺失，無法渲染動態範例，請參考下方代碼)
          </div>
        </slot>
      </div>

      <!-- 範例代碼 (Shiki 高亮) -->
      <div
        v-if="htm || pug || code || pugCode"
        class="pt-3 overflow-hidden position-relative"
      >
        <button
          type="button"
          class="btn btn-sm btn-outline-light code-copy-btn"
          :aria-label="copied ? 'Copied' : 'Copy code'"
          @click="copyCode"
        >
          {{ copied ? 'Copied' : 'Copy' }}
        </button>
        <div
          v-if="highlightedHtml"
          class="shiki-container rounded"
          v-html="highlightedHtml"
        />
        <pre
          v-else
          class="bg-dark text-white p-3 rounded small m-0"
          style="overflow-x: auto"
        ><code>{{ displayCode }}</code></pre>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onErrorCaptured, onBeforeUnmount } from 'vue'
import { useSyntaxMode } from '@/composables/useSyntaxMode.js'
import { highlightCode } from '@/utils/shiki.js'

const props = defineProps({
  missing: {
    type: [Array, String],
    default: () => []
  },
  htm: {
    type: String,
    default: ''
  },
  pug: {
    type: String,
    default: ''
  },
  code: {
    type: String,
    default: ''
  },
  pugCode: {
    type: String,
    default: ''
  }
})

const { syntaxMode } = useSyntaxMode()
const runtimeError = ref(null)
const errorSource = ref('')
const highlightedHtml = ref('')
const copied = ref(false)
let copiedTimer = null

const rawHtm = computed(() => props.htm || props.code || '')
const rawPug = computed(() => props.pug || props.pugCode || '')

// Pug is written statically in each page (`pug`); code without a pug version shows as-is.
const displayCode = computed(() =>
  syntaxMode.value === 'pug' && rawPug.value ? rawPug.value : rawHtm.value
)

watch(
  displayCode,
  async newCode => {
    if (!newCode) {
      highlightedHtml.value = ''
      return
    }
    highlightedHtml.value = await highlightCode(newCode, 'vue')
  },
  { immediate: true }
)

const missingList = computed(() => {
  if (!props.missing) return []
  if (Array.isArray(props.missing)) return props.missing
  return [props.missing]
})

const copyCode = async () => {
  const text = displayCode.value
  if (!text) return
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    // clipboard API unavailable (insecure context / denied): legacy fallback
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    try {
      document.execCommand('copy')
    } finally {
      document.body.removeChild(ta)
    }
  }
  copied.value = true
  clearTimeout(copiedTimer)
  copiedTimer = setTimeout(() => (copied.value = false), 1500)
}

onBeforeUnmount(() => clearTimeout(copiedTimer))

onErrorCaptured((err, instance, info) => {
  const name =
    instance?.$options?.name || instance?.$options?.__name || 'anonymous'
  errorSource.value = `<${name}> · ${info}`
  console.error(`[TestDocCard Error Captured] <${name}> (${info}):`, err)
  runtimeError.value = err
  return false
})
</script>

<style>
.test-doc-card{
  margin-bottom: 1.5rem;
}

.code-copy-btn {
  position: absolute;
  top: 1.25rem;
  right: 0.75rem;
  z-index: 1;
  opacity: 0.6;
  font-size: 0.75rem;
}

.code-copy-btn:hover,
.code-copy-btn:focus-visible {
  opacity: 1;
}

.shiki-container pre {
  margin: 0;
  padding: 1rem;
  font-size: 0.85rem;
  border-radius: 0.375rem;
}

.shiki-container code {
  font-family:
    SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New',
    monospace;
}
.test-preview-area > * {
  margin: 0.25rem;
}
</style>
