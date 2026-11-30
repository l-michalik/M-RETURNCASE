function App() {
  return (
    <>
      <header className="site-header">
        <div className="page-width brand">
          <img
            src={`${import.meta.env.BASE_URL}returncase-mark.png`}
            width="36"
            height="36"
            alt=""
          />
          <span>RETURNCASE</span>
        </div>
      </header>
      <main className="page-width">
        <h1>Zwroty, wymiany i&nbsp;reklamacje</h1>
        <p className="intro">Obsługa zgłoszeń w demonstracyjnym sklepie internetowym.</p>
        <p className="availability">Aplikacja jest w przygotowaniu.</p>
      </main>
    </>
  )
}

export default App
