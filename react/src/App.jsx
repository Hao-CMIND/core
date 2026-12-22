/**
 * CoreUI React 應用程式外殼佈局 (App Shell Layout)
 * 包含側邊欄導航 (Sidebar)、語法切換 (Syntax Mode Switcher)、
 * 即時過濾搜尋 (Search)、動態目錄與滾動監聽 (TOC & ScrollSpy)、
 * 以及頂部功能列與主內容區 (Main Content with Outlet)
 */
import React, { useState, useMemo, useRef } from 'react'
import { useLocation, Link, Outlet } from 'react-router'
import { docRoutes } from './router/index.jsx'
import { tocData } from './data/tocData.js'
import { useSyntaxMode } from './context/SyntaxModeContext.jsx'
import { useScrollSpy } from './hooks/useScrollSpy.js'
import { useApiToc } from './hooks/useApiToc.js'
import { ErrorBoundary } from './components/ErrorBoundary.jsx'
import { CCollapse } from './coreui/components/Collapse.jsx'
import { CButtonGroup } from './coreui/components/ButtonGroup.jsx'
import { CNav } from './coreui/components/Nav.jsx'
import { CNavItem } from './coreui/components/NavItem.jsx'
import { CNavLink } from './coreui/components/NavLink.jsx'

export function App() {
  const location = useLocation()
  const { syntaxMode, setSyntaxMode } = useSyntaxMode()
  const allRoutes = docRoutes

  const [searchQuery, setSearchQuery] = useState('')
  const [tocOpen, setTocOpen] = useState(true)
  const scrollContainerRef = useRef(null)

  const currentPath = location.pathname

  // 根據搜尋文字即時過濾路由清單 (支援 title 與 kw 關鍵字)
  const filteredRoutes = useMemo(() => {
    if (!searchQuery.trim()) return allRoutes
    const q = searchQuery.trim().toLowerCase()
    return allRoutes.filter((r) => {
      const info = tocData[r.path]
      return (
        (info?.title || '').toLowerCase().includes(q) ||
        (info?.kw || '').toLowerCase().includes(q)
      )
    })
  }, [searchQuery])

  // 取得動態註冊的 API TOC 與當前頁面靜態目錄
  const apiToc = useApiToc()
  const currentToc = useMemo(() => {
    return (
      tocData[currentPath] ||
      tocData[`/react${currentPath}`] ||
      tocData[currentPath.replace(/^\/react/, '')] ||
      null
    )
  }, [currentPath])

  const currentTocItems = useMemo(() => {
    const items = currentToc ? currentToc.items : []
    return apiToc ? [...items, apiToc] : items
  }, [currentToc, apiToc])

  // 側邊欄目錄滾動監聽
  const { activeId, isParentOf, scrollToItem } = useScrollSpy(
    scrollContainerRef,
    currentTocItems,
    currentPath
  )

  // 當前頁面索引與標題
  const currentIndex = useMemo(() => {
    return allRoutes.findIndex(
      (r) =>
        r.path === currentPath ||
        r.path === `/react${currentPath}` ||
        r.path === currentPath.replace(/^\/react/, '')
    )
  }, [allRoutes, currentPath])

  const currentTitle = useMemo(() => {
    const heading = currentToc?.heading || tocData[currentPath]?.heading
    if (heading) return heading

    // 參考 Vue：若無直接命中 heading 則從 tocData.title 組成 "React component - {Title}"
    return 'CoreUI React components'
  }, [currentPath, currentToc])
    // 參考 Vue：若無直接命中 heading 則從 tocData.title 組成 "React component - {Title}"

  // 檢查當前路由項目是否應展示目錄展開按鈕
  const showToc = (item) => {
    const isMatch =
      currentPath === item.path ||
      currentPath === `/react${item.path}` ||
      item.path === `/react${currentPath}`
    return isMatch && currentTocItems.length > 0
  }

  // 上一個 / 下一個 頁面路徑與元件下載 slug
  const prevPath =
    currentIndex > 0 ? allRoutes[currentIndex - 1].path : null
  const nextPath =
    currentIndex >= 0 && currentIndex < allRoutes.length - 1
      ? allRoutes[currentIndex + 1].path
      : null
  const currentSlug =
    allRoutes[currentIndex]?.path
      .replace(/^\/+/, '')
      .replace(/^react\/?/, '') || ''

  return (
    <>
      {/* 左側 Sidebar */}
      <aside className="sidebar-container">
        {/* 標題 */}
        <div className="sidebar-header">
          <h5 className="m-0 text-white">CoreUI React</h5>
        </div>

        {/* 語法切換按鈕組 (JSX / PUG) */}
        <div className="syntax-switch">
          <CNav variant="enclosed-pills">
            <CNavItem>
              <CNavLink
                href="#"
                active={syntaxMode === 'jsx'}
                onClick={(e) => {
                  e.preventDefault()
                  setSyntaxMode('jsx')
                }}
              >
                JSX
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink
                href="#"
                active={syntaxMode === 'pug'}
                onClick={(e) => {
                  e.preventDefault()
                  setSyntaxMode('pug')
                }}
              >
                PUG
              </CNavLink>
            </CNavItem>
          </CNav>
        </div>

        {/* 搜尋框 */}
        <div className="sidebar-search">
          <div className="input-group input-group-sm">
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              type="text"
              name="search"
              className="form-control form-control-sm sidebar-search-input"
              placeholder="搜尋組件"
            />
            {searchQuery && (
              <button
                className="btn btn-outline-light btn-sm"
                type="button"
                onClick={() => setSearchQuery('')}
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* 導航清單 */}
        <nav className="sidebar-nav">
          <ul className="nav flex-column">
            {filteredRoutes.map((item) => {
              const isItemActive =
                currentPath === item.path ||
                currentPath === `/react${item.path}` ||
                item.path === `/react${currentPath}`
              const hasToc = showToc(item)

              return (
                <li
                  key={item.path}
                  className="nav-item"
                  data-kw={tocData[item.path]?.kw}
                >
                  <CButtonGroup className="w-100">
                    <Link
                      to={item.path}
                      className={`nav-link sidebar-link ${
                        isItemActive ? 'active' : ''
                      }`}
                    >
                      {tocData[item.path]?.title || item.name.replace(/Page$/, '')}
                    </Link>
                    {hasToc && (
                      <button
                        className="btn btn-primary toc-toggle"
                        type="button"
                        aria-expanded={tocOpen}
                        aria-label="切換頁面目錄"
                        onClick={() => setTocOpen((prev) => !prev)}
                      >
                        {tocOpen ? '▾' : '▸'}
                      </button>
                    )}
                  </CButtonGroup>

                  {/* 目錄摺疊清單 (TOC) */}
                  {hasToc && (
                    <CCollapse visible={tocOpen}>
                      <nav className="toc-nav">
                        <ul className="list-unstyled m-0">
                          {currentTocItems.map((h2) => (
                            <li key={h2.id}>
                              <a
                                href={`#${h2.id}`}
                                className={`toc-link ${
                                  activeId === h2.id ? 'active' : ''
                                } ${isParentOf(h2.id) ? 'is-parent' : ''}`}
                                onClick={(e) => {
                                  e.preventDefault()
                                  scrollToItem(h2)
                                }}
                              >
                                {h2.title}
                              </a>
                              {h2.children && h2.children.length > 0 && (
                                <ul className="toc-sub">
                                  {h2.children.map((h3) => (
                                    <li key={h3.id}>
                                      <a
                                        href={`#${h3.id}`}
                                        className={`toc-link toc-link-sub ${
                                          activeId === h3.id ? 'active' : ''
                                        }`}
                                        onClick={(e) => {
                                          e.preventDefault()
                                          scrollToItem(h3)
                                        }}
                                      >
                                        {h3.title}
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </li>
                          ))}
                        </ul>
                      </nav>
                    </CCollapse>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>
      </aside>

      {/* 右側 Main Content */}
      <main ref={scrollContainerRef} className="main-content">
        {/* 頂部 Navbar */}
        <header className="navbar main-header">
          <h1 className="main-title fs-4">{currentTitle}</h1>
          <div className="d-flex gap-2">
            <Link
              to={prevPath || currentPath}
              className={`btn btn-sm btn-outline-secondary${!prevPath ? ' disabled' : ''}`}
              aria-disabled={!prevPath ? 'true' : undefined}
              tabIndex={!prevPath ? -1 : undefined}
              onClick={(e) => {
                if (!prevPath) e.preventDefault()
              }}
            >
              ← 上一個
            </Link>
            <Link
              to={nextPath || currentPath}
              className={`btn btn-sm btn-outline-secondary${!nextPath ? ' disabled' : ''}`}
              aria-disabled={!nextPath ? 'true' : undefined}
              tabIndex={!nextPath ? -1 : undefined}
              onClick={(e) => {
                if (!nextPath) e.preventDefault()
              }}
            >
              下一個 →
            </Link>
            <a
              href={
                currentSlug
                  ? `${import.meta.env.BASE_URL}download/${currentSlug}.zip`
                  : undefined
              }
              download={currentSlug ? `${currentSlug}.zip` : undefined}
              className={`btn btn-sm btn-outline-secondary${!currentSlug ? ' disabled' : ''}`}
              aria-disabled={!currentSlug ? 'true' : undefined}
              tabIndex={!currentSlug ? -1 : undefined}
              onClick={(e) => {
                if (!currentSlug) e.preventDefault()
              }}
            >
              下載元件
            </a>
          </div>
        </header>

        {/* 內容滾動區 */}
        <div className="content-body doc-page">
          <ErrorBoundary
            key={currentPath}
            fallback={({ error }) => (
              <div className="alert alert-danger" role="alert">
                <h6 className="alert-heading fw-bold mb-1">❌ Page error</h6>
                <p className="mb-1 fw-bold">
                  {error?.message || String(error)}
                </p>
                {error?.stack && (
                  <pre className="page-error-source">{error.stack}</pre>
                )}
              </div>
            )}
          >
            <Outlet />
          </ErrorBoundary>
        </div>
      </main>
    </>
  )
}

export default App
