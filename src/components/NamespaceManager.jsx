import { useState } from 'react'

export default function NamespaceManager({ namespaces, selected, onSelect, onAdd, onDelete }) {
  const [form, setForm] = useState({ namespace: '', apiKey: '' })
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState('')

  const handleAdd = (e) => {
    e.preventDefault()
    const ns = form.namespace.trim()
    const key = form.apiKey.trim()
    if (!ns || !key) {
      setError('Both fields are required')
      return
    }
    if (namespaces.some(n => n.namespace === ns)) {
      setError('Namespace already exists')
      return
    }
    onAdd({ namespace: ns, apiKey: key })
    setForm({ namespace: '', apiKey: '' })
    setShowForm(false)
    setError('')
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Namespaces</h2>
        <button className="btn-icon" onClick={() => { setShowForm(v => !v); setError('') }} title="Add namespace">
          {showForm ? '✕' : '+'}
        </button>
      </div>

      {showForm && (
        <form className="add-form" onSubmit={handleAdd}>
          <input
            placeholder="Namespace (e.g. rrfpb)"
            value={form.namespace}
            onChange={e => setForm(f => ({ ...f, namespace: e.target.value }))}
            autoFocus
          />
          <input
            placeholder="API Key"
            value={form.apiKey}
            onChange={e => setForm(f => ({ ...f, apiKey: e.target.value }))}
          />
          {error && <p className="form-error">{error}</p>}
          <button type="submit" className="btn-primary">Add</button>
        </form>
      )}

      <ul className="ns-list">
        {namespaces.length === 0 && (
          <li className="ns-empty">No namespaces yet.<br />Click + to add one.</li>
        )}
        {namespaces.map(({ namespace }) => (
          <li
            key={namespace}
            className={`ns-item ${selected?.namespace === namespace ? 'active' : ''}`}
            onClick={() => onSelect(namespaces.find(n => n.namespace === namespace))}
          >
            <span className="ns-name">{namespace}</span>
            <button
              className="btn-delete"
              title="Remove"
              onClick={e => { e.stopPropagation(); onDelete(namespace) }}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </aside>
  )
}
