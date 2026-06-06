export const APP_ROUTES = {
  shop: 'shop',
  home: 'home',
  goals: 'goals',
} as const

export type AppRouteId = (typeof APP_ROUTES)[keyof typeof APP_ROUTES]

export const DEFAULT_ROUTE: AppRouteId = APP_ROUTES.home

export const ROUTE_TITLES: Record<AppRouteId, string> = {
  [APP_ROUTES.shop]: 'Nhập thông tin mua sắm',
  [APP_ROUTES.home]: 'Sức khỏe tài chính',
  [APP_ROUTES.goals]: 'Tác động mục tiêu',
}
