import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { useForkedRef } from '../hooks/useForkedRef.js'

const MODIFIER_KEYS = new Set(['alt', 'ctrl', 'meta', 'shift'])

const KEY_ALIASES = {
  ' ': 'space',
  cmd: 'meta',
  command: 'meta',
  control: 'ctrl',
  esc: 'escape',
  option: 'alt',
  return: 'enter',
  spacebar: 'space',
}

const MODIFIER_DISPLAY_NAMES = {
  alt: 'Alt',
  ctrl: 'Ctrl',
  meta: '⌘',
  shift: 'Shift',
  space: 'Space',
}

const EDITABLE_SELECTOR =
  'input, textarea, select, [contenteditable=""], [contenteditable="true"], [contenteditable="plaintext-only"]'

const normalizeKey = (key) => KEY_ALIASES[key.toLowerCase()] || key.toLowerCase()

const parseShortcuts = (shortcutStr) =>
  shortcutStr
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .map((shortcut) => {
      const parts = shortcut.split('+').map((part) => normalizeKey(part.trim()))
      const modifiers = { alt: false, ctrl: false, meta: false, shift: false }
      let key = ''
      for (const part of parts) {
        if (MODIFIER_KEYS.has(part)) {
          modifiers[part] = true
          continue
        }
        key = part
      }
      return { key, modifiers, shortcut }
    })

const getPlatformString = () => {
  if (typeof window === 'undefined') {
    return ''
  }
  const nav = window.navigator
  return nav.userAgentData?.platform || nav.platform || nav.userAgent || ''
}

const isApplePlatform = () => /Mac|iPhone|iPad|iPod|macOS|Macintosh/.test(getPlatformString())

const getPrimaryShortcut = (shortcuts) =>
  shortcuts.find((item) => (isApplePlatform() ? item.modifiers.meta : item.modifiers.ctrl)) ||
  shortcuts[0] ||
  null

const formatKeyName = (key) =>
  MODIFIER_DISPLAY_NAMES[key] ||
  (key.length === 1 ? key.toUpperCase() : `${key.charAt(0).toUpperCase()}${key.slice(1)}`)

const getShortcutDisplayKeys = (shortcutStr) =>
  shortcutStr
    .split('+')
    .map((part) => normalizeKey(part.trim()))
    .map((part) => formatKeyName(part))
    .filter(Boolean)

const getActiveKeySet = (event) => {
  const activeKeys = new Set()
  if (event.altKey) activeKeys.add(MODIFIER_DISPLAY_NAMES.alt)
  if (event.ctrlKey) activeKeys.add(MODIFIER_DISPLAY_NAMES.ctrl)
  if (event.metaKey) activeKeys.add(MODIFIER_DISPLAY_NAMES.meta)
  if (event.shiftKey) activeKeys.add(MODIFIER_DISPLAY_NAMES.shift)

  const normalizedKey = normalizeKey(event.key)
  if (!MODIFIER_KEYS.has(normalizedKey) && event.type === 'keydown') {
    activeKeys.add(formatKeyName(normalizedKey))
  }
  return activeKeys
}

const isEditableElement = (element) =>
  element instanceof Element ? element.matches(EDITABLE_SELECTOR) || !!element.closest(EDITABLE_SELECTOR) : false

const shouldIgnoreKeyEvent = (event) => isEditableElement(event.target) && !event.ctrlKey && !event.metaKey

const matchShortcut = (shortcut, event) => {
  if (!shortcut.key || normalizeKey(event.key) !== shortcut.key) {
    return false
  }
  return (
    shortcut.modifiers.alt === event.altKey &&
    shortcut.modifiers.ctrl === event.ctrlKey &&
    shortcut.modifiers.meta === event.metaKey &&
    shortcut.modifiers.shift === event.shiftKey
  )
}

/**
 * CSearchButton component.
 * Source: vanilla/react_dist/components/CSearchButton.Id_G70MX.js
 */
