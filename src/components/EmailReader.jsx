function formatDate(ts) {
  return new Date(ts).toLocaleString()
}

function formatSize(bytes) {
  if (!bytes) return ''
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function EmailReader({ email, onBack }) {
  const hasAttachments = email.attachments && email.attachments.length > 0

  return (
    <div className="email-reader">
      <div className="reader-toolbar">
        <button className="btn-secondary" onClick={onBack}>← Back</button>
      </div>

      <div className="email-meta">
        <h2 className="email-subject">{email.subject || '(no subject)'}</h2>
        <div className="meta-row"><span className="meta-label">From</span><span>{email.from}</span></div>
        <div className="meta-row"><span className="meta-label">To</span><span>{email.to}</span></div>
        {email.cc && <div className="meta-row"><span className="meta-label">CC</span><span>{email.cc}</span></div>}
        <div className="meta-row"><span className="meta-label">Date</span><span>{formatDate(email.timestamp)}</span></div>
        {email.tag && <div className="meta-row"><span className="meta-label">Tag</span><span className="tag-badge">{email.tag}</span></div>}
      </div>

      {hasAttachments && (
        <div className="attachments-section">
          <h3>Attachments ({email.attachments.length})</h3>
          <div className="attachment-list">
            {email.attachments.map((att, i) => (
              <div key={i} className="attachment-item">
                <span className="att-icon">📄</span>
                <div className="att-info">
                  <span className="att-name">{att.filename || att.name || `Attachment ${i + 1}`}</span>
                  {att.size && <span className="att-size">{formatSize(att.size)}</span>}
                  {att.contentType && <span className="att-type">{att.contentType}</span>}
                </div>
                {att.downloadUrl && (
                  <a
                    className="btn-download"
                    href={att.downloadUrl}
                    download={att.filename || att.name}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Download
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="email-body">
        {email.html ? (
          <iframe
            srcDoc={email.html}
            sandbox="allow-same-origin"
            title="Email content"
            className="email-iframe"
          />
        ) : (
          <pre className="email-text">{email.text || '(empty)'}</pre>
        )}
      </div>

      {email.downloadUrl && (
        <div className="eml-download">
          <a href={email.downloadUrl} target="_blank" rel="noreferrer" className="btn-secondary">
            Download .eml
          </a>
        </div>
      )}
    </div>
  )
}
