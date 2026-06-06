import type { NavigationTab } from '../../types/common.type'

type NavigationBarProps<T extends string> = {
  activeTab: T
  isOpen: boolean
  tabs: readonly NavigationTab<T>[]
  onClose: () => void
  onTabChange: (tabId: T) => void
}

export function NavigationBar<T extends string>({
  activeTab,
  isOpen,
  tabs,
  onClose,
  onTabChange,
}: NavigationBarProps<T>) {
  return (
    <>
      <button
        className={isOpen ? 'nav-backdrop is-open' : 'nav-backdrop'}
        aria-label="Đóng menu"
        onClick={onClose}
        type="button"
      />
      <nav
        className={isOpen ? 'side-nav is-open' : 'side-nav'}
        id="main-navigation"
        aria-label="Điều hướng chính"
      >
        <div className="side-nav-header">
          <span>Menu</span>
          <button className="side-nav-close" aria-label="Đóng menu" onClick={onClose} type="button">
            ×
          </button>
        </div>
        <div className="side-nav-list">
          {tabs.map((tab) => (
            <button
              className={activeTab === tab.id ? 'nav-item is-active' : 'nav-item'}
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              type="button"
            >
              <span aria-hidden="true">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </nav>
    </>
  )
}
