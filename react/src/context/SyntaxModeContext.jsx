/**
 * 語法模式切換 Context 與 Hook
 * 僅支援 'jsx' 與 'pug' 兩種模式，預設為 'jsx'，並將偏好設定同步至 localStorage
 */
import React, { createContext, useContext, useState, useCallback, useMemo } from 'react'

const STORAGE_KEY = 'coreuiTemplate'

// 自 localStorage 讀取初始語法模式，僅支援 'jsx' 與 'pug'，預設為 'jsx'
const getInitialMode = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'pug' || saved === 'jsx') {
      return saved
    }
  } catch (e) {
    console.warn('[useSyntaxMode] Failed to read localStorage:', e)
  }
  return 'jsx'
}

const SyntaxModeContext = createContext(null)

/**
 * 語法模式提供者組件
 * @param {object} props
 * @param {React.ReactNode} props.children
 */
export function SyntaxModeProvider({ children }) {
  const [syntaxMode, setSyntaxModeState] = useState(getInitialMode)

  const setSyntaxMode = useCallback((mode) => {
    const target = mode === 'pug' ? 'pug' : 'jsx'
    setSyntaxModeState(target)
    try {
      localStorage.setItem(STORAGE_KEY, target)
    } catch (e) {
      console.warn('[useSyntaxMode] Failed to save localStorage:', e)
    }
  }, [])

  const toggleMode = useCallback(() => {
    setSyntaxModeState((prev) => {
      const next = prev === 'pug' ? 'jsx' : 'pug'
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch (e) {
        console.warn('[useSyntaxMode] Failed to save localStorage:', e)
      }
      return next
    })
  }, [])

  const value = useMemo(
    () => ({ syntaxMode, setSyntaxMode, toggleMode }),
    [syntaxMode, setSyntaxMode, toggleMode]
  )

  return (
    <SyntaxModeContext.Provider value={value}>
      {children}
    </SyntaxModeContext.Provider>
  )
}

/**
 * 取得當前語法模式與設定函式的 Hook
 * @returns {{ syntaxMode: 'jsx' | 'pug', setSyntaxMode: (mode: 'jsx' | 'pug') => void, toggleMode: () => void }}
 */
export function useSyntaxMode() {
  const context = useContext(SyntaxModeContext)
  if (!context) {
    return {
      syntaxMode: 'jsx',
      setSyntaxMode: () => {},
      toggleMode: () => {}
    }
  }
  return context
}
