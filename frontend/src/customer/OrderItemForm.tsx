import { Button, Select, TextArea } from '@radix-ui/themes'
import { useId, useState, type FormEvent } from 'react'
import type { DemoOrder } from '../demoData'
import { matchOrderItems, type OrderItemMatch } from './utils/matchOrderItems'
import type { ReturnDraft } from './utils/returnDraft'

type OrderItemFormProps = {
  order: DemoOrder
  initialDraft: ReturnDraft | null
  onSaveDraft: (draft: ReturnDraft) => void
}

export function OrderItemForm({ order, initialDraft, onSaveDraft }: OrderItemFormProps) {
  const fieldId = useId()
  const descriptionFormId = `${fieldId}-description-form`
  const orderNumber = order.number
  const [itemId, setItemId] = useState(initialDraft?.itemId ?? '')
  const [quantity, setQuantity] = useState(initialDraft?.quantity ?? '1')
  const [description, setDescription] = useState(initialDraft?.description ?? '')
  const [draftFeedback, setDraftFeedback] = useState('')
  const [answer, setAnswer] = useState('')
  const [matches, setMatches] = useState<OrderItemMatch[]>([])
  const [feedback, setFeedback] = useState('')

  const item = order.items.find((entry) => entry.id === itemId)

  function saveDraft() {
    if (!item) return
    try {
      onSaveDraft({ orderNumber, itemId, quantity, description })
      setDraftFeedback('Szkic zapisany.')
    } catch {
      setDraftFeedback('Nie udało się zapisać szkicu w tej przeglądarce. Spróbuj ponownie.')
    }
  }

  function findItems(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const isFollowUp = event.currentTarget.dataset.followUp === 'true'
    const input = isFollowUp ? answer : description
    if (!input.trim()) return

    const candidates = isFollowUp
      ? matches
      : order.items.map((item) => ({ orderNumber, item }))
    const results = matchOrderItems(input, candidates)
    if (results.length === 0) {
      if (!isFollowUp) setMatches([])
      setFeedback('Podaj nazwę produktu z tego zamówienia.')
      return
    }

    setMatches(results)
    setAnswer('')
    if (results.length === 1) {
      setFeedback('Znaleziono pasującą pozycję. Możesz użyć jej w formularzu.')
    } else {
      setFeedback('Który produkt masz na myśli? Podaj nazwę lub rozmiar albo wybierz pozycję z listy.')
    }
  }

  function applyMatch(match: OrderItemMatch) {
    setItemId(match.item.id)
    setQuantity('1')
    setMatches([])
    setAnswer('')
    setFeedback('Uzupełniono produkt. Sprawdź liczbę sztuk.')
  }

  return (
    <div className="order-item-form">
      <fieldset className="order-item-fields">
        <legend>Szczegóły zgłoszenia</legend>
        <div className="order-item-fields-grid">
          <div>
            <label htmlFor={`${fieldId}-item`}>Produkt</label>
            <Select.Root value={itemId} onValueChange={(value) => {
              setItemId(value)
              setQuantity('1')
            }}>
              <Select.Trigger id={`${fieldId}-item`} placeholder="Wybierz produkt" />
              <Select.Content>
                {order.items.map((entry) => (
                  <Select.Item key={entry.id} value={entry.id}>{entry.name}</Select.Item>
                ))}
              </Select.Content>
            </Select.Root>
          </div>
          <div>
            <label htmlFor={`${fieldId}-quantity`}>Liczba sztuk</label>
            <Select.Root value={quantity} disabled={!item} onValueChange={setQuantity}>
              <Select.Trigger id={`${fieldId}-quantity`} />
              <Select.Content>
                {Array.from({ length: item?.quantity ?? 1 }, (_, index) => {
                  const option = String(index + 1)
                  return <Select.Item key={option} value={option}>{option}</Select.Item>
                })}
              </Select.Content>
            </Select.Root>
          </div>
        </div>
      </fieldset>

      <form id={descriptionFormId} className="order-assistant-form" onSubmit={findItems}>
        <label htmlFor={`${fieldId}-description`}>Opisz sprawę (opcjonalnie)</label>
        <TextArea
          id={`${fieldId}-description`}
          placeholder="Np. Chcę zwrócić czarną koszulkę w rozmiarze M"
          value={description}
          onChange={(event) => {
            setDescription(event.target.value)
            setMatches([])
            setAnswer('')
            setFeedback('')
          }}
        />
      </form>

      <div className="order-assistant-feedback" role="status">{feedback}</div>
      {matches.length > 1 && (
        <form className="order-assistant-form" data-follow-up="true" onSubmit={findItems}>
          <label htmlFor={`${fieldId}-clarification`}>Doprecyzuj wybór</label>
          <TextArea id={`${fieldId}-clarification`} value={answer} onChange={(event) => setAnswer(event.target.value)} />
          <Button type="submit" variant="soft" disabled={!answer.trim()}>Sprawdź odpowiedź</Button>
        </form>
      )}
      {matches.length > 0 && (
        <ul className="order-item-matches">
          {matches.map((match) => (
            <li key={match.item.id}>
              <Button type="button" variant="outline" onClick={() => applyMatch(match)}>
                {match.orderNumber} · {match.item.name}
              </Button>
            </li>
          ))}
        </ul>
      )}
      <div className="order-form-footer">
        <div className="return-draft-actions">
          <Button type="submit" form={descriptionFormId} variant="soft" disabled={!description.trim()}>
            Znajdź produkt
          </Button>
          <Button type="button" disabled={!item} onClick={saveDraft}>Zapisz szkic</Button>
        </div>
        <div className="order-assistant-feedback" role="status">{draftFeedback}</div>
      </div>
    </div>
  )
}
