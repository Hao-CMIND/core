/**
 * 標準 React 錯誤邊界組件 (Error Boundary)
 * 捕捉子組件樹在渲染過程中所發生的 JavaScript 運行時錯誤，並呈現降級 UI
 */
import React, { Component } from 'react'

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo })
    if (typeof this.props.onError === 'function') {
      this.props.onError(error, errorInfo)
    }
    console.error('[ErrorBoundary Captured]:', error, errorInfo)
  }

  resetError = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null
    })
  }

  render() {
    const { hasError, error, errorInfo } = this.state
    const { children, fallback } = this.props

    if (hasError) {
      if (typeof fallback === 'function') {
        return fallback({ error, errorInfo, resetError: this.resetError })
      }
      if (fallback) {
        return fallback
      }

      // 預設錯誤警示 UI
      return (
        <div className="alert alert-danger mb-3" role="alert">
          <h6 className="alert-heading fw-bold mb-1">
            ❌ 捕捉到組件運行時錯誤 (Runtime Error)
          </h6>
          <p className="mb-1 fw-bold">{error?.message || String(error)}</p>
          {error?.stack && (
            <pre
              className="bg-dark text-white p-2 rounded small mt-2 mb-0"
              style={{ maxHeight: 200, overflow: 'auto' }}
            >
              {error.stack}
            </pre>
          )}
        </div>
      )
    }

    return children
  }
}

export default ErrorBoundary
