import type { ReactNode } from 'react'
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
  return (
    <main className="shell">
      <div className="phone-frame">
        <Header activeRoute={activeRoute} />
        <section className="screen">{children}</section>
        <NavigationBar activeTab={activeRoute} tabs={navigationTabs} onTabChange={onRouteChange} />
      </div>
    </main>
  )
}
