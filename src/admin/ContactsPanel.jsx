import { useEffect, useState } from 'react'
import { adminGet } from '../api'
import billedContacts from './billedContacts'

export default function ContactsPanel({ token }) {
  const [rows, setRows] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    adminGet('/api/admin/bills', token).then((bills) => setRows(billedContacts(bills))).catch((e) => setError(e.message))
  }, [token])

  if (error) return <p className="form-error">{error}</p>
  if (!rows) return <p>Loading contacts...</p>
  if (rows.length === 0) return <p>No billed customers yet.</p>

  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead><tr><th>Name</th><th>Mobile number</th><th>Bills</th></tr></thead>
        <tbody>
          {rows.map((c) => (
            <tr key={c.phone}>
              <td>{c.name}</td>
              <td><a href={`tel:${c.phone}`}>{c.phone}</a></td>
              <td>{c.bills}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
