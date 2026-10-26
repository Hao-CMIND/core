<script>
import { computed, defineComponent, h, onMounted, onUnmounted, ref } from 'vue'

const MODIFIER_KEYS = new Set(['alt', 'ctrl', 'meta', 'shift'])

const KEY_ALIASES = {
  ' ': 'space',
  cmd: 'meta',
  command: 'meta',
  control: 'ctrl',
  esc: 'escape',
  option: 'alt',
  return: 'enter',
  spacebar: 'space'
}

const KEY_LABELS = { alt: 'Alt', ctrl: 'Ctrl', meta: '⌘', shift: 'Shift', space: 'Space' }

const EDITABLE_SELECTOR = 'input, textarea, select, [contenteditable=""], [contenteditable="true"], [contenteditable="plaintext-only"]'

const normalizeKey = key => KEY_ALIASES[key.toLowerCase()] || key.toLowerCase()

const parseShortcuts = shortcut =>
  shortcut
    .split(',')
    .map(part => part.trim())
    .filter(Boolean)
    .map(part => {
      const keys = part.split('+').map(key => normalizeKey(key.trim()))
      const modifiers = { alt: false, ctrl: false, meta: false, shift: false }
      let mainKey = ''

      for (const key of keys) {
        if (MODIFIER_KEYS.has(key)) {
          modifiers[key] = true
          continue
        }

        mainKey = key
      }

      return { key: mainKey, modifiers, shortcut: part }
    })

const getPlatform = () => {
  if (typeof window === 'undefined') {
    return ''
  }

  const nav = window.navigator

  return nav.userAgentData?.platform || nav.platform || nav.userAgent || ''
}

const isMac = () => /Mac|iPhone|iPad|iPod|macOS|Macintosh/.test(getPlatform())

const getPreferredShortcut = shortcuts => shortcuts.find(item => (isMac() ? item.modifiers.meta : item.modifiers.ctrl)) || shortcuts[0] || null

const formatKeyLabel = key => KEY_LABELS[key] || (key.length === 1 ? key.toUpperCase() : `${key.charAt(0).toUpperCase()}${key.slice(1)}`)

const getDisplayKeys = shortcut =>
  shortcut
    .split('+')
    .map(key => normalizeKey(key.trim()))
    .map(key => formatKeyLabel(key))
    .filter(Boolean)

const getPressedKeys = event => {
  const pressed = new Set()

  event.altKey && pressed.add(KEY_LABELS.alt)
  event.ctrlKey && pressed.add(KEY_LABELS.ctrl)
  event.metaKey && pressed.add(KEY_LABELS.meta)
  event.shiftKey && pressed.add(KEY_LABELS.shift)

  const key = normalizeKey(event.key)

  if (!MODIFIER_KEYS.has(key) && event.type === 'keydown') {
    pressed.add(formatKeyLabel(key))
  }

  return pressed
}

const isEditableTarget = element => (element instanceof Element ? element.matches(EDITABLE_SELECTOR) || !!element.closest(EDITABLE_SELECTOR) : false)

const shouldIgnoreEvent = event => isEditableTarget(event.target) && !event.ctrlKey && !event.metaKey

const matchesShortcut = (parsed, event) => {
  if (!parsed.key || normalizeKey(event.key) !== parsed.key) {
    return false
  }

  return (
    parsed.modifiers.alt === event.altKey &&
    parsed.modifiers.ctrl === event.ctrlKey &&
    parsed.modifiers.meta === event.metaKey &&
    parsed.modifiers.shift === event.shiftKey
  )
}

export default defineComponent({
  name: 'CSearchButton',
  props: {
    disabled: Boolean,
    placeholder: { type: String, default: 'Search' },
    preventDefault: { type: Boolean, default: true },
    shortcut: { type: String, default: 'meta+/,ctrl+/' }
  },
  emits: ['click', 'trigger'],
  setup(props, { emit, slots }) {
    const pressedKeys = ref([])
    const parsedShortcuts = computed(() => parseShortcuts(props.shortcut))
    const preferredShortcut = computed(() => getPreferredShortcut(parsedShortcuts.value))
    const displayKeys = computed(() => getDisplayKeys(preferredShortcut.value?.shortcut || ''))

    const handleTrigger = event => {
      if (props.disabled || event.defaultPrevented || event.repeat || shouldIgnoreEvent(event)) {
        return
      }

      if (parsedShortcuts.value.find(parsed => matchesShortcut(parsed, event))) {
        props.preventDefault && event.preventDefault()
        emit('trigger')
      }
    }

    const handleKeydown = event => {
      pressedKeys.value = Array.from(getPressedKeys(event))
      handleTrigger(event)
    }

    const handleKeyup = event => {
      pressedKeys.value = Array.from(getPressedKeys(event))
    }

    const handleBlur = () => {
      pressedKeys.value = []
    }

    const handleClick = event => {
      emit('click', event)
      emit('trigger')
    }

    onMounted(() => {
      if (typeof document === 'undefined' || typeof window === 'undefined') {
        return
      }

      document.addEventListener('keydown', handleKeydown)
      document.addEventListener('keyup', handleKeyup)
      window.addEventListener('blur', handleBlur)
    })

    onUnmounted(() => {
      if (typeof document === 'undefined' || typeof window === 'undefined') {
        return
      }

      document.removeEventListener('keydown', handleKeydown)
      document.removeEventListener('keyup', handleKeyup)
      window.removeEventListener('blur', handleBlur)
    })

    return () =>
      h(
        'button',
        {
          type: 'button',
          class: 'search-button',
          disabled: props.disabled,
          onClick: handleClick
        },
        [
          slots.default
            ? slots.default()
            : [
                slots.icon
                  ? slots.icon()
                  : h(
                      'svg',
                      {
                        class: 'search-button-icon',
                        xmlns: 'http://www.w3.org/2000/svg',
                        viewBox: '0 0 512 512',
                        'aria-hidden': 'true'
                      },
                      h('path', {
                        fill: 'currentColor',
                        d: 'm479.6 399.716-81.084-81.084-62.368-25.767A175 175 0 0 0 368 192c0-97.047-78.953-176-176-176S16 94.953 16 192s78.953 176 176 176a175.03 175.03 0 0 0 101.619-32.377l25.7 62.2 81.081 81.088a56 56 0 1 0 79.2-79.195M48 192c0-79.4 64.6-144 144-144s144 64.6 144 144-64.6 144-144 144S48 271.4 48 192m408.971 264.284a24.03 24.03 0 0 1-33.942 0l-76.572-76.572-23.894-57.835 57.837 23.894 76.573 76.572a24.03 24.03 0 0 1-.002 33.941'
                      })
                    ),
                h('span', { class: 'search-button-placeholder' }, props.placeholder)
              ],
          h(
            'span',
            { class: 'search-button-keys', 'aria-hidden': 'true' },
            displayKeys.value.map(key =>
              h(
                'span',
                {
                  class: ['search-button-key', { active: pressedKeys.value.includes(key) }],
                  'data-search-button-key': key,
                  key
                },
                key
              )
            )
          )
        ]
      )
  }
})
</script>