export const CSearchButton = ({
  children,
  className,
  disabled,
  icon,
  onClick,
  onTrigger,
  placeholder = 'Search',
  preventDefault = true,
  ref,
  shortcut = 'meta+/,ctrl+/',
  type = 'button',
  ...rest
}) => {
  const buttonRef = useRef(null)
  const forkedRef = useForkedRef(ref, buttonRef)
  const [activeKeys, setActiveKeys] = useState([])

  const parsedShortcuts = useMemo(() => parseShortcuts(shortcut), [shortcut])
  const primaryShortcut = useMemo(() => getPrimaryShortcut(parsedShortcuts), [parsedShortcuts])
  const displayKeys = useMemo(
    () => getShortcutDisplayKeys(primaryShortcut?.shortcut || ''),
    [primaryShortcut],
  )

  const handleShortcutMatch = useCallback(
    (event) => {
      if (disabled || event.defaultPrevented || event.repeat || shouldIgnoreKeyEvent(event)) {
        return
      }
      if (parsedShortcuts.find((item) => matchShortcut(item, event))) {
        if (preventDefault) {
          event.preventDefault()
        }
        onTrigger?.()
      }
    },
    [disabled, onTrigger, preventDefault, parsedShortcuts],
  )

  const handleKeyDown = useCallback(
    (event) => {
      if (event.key) {
        setActiveKeys(Array.from(getActiveKeySet(event)))
        handleShortcutMatch(event)
      }
    },
    [handleShortcutMatch],
  )

  const handleKeyUp = useCallback((event) => {
    if (event.key) {
      setActiveKeys(Array.from(getActiveKeySet(event)))
    }
  }, [])

  const handleBlur = useCallback(() => {
    setActiveKeys([])
  }, [])

  useEffect(() => {
    if (typeof document === 'undefined' || typeof window === 'undefined') {
      return
    }
    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('keyup', handleKeyUp)
    window.addEventListener('blur', handleBlur)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('keyup', handleKeyUp)
      window.removeEventListener('blur', handleBlur)
    }
  }, [handleKeyDown, handleKeyUp, handleBlur])

  const handleClick = (event) => {
    onClick?.(event)
    onTrigger?.()
  }

  return (
    <button
      type={type}
      className={classNames('search-button', className)}
      disabled={disabled}
      onClick={handleClick}
      {...rest}
      ref={forkedRef}
    >
      {children ?? (
        <>
          {icon ?? (
            <svg
              className="search-button-icon"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
              aria-hidden="true"
            >
              <path
                fill="currentColor"
                d="m479.6 399.716-81.084-81.084-62.368-25.767A175 175 0 0 0 368 192c0-97.047-78.953-176-176-176S16 94.953 16 192s78.953 176 176 176a175.03 175.03 0 0 0 101.619-32.377l25.7 62.2 81.081 81.088a56 56 0 1 0 79.2-79.195M48 192c0-79.4 64.6-144 144-144s144 64.6 144 144-64.6 144-144 144S48 271.4 48 192m408.971 264.284a24.03 24.03 0 0 1-33.942 0l-76.572-76.572-23.894-57.835 57.837 23.894 76.573 76.572a24.03 24.03 0 0 1-.002 33.941"
              />
            </svg>
          )}
          <span className="search-button-placeholder">{placeholder}</span>
        </>
      )}
      <span className="search-button-keys" aria-hidden="true">
        {displayKeys.map((key) => (
          <span
            key={key}
            className={classNames('search-button-key', {
              active: activeKeys.includes(key),
            })}
            data-search-button-key={key}
          >
            {key}
          </span>
        ))}
      </span>
    </button>
  )
}

CSearchButton.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  disabled: PropTypes.bool,
  icon: PropTypes.node,
  onTrigger: PropTypes.func,
  placeholder: PropTypes.node,
  preventDefault: PropTypes.bool,
  shortcut: PropTypes.string,
}

CSearchButton.displayName = 'CSearchButton'

export { CSearchButton as SearchButton }
export default CSearchButton
