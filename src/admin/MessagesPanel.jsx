import { useEffect, useState } from 'react'
import { adminGet } from '../api'

const when = (d) => new Date(d).toLocaleString('en-IN')

export default function MessagesPanel({ token }) {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([adminGet('/api/admin/contacts', token), adminGet('/api/admin/uploads', token)])
      .then(([messages, uploads]) => setData({ messages, uploads }))
      .catch((e) => setError(e.message))
  }, [token])

  if (error) return <p className="form-error">{error}</p>
  if (!data) return <p>Loading messages...</p>

  return (
    <div>
      {data.messages.length === 0 ? (
        <p>No contact messages yet.</p>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Name</th><th>Phone</th><th>Message</th><th>Date</th></tr></thead>
            <tbody>
              {data.messages.map((m) => (
                <tr key={m.id}>
                  <td>{m.name || '—'}</td>
                  <td><a href={`tel:${m.phone}`}>{m.phone}</a></td>
                  <td style={{ whiteSpace: 'normal', minWidth: 220 }}>{m.message}</td>
                  <td>{when(m.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h3 style={{ margin: '24px 0 12px' }}>Customer photos</h3>
      {data.uploads.length === 0 ? (
        <p>No photos uploaded by customers yet.</p>
      ) : (
        <div className="admin-gallery-grid">
          {data.uploads.map((u) => (
            <a className="admin-gallery-item" key={u.id} href={u.url} target="_blank" rel="noopener">
              <img src={u.url} alt={`Photo from ${u.phone || 'a customer'}`} />
              <div className="admin-gallery-meta">
                <span>{u.phone || '—'}</span>
                <span className="admin-gallery-category">{when(u.created_at)}</span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
