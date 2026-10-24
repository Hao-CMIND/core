/**
 * 語法模式切換 Context 與 Hook
 * 支援 'html', 'pug', 'jsx' 三種代碼展示語法模式，並將偏好設定同步至 localStorage
 */
import React, { createContext, useContext, useState, useCallback, useMemo } from 'react'

const STORAGE_KEY = 'coreuiTemplate'

// 自 localStorage 讀取初始語法模式，預設為 'html'
const getInitialMode = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'pug' || saved === 'html' || saved === 'jsx') {
      return saved
    }
  } catch (e) {
    console.warn('[useSyntaxMode] Failed to read localStorage:', e)
  }
  return 'html'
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
    const target = ['pug', 'html', 'jsx'].includes(mode) ? mode : 'html'
    setSyntaxModeState(target)
    try {
      localStorage.setItem(STORAGE_KEY, target)
    } catch (e) {
      console.warn('[useSyntaxMode] Failed to save localStorage:', e)
    }
  }, [])

  const value = useMemo(() => ({ syntaxMode, setSyntaxMode }), [syntaxMode, setSyntaxMode])

  return (
    <SyntaxModeContext.Provider value={value}>
      {children}
    </SyntaxModeContext.Provider>
  )
}

/**
 * 取得當前語法模式與設定函式的 Hook
 * @returns {{ syntaxMode: 'html' | 'pug' | 'jsx', setSyntaxMode: (mode: string) => void }}
 */
export function useSyntaxMode() {
  const context = useContext(SyntaxModeContext)
  if (!context) {
    // 若未在 Provider 包覆下使用，提供安全的預設回退值
    return {
      syntaxMode: 'html',
      setSyntaxMode: () => {}
    }
  }
  return context
}
