export type DemoAccount = {
  id: string
  name: string
  role: 'Klient' | 'Pracownik'
  initials: string
  color: 'blue' | 'teal'
}

export type OrderItem = {
  id: string
  name: string
  keywords: readonly (readonly string[])[]
  quantity: number
}

export type DemoOrder = {
  accountId: string
  number: string
  status: 'paid' | 'returned' | 'awaitingDecision'
  items: readonly OrderItem[]
}

export type DemoCase = {
  id: string
  accountId: string
  orderNumber: string
  additionalOrderNumbers?: readonly string[]
  amountGrosz?: number | null
  history?: readonly { date: string; description: string }[]
  type: 'Zwrot' | 'Reklamacja'
  status: 'completed' | 'awaitingDecision' | 'awaitingShipment'
  payout: 'paid' | 'awaitingDecision' | 'awaitingPackage'
  shipment: {
    number: string
    address: readonly string[]
  } | null
}

export type DemoData = {
  accounts: readonly DemoAccount[]
  orders: readonly DemoOrder[]
  cases: readonly DemoCase[]
}

export const caseStatuses = {
  completed: { label: 'Zwrot zakończony', color: 'green' },
  awaitingDecision: { label: 'Oczekuje na decyzję', color: 'amber' },
  awaitingShipment: { label: 'Oczekuje na odesłanie', color: 'blue' },
} as const

export const payoutLabels = {
  paid: 'Wypłacono',
  awaitingDecision: 'Oczekuje na decyzję',
  awaitingPackage: 'Oczekuje na przyjęcie paczki',
}
