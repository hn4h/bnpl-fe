import { useState } from 'react'
import { MainLayout } from '../components/layout/MainLayout'
import { APP_ROUTES, DEFAULT_ROUTE, type AppRouteId } from '../constants/routes'
import { navigationTabs } from '../features/bnpl/data/bnplData'
import { FinancialHomePage } from '../features/bnpl/pages/FinancialHomePage'
import { GoalImpactPage } from '../features/bnpl/pages/GoalImpactPage'
import { ShoppingIntakePage } from '../features/bnpl/pages/ShoppingIntakePage'

function renderRoute(routeId: AppRouteId) {
  switch (routeId) {
    case APP_ROUTES.shop:
      return <ShoppingIntakePage />
    case APP_ROUTES.goals:
      return <GoalImpactPage />
    case APP_ROUTES.home:
    default:
      return <FinancialHomePage />
  }
}

export function AppRouter() {
  const [activeRoute, setActiveRoute] = useState<AppRouteId>(DEFAULT_ROUTE)

  return (
    <MainLayout
      activeRoute={activeRoute}
      navigationTabs={navigationTabs}
      onRouteChange={setActiveRoute}
    >
      {renderRoute(activeRoute)}
    </MainLayout>
  )
}
