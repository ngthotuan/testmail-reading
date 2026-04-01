import { useState } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import NamespaceManager from './components/NamespaceManager'
import EmailList from './components/EmailList'
import EmailReader from './components/EmailReader'

export default function App() {
  const [namespaces, setNamespaces] = useLocalStorage('mail_namespaces', [])
  const [selected, setSelected] = useState(null)
  const [openEmail, setOpenEmail] = useState(null)

  const handleAdd = (entry) => {
    setNamespaces(prev => [...prev, entry])
    setSelected(entry)
    setOpenEmail(null)
  }

  const handleDelete = (namespace) => {
    setNamespaces(prev => prev.filter(n => n.namespace !== namespace))
    if (selected?.namespace === namespace) {
      setSelected(null)
      setOpenEmail(null)
    }
  }

  const handleSelect = (account) => {
    setSelected(account)
    setOpenEmail(null)
  }

  return (
    <div className="app-layout">
      <NamespaceManager
        namespaces={namespaces}
        selected={selected}
        onSelect={handleSelect}
        onAdd={handleAdd}
        onDelete={handleDelete}
      />

      <main className="main-content">
        {!selected && (
          <div className="welcome">
            <h1>Mail Reader</h1>
            <p>Select or add a namespace to start reading emails.</p>
          </div>
        )}

        {selected && !openEmail && (
          <EmailList
            account={selected}
            onOpen={setOpenEmail}
          />
        )}

        {selected && openEmail && (
          <EmailReader
            email={openEmail}
            onBack={() => setOpenEmail(null)}
          />
        )}
      </main>
    </div>
  )
}
