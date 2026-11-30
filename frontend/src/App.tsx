import { Avatar, Button, DropdownMenu, Flex, Text, Theme } from '@radix-ui/themes'
import { useEffect, useState } from 'react'
import { CustomerPanel } from './customer/CustomerPanel'
import type { DemoData } from './demoData'

const backendStatusLabels = {
  checking: 'Sprawdzanie połączenia z serwerem…',
  connected: 'Połączono z serwerem.',
  disconnected: 'Brak połączenia z serwerem.',
}

function App() {
  const [demoData, setDemoData] = useState<DemoData | null>(null)
  const [demoError, setDemoError] = useState(false)
  const [loadAttempt, setLoadAttempt] = useState(0)
  const [activeAccountId, setActiveAccountId] = useState<string | null>(null)
  const activeAccount = demoData?.accounts.find((account) => account.id === activeAccountId) ?? demoData?.accounts[0]
  const [backendStatus, setBackendStatus] = useState<keyof typeof backendStatusLabels>('checking')
  const isStaffView = activeAccount?.role === 'Pracownik'

  useEffect(() => {
    const lifecycle = new AbortController()
    const signal = AbortSignal.any([lifecycle.signal, AbortSignal.timeout(5_000)])

    fetch('/api/demo', { signal, cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) throw new Error('Could not load account data')
        const data: DemoData = await response.json()
        if (!lifecycle.signal.aborted) setDemoData(data)
      })
      .catch(() => {
        if (!lifecycle.signal.aborted) setDemoError(true)
      })

    return () => lifecycle.abort()
  }, [loadAttempt])

  useEffect(() => {
    const lifecycle = new AbortController()

    const checkHealth = async () => {
      const signal = AbortSignal.any([lifecycle.signal, AbortSignal.timeout(5_000)])
      let isConnected = false

      try {
        const response = await fetch('/health', { signal, cache: 'no-store' })
        if (response.ok) {
          const health = await response.json()
          isConnected = health?.status === 'ok'
        }
      } catch {
        isConnected = false
      }

      if (!lifecycle.signal.aborted) {
        setBackendStatus(isConnected ? 'connected' : 'disconnected')
        nextCheck = window.setTimeout(checkHealth, 10_000)
      }
    }

    let nextCheck = window.setTimeout(checkHealth, 0)
    return () => {
      lifecycle.abort()
      window.clearTimeout(nextCheck)
    }
  }, [])

  if (!demoData || !activeAccount) {
    return (
      <main className="page-width">
        <h1>RETURNCASE</h1>
        {demoError ? (
          <>
            <p role="status">Nie udało się wczytać panelu.</p>
            <button type="button" onClick={() => {
              setDemoError(false)
              setLoadAttempt((attempt) => attempt + 1)
            }}>Spróbuj ponownie</button>
          </>
        ) : (
          <p role="status">Wczytywanie panelu…</p>
        )}
      </main>
    )
  }

  return (
    <>
      <header className="site-header">
        <div className="page-width header-content">
          <div className="brand">
            <img
              src={`${import.meta.env.BASE_URL}returncase-mark.png`}
              width="36"
              height="36"
              alt=""
            />
            <span>RETURNCASE</span>
          </div>
          <Theme
            accentColor="blue"
            className="header-view"
            grayColor="slate"
            hasBackground={false}
          >
            <DropdownMenu.Root>
              <DropdownMenu.Trigger>
                <Button
                  aria-label={`Menu konta: ${activeAccount.name}`}
                  className="account-trigger"
                  variant="ghost"
                  color="gray"
                  highContrast
                  radius="large"
                >
                  <Avatar
                    aria-hidden="true"
                    color={activeAccount.color}
                    fallback={activeAccount.initials}
                    radius="full"
                    size="2"
                  />
                  <Text className="account-trigger-name" weight="medium">{activeAccount.name}</Text>
                  <DropdownMenu.TriggerIcon />
                </Button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Content align="end" className="account-menu" sideOffset={8} variant="soft">
                <DropdownMenu.Label>Przełącz konto</DropdownMenu.Label>
                <DropdownMenu.RadioGroup value={activeAccount.id} onValueChange={setActiveAccountId}>
                  {demoData.accounts.map((account) => (
                    <DropdownMenu.RadioItem
                      key={account.id}
                      className="account-option"
                      value={account.id}
                      textValue={account.name}
                    >
                      <Avatar
                        aria-hidden="true"
                        color={account.color}
                        fallback={account.initials}
                        radius="full"
                        size="2"
                      />
                      <Flex as="span" direction="column">
                        <Text weight="medium">{account.name}</Text>
                        <Text color="gray" size="1">
                          {account.role} · ID {account.id}
                        </Text>
                      </Flex>
                    </DropdownMenu.RadioItem>
                  ))}
                </DropdownMenu.RadioGroup>
              </DropdownMenu.Content>
            </DropdownMenu.Root>
          </Theme>
        </div>
      </header>
      {isStaffView ? (
        <main className="page-width">
          <h1>Panel pracownika</h1>
          <p className="intro">Przegląd i obsługa zgłoszeń klientów.</p>
          <p className="availability">Aplikacja jest w przygotowaniu.</p>
          <p role="status">{backendStatusLabels[backendStatus]}</p>
        </main>
      ) : (
        <CustomerPanel
          key={activeAccount.id}
          accountId={activeAccount.id}
          orders={demoData.orders.filter((order) => order.accountId === activeAccount.id)}
          cases={demoData.cases.filter((entry) => entry.accountId === activeAccount.id)}
        />
      )}
    </>
  )
}

export default App
