import { useEffect, useState } from 'react'
import { adminGet } from '../api'

export default function CustomersPanel({ token }) {
  const [rows, setRows] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    adminGet('/api/admin/customers', token).then(setRows).catch((e) => setError(e.message))
  }, [token])

  if (error) return <p className="form-error">{error}</p>
  if (!rows) return <p>Loading customers...</p>
  if (rows.length === 0) return <p>No customers yet.</p>

  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead><tr><th>Name</th><th>Phone</th><th>Added</th></tr></thead>
        <tbody>
          {rows.map((c) => (
            <tr key={c.id}>
              <td>{c.name || '—'}</td>
              <td><a href={`tel:${c.phone}`}>{c.phone}</a></td>
              <td>{new Date(c.created_at).toLocaleDateString('en-IN')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
