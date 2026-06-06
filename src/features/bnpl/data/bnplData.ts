import { APP_ROUTES, type AppRouteId } from '../../../constants/routes'
import type { NavigationTab } from '../../../types/common.type'
import type { Obligation, PaymentPlan } from '../types/bnpl.type'

export const recommendedPlan: PaymentPlan = {
  id: 'balanced',
  name: 'Kế hoạch cân bằng',
  score: 82,
  note: 'Không làm vượt ngưỡng chi tiêu tháng này.',
}

export const obligations: Obligation[] = [
  { label: 'Ví trả sau', value: '3.200.000đ', due: '08/06', risk: 'watch' },
  { label: 'Laptop', value: '1.250.000đ', due: '12/06', risk: 'safe' },
  { label: 'Khóa học', value: '980.000đ', due: '18/06', risk: 'safe' },
]

export const navigationTabs: readonly NavigationTab<AppRouteId>[] = [
  { id: APP_ROUTES.shop, label: 'Mua', icon: '◇' },
  { id: APP_ROUTES.home, label: 'Sức khỏe', icon: '◉' },
  { id: APP_ROUTES.goals, label: 'Mục tiêu', icon: '△' },
]
