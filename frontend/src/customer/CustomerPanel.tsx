import { Badge, Table, Theme } from '@radix-ui/themes'
import { demoOrders } from './demoOrders'

const orderStatuses = {
  paid: { label: 'Opłacone', color: 'green' },
  returned: { label: 'Zwrócone', color: 'blue' },
  awaitingDecision: { label: 'Oczekuje na decyzję', color: 'amber' },
} as const

export function CustomerPanel() {
  return (
    <main className="page-width customer-panel">
      <Theme accentColor="blue" grayColor="slate" hasBackground={false}>
        <h1>Panel klienta</h1>
        <div className="customer-layout">
          <nav className="customer-navigation" aria-label="Panel klienta">
            <a href="#zamowienia" aria-current="page">Zamówienia</a>
          </nav>

          <section id="zamowienia" className="customer-content" aria-labelledby="orders-heading">
            <h2 id="orders-heading">Zamówienia</h2>
            <Table.Root className="orders-table" size={{ initial: '1', sm: '2' }} variant="surface">
              <Table.Header>
                <Table.Row>
                  <Table.ColumnHeaderCell scope="col">Numer</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell scope="col">Status</Table.ColumnHeaderCell>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {demoOrders.map((order) => {
                  const status = orderStatuses[order.status]

                  return (
                    <Table.Row key={order.number}>
                      <Table.RowHeaderCell scope="row">{order.number}</Table.RowHeaderCell>
                      <Table.Cell>
                        <Badge color={status.color} variant="soft" highContrast>
                          {status.label}
                        </Badge>
                      </Table.Cell>
                    </Table.Row>
                  )
                })}
              </Table.Body>
            </Table.Root>
          </section>
        </div>
      </Theme>
    </main>
  )
}
