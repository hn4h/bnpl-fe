export type PaymentPlan = {
  id: string
  name: string
  score: number
  note: string
}

export type ObligationRisk = 'safe' | 'watch'

export type Obligation = {
  label: string
  value: string
  due: string
  risk: ObligationRisk
}
