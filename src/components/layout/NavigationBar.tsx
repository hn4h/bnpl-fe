import type { NavigationTab } from '../../types/common.type'

type NavigationBarProps<T extends string> = {
  activeTab: T
  tabs: readonly NavigationTab<T>[]
  onTabChange: (tabId: T) => void
}

export function NavigationBar<T extends string>({
  activeTab,
  tabs,
  onTabChange,
}: NavigationBarProps<T>) {
  return (
    <nav className="tabbar" aria-label="Điều hướng chính">
      {tabs.map((tab) => (
        <button
          className={activeTab === tab.id ? 'tab is-active' : 'tab'}
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          type="button"
        >
          <span aria-hidden="true">{tab.icon}</span>
          {tab.label}
        </button>
      ))}
    </nav>
  )
}
