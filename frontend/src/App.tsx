import { Avatar, Button, DropdownMenu, Flex, Text, Theme } from '@radix-ui/themes'
import { useState } from 'react'

const demoAccounts = [
  { id: 'K-1001', name: 'Anna Wysocka', role: 'Klient', initials: 'AW', color: 'blue' },
  { id: 'P-2001', name: 'Marek Zieliński', role: 'Pracownik', initials: 'MZ', color: 'teal' },
] as const

type DemoAccount = (typeof demoAccounts)[number]

function App() {
  const [activeAccount, setActiveAccount] = useState<DemoAccount>(demoAccounts[0])
  const isStaffView = activeAccount.role === 'Pracownik'

  function selectAccount(id: string) {
    const account = demoAccounts.find((account) => account.id === id)
    if (account) {
      setActiveAccount(account)
    }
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
                  aria-label={`${activeAccount.name}, ${activeAccount.role}, ID ${activeAccount.id}`}
                  className="account-trigger"
                  variant="surface"
                  color="gray"
                  radius="full"
                >
                  <Avatar
                    aria-hidden="true"
                    color={activeAccount.color}
                    fallback={activeAccount.initials}
                    radius="full"
                    size="2"
                  />
                  <Flex as="span" className="account-trigger-details" direction="column" align="start">
                    <Text weight="medium">{activeAccount.name}</Text>
                    <Text color="gray" size="1">{activeAccount.role} · ID {activeAccount.id}</Text>
                  </Flex>
                  <DropdownMenu.TriggerIcon />
                </Button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Content align="end" sideOffset={8} variant="soft">
                <DropdownMenu.Label>Przełącz konto demonstracyjne</DropdownMenu.Label>
                <DropdownMenu.RadioGroup value={activeAccount.id} onValueChange={selectAccount}>
                  {demoAccounts.map((account) => (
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
                        <Text color="gray" size="1">{account.role} · ID {account.id}</Text>
                      </Flex>
                    </DropdownMenu.RadioItem>
                  ))}
                </DropdownMenu.RadioGroup>
              </DropdownMenu.Content>
            </DropdownMenu.Root>
          </Theme>
        </div>
      </header>
      <main className="page-width">
        <h1>{isStaffView ? 'Panel pracownika' : 'Zwroty, wymiany i\u00a0reklamacje'}</h1>
        <p className="intro">
          {isStaffView
            ? 'Przegląd i obsługa zgłoszeń klientów demonstracyjnego sklepu.'
            : 'Obsługa zgłoszeń w demonstracyjnym sklepie internetowym.'}
        </p>
        <p className="availability">Aplikacja jest w przygotowaniu.</p>
      </main>
    </>
  )
}

export default App
