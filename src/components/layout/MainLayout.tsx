import { useState, type ReactNode } from 'react'
import type { AppRouteId } from '../../constants/routes'
import type { NavigationTab } from '../../types/common.type'
import { Header } from './Header'
import { NavigationBar } from './NavigationBar'

type MainLayoutProps = {
  activeRoute: AppRouteId
  children: ReactNode
  navigationTabs: readonly NavigationTab<AppRouteId>[]
  onRouteChange: (routeId: AppRouteId) => void
}

export function MainLayout({
  activeRoute,
  children,
  navigationTabs,
  onRouteChange,
}: MainLayoutProps) {
  const [isNavigationOpen, setIsNavigationOpen] = useState(false)

  const handleRouteChange = (routeId: AppRouteId) => {
    onRouteChange(routeId)
    setIsNavigationOpen(false)
  }

  return (
    <main className="shell">
      <div className="phone-frame">
        <Header
          activeRoute={activeRoute}
          isNavigationOpen={isNavigationOpen}
          onMenuClick={() => setIsNavigationOpen((isOpen) => !isOpen)}
        />
        <section className="screen">{children}</section>
        <NavigationBar
          activeTab={activeRoute}
          isOpen={isNavigationOpen}
          tabs={navigationTabs}
          onClose={() => setIsNavigationOpen(false)}
          onTabChange={handleRouteChange}
        />
      </div>
    </main>
  )
}
