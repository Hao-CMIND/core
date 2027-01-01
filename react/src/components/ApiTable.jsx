/**
 * 組件 API 屬性表格 (ApiTable)
 * 渲染組件的 Props、Events、Slots、Exposed 等 API 定義，並與側邊目錄 (TOC) 自動註冊
 */
import React, { useMemo, useEffect } from 'react'
import { setApiToc, clearApiToc } from '../hooks/useApiToc'
import './ApiTable.css'

const toKebab = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

const booleanHint = (prop) => {
  if (prop.type !== 'boolean') return ''
  return prop.default === 'true'
    ? `預設啟用，關閉：${prop.name}={false}`
    : '不需帶值 (布林旗標)'
}

const isDirective = (name) => name.startsWith('v-')

/**
 * @param {object} props
 * @param {Array<object>} [props.items=[]] API 定義項目清單
 */
export function ApiTable({ items = [] }) {
  const visibleItems = useMemo(() => {
    if (!Array.isArray(items)) return []
    return items
      .filter((item) =>
        ['props', 'models', 'events', 'slots', 'exposed'].some(
          (key) => item[key]?.length
        )
      )
      .map((item) => ({
        ...item,
        id: `api-${item.name.toLowerCase()}`,
        title: isDirective(item.name) ? item.name : `<${item.name} />`
      }))
  }, [items])

  useEffect(() => {
    if (!visibleItems.length) {
      clearApiToc()
      return
    }

    const registered = {
      id: 'api',
      title: 'API',
      level: 2,
      children: visibleItems.map((item) => ({
        id: item.id,
        title: item.title,
        level: 3
      }))
    }

    setApiToc(registered)

    return () => {
      clearApiToc(registered)
    }
  }, [visibleItems])

  if (!visibleItems.length) return null

  return (
    <section className="api-table">
      <h2 id="api">API</h2>
      {visibleItems.map((item) => (
        <React.Fragment key={item.name}>
          <h3 id={item.id}>{item.title}</h3>
          {item.note && <p className="text-body-secondary">{item.note}</p>}

          {/* Props 表格 */}
          {item.props?.length > 0 && (
            <>
              <h4 className="h6">Props</h4>
              <table className="table table-bordered align-middle api-props">
                <thead>
                  <tr>
                    <th>屬性</th>
                    <th>型別</th>
                    <th>預設值</th>
                  </tr>
                </thead>
                {item.props.map((prop) => (
                  <tbody key={prop.name} className="api-prop">
                    <tr>
                      <td>
                        <code>{prop.name}</code>
                        {toKebab(prop.name) !== prop.name && (
                          <div className="small text-body-secondary">
                            {toKebab(prop.name)}
                          </div>
                        )}
                        {booleanHint(prop) && (
                          <div className="small text-body-secondary">
                            {booleanHint(prop)}
                          </div>
                        )}
                      </td>
                      <td>
                        <code>{prop.type}</code>
                        {prop.values && (
                          <div className="small text-body-secondary mt-1">
                            可選值:{' '}
                            <code>
                              {Array.isArray(prop.values)
                                ? prop.values.join(' | ')
                                : prop.values}
                            </code>
                          </div>
                        )}
                      </td>
                      <td>
                        {prop.required ? (
                          <span className="badge text-bg-danger">必填</span>
                        ) : prop.default !== undefined ? (
                          <code>{String(prop.default)}</code>
                        ) : (
                          <span className="text-body-secondary">—</span>
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td colSpan={3} className="text-body-secondary">
                        {prop.desc || prop.description}
                      </td>
                    </tr>
                  </tbody>
                ))}
              </table>
            </>
          )}

          {/* Events 表格 */}
          {item.events?.length > 0 && (
            <>
              <h4 className="h6">Events</h4>
              <table className="table table-bordered align-middle">
                <thead>
                  <tr>
                    <th>事件</th>
                    <th>參數</th>
                    <th>說明</th>
                  </tr>
                </thead>
                <tbody>
                  {item.events.map((event) => (
                    <tr key={event.name}>
                      <td>
                        <code>{event.name}</code>
                      </td>
                      <td>
                        {event.args ? (
                          <code>{event.args}</code>
                        ) : (
                          <span className="text-body-secondary">—</span>
                        )}
                      </td>
                      <td>{event.desc || event.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {/* Slots / 插槽表格 */}
          {item.slots?.length > 0 && (
            <>
              <h4 className="h6">Slots</h4>
              <table className="table table-bordered align-middle">
                <thead>
                  <tr>
                    <th>插槽</th>
                    <th>說明</th>
                  </tr>
                </thead>
                <tbody>
                  {item.slots.map((slot) => (
                    <tr key={slot.name}>
                      <td>
                        <code>{slot.name}</code>
                      </td>
                      <td>{slot.desc || slot.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {/* Exposed / 導出成員表格 */}
          {item.exposed?.length > 0 && (
            <>
              <h4 className="h6">Exposed</h4>
              <table className="table table-bordered align-middle">
                <thead>
                  <tr>
                    <th>名稱</th>
                    <th>型別</th>
                    <th>說明</th>
                  </tr>
                </thead>
                <tbody>
                  {item.exposed.map((member) => (
                    <tr key={member.name}>
                      <td>
                        <code>{member.name}</code>
                      </td>
                      <td>
                        <code>{member.type}</code>
                      </td>
                      <td>{member.desc || member.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </React.Fragment>
      ))}
    </section>
  )
}

export default ApiTable
