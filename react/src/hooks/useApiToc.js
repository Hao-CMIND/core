/**
 * API 目錄 (TOC) 註冊與狀態同步 Hook
 * 提供給 ApiTable 元件註冊當前頁面之 API 錨點，並讓側邊目錄 (TOC) 即時獲取
 */
import { useState, useEffect } from 'react'

let currentApiToc = null
const listeners = new Set()

/**
 * 取得當前註冊的 API TOC 項目
 */
export function getApiToc() {
  return currentApiToc
}

/**
 * 設定當前頁面的 API TOC 項目
 * @param {object} item
 */
export function setApiToc(item) {
  currentApiToc = item
  listeners.forEach((listener) => listener(currentApiToc))
}

/**
 * 清除當前頁面的 API TOC 項目
 * @param {object} [item] 若指定，則僅在相符時清除
 */
export function clearApiToc(item) {
  if (!item || currentApiToc === item) {
    currentApiToc = null
    listeners.forEach((listener) => listener(currentApiToc))
  }
}

/**
 * 訂閱 API TOC 變更的 Hook
 * @returns {object|null}
 */
export function useApiToc() {
  const [toc, setToc] = useState(currentApiToc)

  useEffect(() => {
    listeners.add(setToc)
    return () => {
      listeners.delete(setToc)
    }
  }, [])

  return toc
}
