import { Badge, Button, Card } from '@radix-ui/themes'
import type { DemoCase, DemoOrder } from '../demoData'
import type { ReturnDraft } from './utils/returnDraft'

const caseStatuses = {
  completed: { label: 'Zwrot zakończony', color: 'green' },
  awaitingDecision: { label: 'Oczekuje na decyzję', color: 'amber' },
  awaitingShipment: { label: 'Oczekuje na odesłanie', color: 'blue' },
} as const

const payoutLabels = {
  paid: 'Wypłacono',
  awaitingDecision: 'Oczekuje na decyzję',
  awaitingPackage: 'Oczekuje na przyjęcie paczki',
}

type CustomerCasesProps = {
  orders: readonly DemoOrder[]
  cases: readonly DemoCase[]
  draft: ReturnDraft | null
  onResumeDraft: () => void
}

export function CustomerCases({ orders, cases, draft, onResumeDraft }: CustomerCasesProps) {
  const draftOrder = orders.find((order) => order.number === draft?.orderNumber)
  const draftItem = draftOrder?.items.find((item) => item.id === draft?.itemId)

  return (
    <>
      {draft && draftItem && (
        <Card className="case-draft">
          <div className="case-draft-layout">
            <div>
              <h3>Szkic zgłoszenia</h3>
              <p>{draftItem.name} · {draft.quantity} szt.</p>
              <p className="case-reference">{draft.orderNumber}</p>
            </div>
            <Button type="button" onClick={onResumeDraft}>Wznów szkic</Button>
          </div>
        </Card>
      )}

      <h3 className="cases-list-heading">Moje zgłoszenia</h3>
      {cases.length === 0 && (
        <Card className="case-empty">
          <p>Nie masz jeszcze zgłoszeń.</p>
          <Button asChild variant="soft">
            <a href="#zamowienia">Przejdź do zamówień</a>
          </Button>
        </Card>
      )}
      <ul className="return-cases">
        {cases.map((entry) => {
          const status = caseStatuses[entry.status]
          const shipment = entry.status === 'awaitingShipment' ? entry.shipment : null
          const packageDocument = shipment && [
            'Dokument do paczki – RETURNCASE',
            '',
            `Numer zwrotu: ${shipment.number}`,
            `Numer zgłoszenia: ${entry.id}`,
            `Numer zamówienia: ${entry.orderNumber}`,
            '',
            'Adres odesłania:',
            ...shipment.address,
            '',
            'Wydrukuj i włóż dokument do paczki.',
          ].join('\n')

          return (
            <li key={entry.id}>
              <Card className="return-case">
                <header className="case-header">
                  <div>
                    <h4>{entry.type}</h4>
                    <p className="case-reference">{entry.id}</p>
                  </div>
                  <Badge color={status.color} variant="soft" highContrast>{status.label}</Badge>
                </header>

                <dl className="case-facts">
                  <div>
                    <dt>Zamówienie</dt>
                    <dd>{entry.orderNumber}</dd>
                  </div>
                  <div>
                    <dt>Status wypłaty</dt>
                    <dd>{payoutLabels[entry.payout]}</dd>
                  </div>
                </dl>

                {shipment && packageDocument && (
                  <section className="case-shipment" aria-label={`Odesłanie produktu dla zgłoszenia ${entry.id}`}>
                    <h5>Odesłanie produktu</h5>
                    <dl className="case-facts">
                      <div>
                        <dt>Numer zwrotu</dt>
                        <dd>{shipment.number}</dd>
                      </div>
                      <div>
                        <dt>Adres odesłania</dt>
                        <dd>{shipment.address.map((line) => <span key={line}>{line}</span>)}</dd>
                      </div>
                    </dl>
                    <Button asChild variant="outline">
                      <a
                        download={`${shipment.number}.txt`}
                        href={`data:text/plain;charset=utf-8,${encodeURIComponent(packageDocument)}`}
                        aria-label={`Pobierz dokument do paczki dla zwrotu ${shipment.number}`}
                      >
                        Pobierz dokument do paczki
                      </a>
                    </Button>
                  </section>
                )}
              </Card>
            </li>
          )
        })}
      </ul>
    </>
  )
}
