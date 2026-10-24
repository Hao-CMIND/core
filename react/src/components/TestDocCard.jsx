/**
 * 測試文件範例展示卡片組件 (TestDocCard)
 * 提供組件缺失通知、運行時錯誤邊界防護、範例預覽以及支援語法模式切換的代碼高亮與複製功能
 */
import React, { useState, useEffect, useMemo, useRef } from 'react'
import { useSyntaxMode } from '../context/SyntaxModeContext'
import { highlightCode } from '../utils/shiki'
import { ErrorBoundary } from './ErrorBoundary'
import './TestDocCard.css'

/**
 * @param {object} props
 * @param {string[]|string} [props.missing=[]] 缺漏組件清單或單域名稱
 * @param {string} [props.code=''] 預設/HTML 範例代碼
 * @param {string} [props.pugCode=''] Pug 範例代碼
 * @param {string} [props.jsxCode=''] JSX 範例代碼
 * @param {React.ReactNode} [props.children] 範例預覽渲染節點
 */
export function TestDocCard({
  missing = [],
  code = '',
  pugCode = '',
  jsxCode = '',
  children
}) {
  const { syntaxMode } = useSyntaxMode()
  const [highlightedHtml, setHighlightedHtml] = useState('')
  const [copied, setCopied] = useState(false)
  const copiedTimerRef = useRef(null)

  // 正規化缺漏清單
  const missingList = useMemo(() => {
    if (!missing) return []
    if (Array.isArray(missing)) return missing
    return [missing]
  }, [missing])

  // 依當前 syntaxMode 決定展示代碼與語系
  const { displayCode, displayLang } = useMemo(() => {
    if (syntaxMode === 'jsx') {
      if (jsxCode) return { displayCode: jsxCode, displayLang: 'jsx' }
      if (code) return { displayCode: code, displayLang: 'html' }
      return { displayCode: pugCode || '', displayLang: 'pug' }
    }
    if (syntaxMode === 'pug') {
      if (pugCode) return { displayCode: pugCode, displayLang: 'pug' }
      if (code) return { displayCode: code, displayLang: 'html' }
      return { displayCode: jsxCode || '', displayLang: 'jsx' }
    }
    // 預設 'html'
    if (code) return { displayCode: code, displayLang: 'html' }
    if (jsxCode) return { displayCode: jsxCode, displayLang: 'jsx' }
    return { displayCode: pugCode || '', displayLang: 'pug' }
  }, [syntaxMode, code, pugCode, jsxCode])

  // 代碼高亮非同步處理
  useEffect(() => {
    let active = true

    if (!displayCode) {
      setHighlightedHtml('')
      return
    }

    highlightCode(displayCode, displayLang).then((html) => {
      if (active) {
        setHighlightedHtml(html)
      }
    })

    return () => {
      active = false
    }
  }, [displayCode, displayLang])

  // 清除複製狀態定時器
  useEffect(() => {
    return () => {
      if (copiedTimerRef.current) {
        clearTimeout(copiedTimerRef.current)
      }
    }
  }, [])

  // 複製代碼邏輯
  const copyCode = async () => {
    const text = displayCode
    if (!text) return

    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // 剪貼簿 API 無法使用時的降級處理 (如未加密環境或權限受限)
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

    setCopied(true)
    if (copiedTimerRef.current) {
      clearTimeout(copiedTimerRef.current)
    }
    copiedTimerRef.current = setTimeout(() => {
      setCopied(false)
    }, 1500)
  }

  const hasCodeBlock = Boolean(code || pugCode || jsxCode)

  return (
    <div className="card test-doc-card">
      <div className="card-body">
        {/* 缺漏組件警示 */}
        {missingList.length > 0 && (
          <div className="alert alert-warning mb-3" role="alert">
            <h6 className="alert-heading fw-bold mb-1">⚠️ CoreUI 組件缺漏通知</h6>
            <p className="mb-1">
              下列組件未在 <code>react/src/coreui/components</code> 實作：
            </p>
            <ul className="mb-0">
              {missingList.map((item) => (
                <li key={item} className="fw-semibold text-danger">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* 範例渲染區塊（具備運行時錯誤捕獲邊界） */}
        <ErrorBoundary
          fallback={({ error }) => (
            <div className="alert alert-danger mb-3" role="alert">
              <h6 className="alert-heading fw-bold mb-1">
                ❌ 捕捉到組件運行時錯誤 (Runtime Error)
              </h6>
              <p className="mb-1 fw-bold">{error?.message || String(error)}</p>
              {error?.stack && (
                <pre
                  className="bg-dark text-white p-2 rounded small mt-2 mb-0"
                  style={{ maxHeight: '200px', overflow: 'auto' }}
                >
                  {error.stack}
                </pre>
              )}
            </div>
          )}
        >
          <div className="test-preview-area">
            {children || (missingList.length > 0 ? (
              <div className="text-muted fst-italic">
                (因組件缺失，無法渲染動態範例，請參考下方代碼)
              </div>
            ) : null)}
          </div>
        </ErrorBoundary>

        {/* 範例代碼 (Shiki 高亮) */}
        {hasCodeBlock && (
          <div className="pt-3 overflow-hidden position-relative">
            <button
              type="button"
              className="btn btn-sm btn-outline-light code-copy-btn"
              aria-label={copied ? 'Copied' : 'Copy code'}
              onClick={copyCode}
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
            {highlightedHtml ? (
              <div
                className="shiki-container rounded"
                dangerouslySetInnerHTML={{ __html: highlightedHtml }}
              />
            ) : (
              <pre
                className="bg-dark text-white p-3 rounded small m-0"
                style={{ overflowX: 'auto' }}
              >
                <code>{displayCode}</code>
              </pre>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default TestDocCard
