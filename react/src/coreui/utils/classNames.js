/**
 * 輕量級 classNames 工具函式
 * 支援字串、陣列、物件型別條件類別組合
 */
export function classNames(...args) {
  const classes = []
  for (const arg of args) {
    if (!arg) continue
    if (typeof arg === 'string' || typeof arg === 'number') {
      classes.push(arg)
    } else if (Array.isArray(arg)) {
      if (arg.length) {
        const inner = classNames(...arg)
        if (inner) classes.push(inner)
      }
    } else if (typeof arg === 'object') {
      for (const key in arg) {
        if (Object.prototype.hasOwnProperty.call(arg, key) && arg[key]) {
          classes.push(key)
        }
      }
    }
  }
  return classes.join(' ')
}

export default classNames
