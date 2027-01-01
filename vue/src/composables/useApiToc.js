import { ref } from 'vue'

// The API section is rendered by <ApiTable>; it registers its own entry here so the right-hand
// "On this page" TOC can show it without touching the generated data/tocData.js.
export const apiTocItem = ref(null)

export const setApiToc = item => {
  apiTocItem.value = item
}

// Only clears the entry if it is still the caller's: during a page switch the next page may already have registered.
export const clearApiToc = item => {
  if (!item || apiTocItem.value === item) apiTocItem.value = null
}
