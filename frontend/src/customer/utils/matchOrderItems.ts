import type { OrderItem } from '../../demoData'

export type OrderItemMatch = {
  orderNumber: string
  item: OrderItem
}

function normalize(text: string) {
  return text.toLocaleLowerCase('pl').normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ł', 'l')
}

export function matchOrderItems(description: string, candidates: readonly OrderItemMatch[]) {
  const text = normalize(description)
  const mentionedOrders = text.match(/\b(?:zam[- ]?)?\d{4}\b/g) ?? []
  const words = new Set(text.match(/[a-z]+/g) ?? [])
  const scored = candidates.flatMap((candidate) => {
    const orderNumber = normalize(candidate.orderNumber).slice(4)
    if (mentionedOrders.length && !mentionedOrders.some((number) => number.endsWith(orderNumber))) {
      return []
    }

    const score = candidate.item.keywords.reduce<number>((total, aliases) => {
      const matched = aliases.some((alias) => words.has(normalize(alias)))
      if (!matched) return total
      return total + (aliases[0].length === 1 ? 1 : 2)
    }, 0)
    return [{ candidate, score }]
  })
  const bestScore = Math.max(0, ...scored.map(({ score }) => score))
  if (bestScore === 0 && mentionedOrders.length === 0) {
    return []
  }

  return scored.filter(({ score }) => score === bestScore).map(({ candidate }) => candidate)
}
