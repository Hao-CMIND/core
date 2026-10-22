import { ref } from 'vue'

const STORAGE_KEY = 'coreuiTemplate'

// Initialize from localStorage or default to 'html'
const getInitialMode = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'pug' || saved === 'html') {
      return saved
    }
  } catch (e) {
    console.warn('[useSyntaxMode] Failed to read localStorage:', e)
  }
  return 'html'
}

const syntaxMode = ref(getInitialMode())

export function useSyntaxMode() {
  const setSyntaxMode = (mode) => {
    const target = mode === 'pug' ? 'pug' : 'html'
    syntaxMode.value = target
    try {
      localStorage.setItem(STORAGE_KEY, target)
    } catch (e) {
      console.warn('[useSyntaxMode] Failed to save localStorage:', e)
    }
  }

  const toggleSyntaxMode = () => {
    setSyntaxMode(syntaxMode.value === 'html' ? 'pug' : 'html')
  }

  return {
    syntaxMode,
    setSyntaxMode,
    toggleSyntaxMode,
    setMode: setSyntaxMode,
    toggleMode: toggleSyntaxMode
  }
}
