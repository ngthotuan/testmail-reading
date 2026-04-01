import { useState, useEffect, useCallback } from 'react'
import { fetchEmails } from '../services/mailApi'

const PAGE_SIZE = 20

function formatDate(ts) {
  return new Date(ts).toLocaleString()
}

export default function EmailList({ account, onOpen }) {
  const [emails, setEmails] = useState([])
  const [count, setCount] = useState(0)
  const [offset, setOffset] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const load = useCallback(async (off) => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchEmails(account.apiKey, account.namespace, PAGE_SIZE, off)
      setEmails(data.emails)
      setCount(data.count)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [account])

  useEffect(() => {
    setOffset(0)
    load(0)
  }, [account.namespace, load])

  const goPage = (newOffset) => {
    setOffset(newOffset)
    load(newOffset)
  }

  const totalPages = Math.ceil(count / PAGE_SIZE)
  const currentPage = Math.floor(offset / PAGE_SIZE) + 1

  return (
    <div className="email-list">
      <div className="list-header">
        <h2>{account.namespace}@inbox.testmail.app</h2>
        <button className="btn-secondary" onClick={() => load(offset)} disabled={loading}>
          {loading ? 'Loading…' : 'Refresh'}
        </button>
      </div>

      {error && <div className="error-banner">Error: {error}</div>}

      {!loading && emails.length === 0 && !error && (
        <div className="empty-state">No emails found.</div>
      )}

      {emails.length > 0 && (
        <>
          <table className="mail-table">
            <thead>
              <tr>
                <th>From</th>
                <th>Subject</th>
                <th>Tag</th>
                <th>Date</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {emails.map(email => (
                <tr key={email.id} onClick={() => onOpen(email)} className="mail-row">
                  <td className="col-from">{email.from_parsed?.[0]?.name || email.from_parsed?.[0]?.address || email.from}</td>
                  <td className="col-subject">{email.subject || '(no subject)'}</td>
                  <td className="col-tag"><span className="tag-badge">{email.tag}</span></td>
                  <td className="col-date">{formatDate(email.timestamp)}</td>
                  <td>
                    {email.attachments?.length > 0 && (
                      <span className="attach-icon" title={`${email.attachments.length} attachment(s)`}>📎</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {totalPages > 1 && (
            <div className="pagination">
              <button onClick={() => goPage(offset - PAGE_SIZE)} disabled={offset === 0}>← Prev</button>
              <span>Page {currentPage} / {totalPages} ({count} emails)</span>
              <button onClick={() => goPage(offset + PAGE_SIZE)} disabled={offset + PAGE_SIZE >= count}>Next →</button>
            </div>
          )}
        </>
      )}

      {loading && <div className="loading-state">Loading emails…</div>}
    </div>
  )
}
