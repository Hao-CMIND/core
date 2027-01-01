/**
 * PagePlaceholder 元件
 *
 * 當對應的頁面組件尚未建立時作為安全的動態加載回退佔位
 * 符合 React 19 規範之現代函式元件
 */
export default function PagePlaceholder({ name, title }) {
  const pageDisplayName = name || '頁面'

  return (
    <div className="container-fluid p-4">
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body text-center py-5">
          <div className="fs-1 mb-3" role="img" aria-label="建置中">
            🚧
          </div>
          <h2 className="card-title h4 mb-2">{pageDisplayName} 建置中</h2>
          {title && (
            <p className="text-secondary mb-3">
              {title} 元件文檔與測試頁面正在規劃與建置中。
            </p>
          )}
          <p className="text-muted small mb-0">
            待實作完成並建立對應檔案後，此頁面將自動熱重載為真機動態範例。
          </p>
        </div>
      </div>
    </div>
  )
}
