import type { DemoOrder } from '../../demoData'

export type ReturnDraft = {
  orderNumber: string
  itemId: string
  quantity: string
  description: string
}

export function readReturnDraft(storageKey: string, orders: readonly DemoOrder[]): ReturnDraft | null {
  try {
    const draft = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    const order = orders.find((entry) => entry.number === draft?.orderNumber)
    const item = order?.items.find((entry) => entry.id === draft?.itemId)

    if (
      item &&
      typeof draft.quantity === 'string' &&
      /^[1-9]\d*$/.test(draft.quantity) &&
      Number(draft.quantity) <= item.quantity &&
      typeof draft.description === 'string'
    ) {
      return draft
    }
  } catch {
    return null
  }
  return null
}
