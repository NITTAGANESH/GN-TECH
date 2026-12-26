import { useEffect, useState } from 'react'
import { adminGet } from '../api'
import BarChart from './BarChart'

const rupees = (n) => `₹${Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`

// Last six calendar months, oldest first, with a total for each.
function byMonth(rows, amountOf) {
  const now = new Date()
  return Array.from({ length: 6 }, (_, i) => {
    const month = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1)
    const value = rows.reduce((sum, row) => {
      const d = new Date(row.created_at)
      const same = d.getFullYear() === month.getFullYear() && d.getMonth() === month.getMonth()
      return same ? sum + Number(amountOf(row)) : sum
    }, 0)
    return { label: month.toLocaleString('en-IN', { month: 'short' }), value }
  })
}

export default function StatsPanel({ token }) {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all(['stats', 'transactions', 'bills', 'feedback'].map((p) => adminGet(`/api/admin/${p}`, token)))
      .then(([stats, transactions, bills, feedback]) => setData({ stats, transactions, bills, feedback }))
      .catch((e) => setError(e.message))
  }, [token])

  if (error) return <p className="form-error">{error}</p>
  if (!data) return <p>Loading stats...</p>

  const { stats, transactions, bills, feedback } = data
  const billed = bills.reduce((sum, b) => sum + Number(b.total), 0)
  const income = byMonth(transactions.filter((t) => t.type === 'income'), (t) => t.amount)
  const expense = byMonth(transactions.filter((t) => t.type === 'expense'), (t) => t.amount)

  const cards = [
    { icon: '💰', label: 'Total Income', value: rupees(stats.total_income), tone: 'green' },
    { icon: '🧾', label: 'Total Expenses', value: rupees(stats.total_expense), tone: 'orange' },
    { icon: '📈', label: 'Net Profit', value: rupees(stats.net_profit), tone: 'blue' },
    { icon: '🖨️', label: `Billed (${bills.length} bills)`, value: rupees(billed), tone: 'violet' },
    { icon: '👥', label: 'Customers', value: stats.total_customers, tone: 'blue' },
    { icon: '✉️', label: 'Contact Messages', value: stats.total_contacts, tone: 'violet' },
    { icon: '⭐', label: `Rating (${stats.total_feedback} feedback)`, value: stats.total_feedback ? stats.average_rating : '—', tone: 'orange' },
    { icon: '📷', label: 'Customer Uploads', value: stats.total_uploads, tone: 'green' },
  ]

  return (
    <div>
      <div className="kpi-grid">
        {cards.map((c) => (
          <div className={`kpi ${c.tone}`} key={c.label}>
            <span className="kpi-icon" aria-hidden="true">{c.icon}</span>
            <div>
              <div className="kpi-value">{c.value}</div>
              <div className="kpi-label">{c.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="chart-grid">
        <BarChart
          title="Income vs expenses (last 6 months)"
          labels={income.map((m) => m.label)}
          series={[
            { name: 'Income', color: '#2563eb', values: income.map((m) => m.value) },
            { name: 'Expenses', color: '#ea580c', values: expense.map((m) => m.value) },
          ]}
          format={rupees}
        />
        <BarChart
          title="Billing per month"
          labels={byMonth(bills, (b) => b.total).map((m) => m.label)}
          series={[{ name: 'Billed', color: '#7c3aed', values: byMonth(bills, (b) => b.total).map((m) => m.value) }]}
          format={rupees}
        />
        <BarChart
          title="Website feedback by stars"
          labels={['1★', '2★', '3★', '4★', '5★']}
          series={[{ name: 'Feedback', color: '#d97706', values: [1, 2, 3, 4, 5].map((n) => feedback.filter((f) => f.rating === n).length) }]}
        />
        <div className="chart-card">
          <h3>Recent bills</h3>
          {bills.length === 0 ? (
            <p className="chart-empty">No bills yet.</p>
          ) : (
            <ul className="recent-list">
              {bills.slice(0, 5).map((b) => (
                <li key={b.id}>
                  <span><strong>{b.bill_number}</strong> · {b.customer_name}</span>
                  <span>{rupees(b.total)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
