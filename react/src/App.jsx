/**
 * CoreUI React 應用程式外殼佈局 (App Shell Layout)
 * 包含側邊欄導航 (Sidebar)、語法切換 (Syntax Mode Switcher)、
 * 即時過濾搜尋 (Search)、動態目錄與滾動監聽 (TOC & ScrollSpy)、
 * 以及頂部功能列與主內容區 (Main Content with Outlet)
 */
import React, { useState, useMemo, useRef, useEffect } from 'react'
import { useLocation, useNavigate, Link, Outlet } from 'react-router'
import { docRoutes } from './router/index.jsx'
import { tocData } from './data/tocData.js'
import { useSyntaxMode } from './context/SyntaxModeContext.jsx'
import { useScrollSpy } from './hooks/useScrollSpy.js'
import { useApiToc } from './hooks/useApiToc.js'
import { ErrorBoundary } from './components/ErrorBoundary.jsx'
import { CCollapse } from './coreui/components/CCollapse.jsx'
import { CButtonGroup } from './coreui/components/CButtonGroup.jsx'
import { CNav } from './coreui/components/CNav.jsx'
import { CNavItem } from './coreui/components/CNavItem.jsx'
import { CNavLink } from './coreui/components/CNavLink.jsx'

export function App() {
  const location = useLocation()
  const navigate = useNavigate()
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
    return allRoutes.filter(
      (r) =>
        r.meta?.title?.toLowerCase().includes(q) ||
        (r.meta?.kw || '').toLowerCase().includes(q)
    )
  }, [searchQuery, allRoutes])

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

    // 參考 Vue：若無直接命中 heading 則從 route meta.title 組成 "React component - {Title}"
    const matchedRoute = allRoutes.find(
      (r) =>
        r.path === currentPath ||
        r.path === `/react${currentPath}` ||
        r.path === currentPath.replace(/^\/react/, '')
    )
    if (matchedRoute?.meta?.title) {
      return `React component - ${matchedRoute.meta.title}`
    }
    return 'CoreUI React components'
  }, [currentPath, currentToc, allRoutes])

  // 路由切換時重設內容滾動區域至頂部
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0
    }
  }, [currentPath])

  // 檢查當前路由項目是否應展示目錄展開按鈕
  const showToc = (item) => {
    const isMatch =
      currentPath === item.path ||
      currentPath === `/react${item.path}` ||
      item.path === `/react${currentPath}`
    return isMatch && currentTocItems.length > 0
  }

  // 上一個 / 下一個 頁面導航
  const navigateOffset = (offset) => {
    const nextIdx = currentIndex + offset
    if (nextIdx >= 0 && nextIdx < allRoutes.length) {
      navigate(allRoutes[nextIdx].path)
    }
  }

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
                  data-kw={item.meta?.kw}
                >
                  <CButtonGroup className="w-100">
                    <Link
                      to={item.path}
                      className={`nav-link sidebar-link ${
                        isItemActive ? 'active' : ''
                      }`}
                    >
                      {item.meta?.title}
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
            <button
              className="btn btn-sm btn-outline-secondary"
              disabled={currentIndex <= 0}
              onClick={() => navigateOffset(-1)}
            >
              ← 上一個
            </button>
            <button
              className="btn btn-sm btn-outline-secondary"
              disabled={
                currentIndex === -1 || currentIndex >= allRoutes.length - 1
              }
              onClick={() => navigateOffset(1)}
            >
              下一個 →
            </button>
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
