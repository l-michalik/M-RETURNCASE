import { Badge, Card, Theme } from '@radix-ui/themes'
import { caseStatuses, payoutLabels, type DemoData } from '../demoData'

const money = new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' })
const date = new Intl.DateTimeFormat('pl-PL', { dateStyle: 'medium', timeZone: 'UTC' })

type StaffPanelProps = Pick<DemoData, 'accounts' | 'cases'> & {
  backendStatusLabel: string
}

export function StaffPanel({ accounts, cases, backendStatusLabel }: StaffPanelProps) {
  const customerNames = new Map(accounts.map((account) => [account.id, account.name]))

  return (
    <main className="page-width workspace-panel">
      <Theme accentColor="blue" grayColor="slate" hasBackground={false}>
        <h1>Panel pracownika</h1>
        <div className="workspace-layout">
          <nav className="workspace-navigation" aria-label="Panel pracownika">
            <a href="#zwroty" aria-current="page">Zwroty</a>
          </nav>

          <section id="zwroty" className="workspace-content" aria-labelledby="staff-returns-heading">
            <h2 id="staff-returns-heading">Zwroty</h2>
            {cases.length === 0 ? (
              <Card className="case-empty">
                <p>Brak zgłoszeń klientów.</p>
              </Card>
            ) : (
              <ul className="return-cases">
                {cases.map((entry) => {
                  const status = caseStatuses[entry.status]
                  const orderNumbers = [entry.orderNumber, ...(entry.additionalOrderNumbers ?? [])]
                  const history = entry.history ?? []

                  return (
                    <li key={entry.id}>
                      <Card className="return-case">
                        <header className="case-header">
                          <div>
                            <h3>{entry.type}</h3>
                            <p className="case-reference">{entry.id}</p>
                          </div>
                          <Badge color={status.color} variant="soft" highContrast>{status.label}</Badge>
                        </header>
                        <dl className="case-facts">
                          <div>
                            <dt>Klient</dt>
                            <dd>{customerNames.get(entry.accountId) ?? entry.accountId}</dd>
                          </div>
                          <div>
                            <dt>{orderNumbers.length > 1 ? 'Zamówienia' : 'Zamówienie'}</dt>
                            <dd>{orderNumbers.join(', ')}</dd>
                          </div>
                          <div>
                            <dt>Kwota zwrotu</dt>
                            <dd>{entry.amountGrosz == null ? 'Brak danych' : money.format(entry.amountGrosz / 100)}</dd>
                          </div>
                          <div>
                            <dt>Status wypłaty</dt>
                            <dd>{payoutLabels[entry.payout]}</dd>
                          </div>
                        </dl>
                        <section className="staff-case-history" aria-labelledby={`history-${entry.id}`}>
                          <h4 id={`history-${entry.id}`}>Historia sprawy</h4>
                          {history.length === 0 ? (
                            <p>Brak zapisanych zdarzeń.</p>
                          ) : (
                            <ol className="case-history">
                              {history.map((event, index) => (
                                <li key={index}>
                                  <time dateTime={event.date}>{date.format(new Date(event.date))}</time>
                                  <span>{event.description}</span>
                                </li>
                              ))}
                            </ol>
                          )}
                        </section>
                      </Card>
                    </li>
                  )
                })}
              </ul>
            )}
            <p className="case-reference staff-backend-status" role="status">{backendStatusLabel}</p>
          </section>
        </div>
      </Theme>
    </main>
  )
}
