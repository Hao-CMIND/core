import { useContext } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CTabsContext } from './Tabs.jsx'

/**
 * CTab component.
 * Source: vanilla/react_dist/components/CTabs.Bo_m8KSL.js
 */
export const CTab = ({ ref, children, className, itemKey, ...rest }) => {
  const { _activeItemKey, setActiveItemKey, id } = useContext(CTabsContext)

  const isActive = () => itemKey === _activeItemKey

  return (
    <button
      className={classNames('nav-link', { active: isActive() }, className)}
      id={`${id}${itemKey}-tab`}
      onClick={() => setActiveItemKey(itemKey)}
      onFocus={() => setActiveItemKey(itemKey)}
      role="tab"
      tabIndex={isActive() ? 0 : -1}
      type="button"
      aria-controls={`${id}${itemKey}-tab-pane`}
      aria-selected={isActive()}
      ref={ref}
      {...rest}
    >
      {children}
    </button>
  )
}

CTab.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  disabled: PropTypes.bool,
  itemKey: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
}

CTab.displayName = 'CTab'

export { CTab as Tab }
export default CTab
