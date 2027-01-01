export const isRTL = element => {
  if (typeof document < 'u' && document.documentElement.dir === 'rtl') {
    return true
  }

  return element ? element.closest('[dir="rtl"]') !== null : false
}
