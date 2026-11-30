import { Badge, Button, Table, Theme } from '@radix-ui/themes'
import { Fragment, useState, useSyncExternalStore } from 'react'
import { CustomerCases } from './CustomerCases'
import type { DemoCase, DemoOrder } from '../demoData'
import { OrderItemForm } from './OrderItemForm'
import { readReturnDraft, type ReturnDraft } from './utils/returnDraft'

const orderStatuses = {
  paid: { label: 'Opłacone', color: 'green' },
  returned: { label: 'Zwrócone', color: 'blue' },
  awaitingDecision: { label: 'Oczekuje na decyzję', color: 'amber' },
} as const

function subscribeToHashChange(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

function getCustomerSection() {
  return window.location.hash === '#zwroty-i-reklamacje' ? 'cases' : 'orders'
}

type CustomerPanelProps = {
  accountId: string
  orders: readonly DemoOrder[]
  cases: readonly DemoCase[]
}

export function CustomerPanel({ accountId, orders, cases }: CustomerPanelProps) {
  const storageKey = `returncase:draft:${accountId}`
  const [savedDraft, setSavedDraft] = useState(() => readReturnDraft(storageKey, orders))
  const [expandedOrderNumber, setExpandedOrderNumber] = useState<string | null>(null)
  const [resumedDrafts, setResumedDrafts] = useState<Record<string, { draft: ReturnDraft; version: number }>>({})

  function saveDraft(draft: ReturnDraft) {
    localStorage.setItem(storageKey, JSON.stringify(draft))
    setSavedDraft(draft)
  }

  function resumeDraft() {
    if (!savedDraft) return
    setExpandedOrderNumber(savedDraft.orderNumber)
    setResumedDrafts((drafts) => ({
      ...drafts,
      [savedDraft.orderNumber]: {
        draft: savedDraft,
        version: (drafts[savedDraft.orderNumber]?.version ?? 0) + 1,
      },
    }))
    window.location.hash = 'zamowienia'
  }

  const activeSection = useSyncExternalStore(subscribeToHashChange, getCustomerSection)
  const showCases = activeSection === 'cases'

  return (
    <main className="page-width workspace-panel">
      <Theme accentColor="blue" grayColor="slate" hasBackground={false}>
        <h1>Panel klienta</h1>
        <div className="workspace-layout">
          <nav className="workspace-navigation" aria-label="Panel klienta">
            <a href="#zamowienia" aria-current={showCases ? undefined : 'page'}>
              Zamówienia
            </a>
            <a href="#zwroty-i-reklamacje" aria-current={showCases ? 'page' : undefined}>
              Zwroty i reklamacje
            </a>
          </nav>

          <section id="zamowienia" className="workspace-content" aria-labelledby="orders-heading" hidden={showCases}>
            <h2 id="orders-heading">Zamówienia</h2>
            <Table.Root className="orders-table" size={{ initial: '1', sm: '2' }} variant="surface">
              <Table.Header>
                <Table.Row>
                  <Table.ColumnHeaderCell scope="col">Numer</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell scope="col">Status</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell className="order-action-cell" scope="col">Akcje</Table.ColumnHeaderCell>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {orders.map((order) => {
                  const status = orderStatuses[order.status]
                  const expanded = expandedOrderNumber === order.number
                  const formId = `return-form-${order.number}`
                  const orderDraft = resumedDrafts[order.number]

                  return (
                    <Fragment key={order.number}>
                      <Table.Row className="order-summary-row" data-expanded={expanded}>
                        <Table.RowHeaderCell className="order-number" scope="row">{order.number}</Table.RowHeaderCell>
                        <Table.Cell>
                          <Badge color={status.color} variant="soft" highContrast>
                            {status.label}
                          </Badge>
                        </Table.Cell>
                        <Table.Cell className="order-action-cell">
                          <Button
                            type="button"
                            className="order-disclosure"
                            size="2"
                            variant={expanded ? 'soft' : 'outline'}
                            aria-label={`${expanded ? 'Zwiń zgłoszenie' : 'Zgłoś sprawę'} dla zamówienia ${order.number}`}
                            aria-expanded={expanded}
                            aria-controls={formId}
                            onClick={() => setExpandedOrderNumber(expanded ? null : order.number)}
                          >
                            {expanded ? 'Zwiń' : 'Zgłoś sprawę'}
                          </Button>
                        </Table.Cell>
                      </Table.Row>
                      <Table.Row hidden={!expanded}>
                        <Table.Cell className="order-detail-cell" colSpan={3}>
                          <div id={formId}>
                            <OrderItemForm
                              key={orderDraft?.version ?? 0}
                              order={order}
                              initialDraft={orderDraft?.draft ?? null}
                              onSaveDraft={saveDraft}
                            />
                          </div>
                        </Table.Cell>
                      </Table.Row>
                    </Fragment>
                  )
                })}
              </Table.Body>
            </Table.Root>
          </section>

          <section id="zwroty-i-reklamacje" className="workspace-content" aria-labelledby="cases-heading" hidden={!showCases}>
            <h2 id="cases-heading">Zwroty i reklamacje</h2>
            <CustomerCases orders={orders} cases={cases} draft={savedDraft} onResumeDraft={resumeDraft} />
          </section>
        </div>
      </Theme>
    </main>
  )
}
