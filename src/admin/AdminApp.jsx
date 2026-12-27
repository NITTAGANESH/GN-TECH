import { useState } from 'react'
import AdminLogin from './AdminLogin'
import ThemeToggle from '../components/ThemeToggle'
import StatsPanel from './StatsPanel'
import FeedbackPanel from './FeedbackPanel'
import FinancialsPanel from './FinancialsPanel'
import GalleryPanel from './GalleryPanel'
// Chat tab temporarily disabled - re-enable by restoring this import and
// the { key: 'chat', ... } entry below when ready to launch it.
// import ChatPanel from './ChatPanel'
import BillingPanel from './BillingPanel'
import ReviewsPanel from './ReviewsPanel'
import CustomersPanel from './CustomersPanel'
import ContactsPanel from './ContactsPanel'
import MessagesPanel from './MessagesPanel'

const TABS = [
  { key: 'stats', icon: '📊', label: 'Overview', Component: StatsPanel },
  { key: 'customers', icon: '👥', label: 'Customers', Component: CustomersPanel },
  { key: 'contacts', icon: '📞', label: 'Contacts', Component: ContactsPanel },
  { key: 'messages', icon: '✉️', label: 'Messages', Component: MessagesPanel },
  { key: 'feedback', icon: '💬', label: 'Feedback', Component: FeedbackPanel },
  { key: 'reviews', icon: '⭐', label: 'Google Reviews', Component: ReviewsPanel },
  { key: 'financials', icon: '💰', label: 'Financials', Component: FinancialsPanel },
  { key: 'billing', icon: '🧾', label: 'Billing', Component: BillingPanel },
  { key: 'gallery', icon: '🖼️', label: 'Gallery', Component: GalleryPanel },
]

export default function AdminApp() {
  const [token, setToken] = useState(() => sessionStorage.getItem('gn-tech-admin-token'))
  const [activeTab, setActiveTab] = useState('stats')

  function handleLogout() {
    sessionStorage.removeItem('gn-tech-admin-token')
    setToken(null)
  }

  if (!token) {
    return <AdminLogin onLogin={setToken} />
  }

  const active = TABS.find((t) => t.key === activeTab)
  const ActiveComponent = active.Component

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <img src="/images/logo.jpg" alt="" />
          <div><strong>GN Tech</strong><span>Admin Panel</span></div>
        </div>
        <nav className="admin-nav">
          {TABS.map((t) => (
            <button
              key={t.key}
              className={`admin-nav-item${activeTab === t.key ? ' active' : ''}`}
              aria-current={activeTab === t.key ? 'page' : undefined}
              onClick={() => setActiveTab(t.key)}
            >
              <span aria-hidden="true">{t.icon}</span>
              {t.label}
            </button>
          ))}
        </nav>
        <button className="admin-logout-btn" onClick={handleLogout}>Log Out</button>
      </aside>
      <div className="admin-main">
        <header className="admin-topbar">
          <h1>{active.label}</h1>
          <div className="admin-topbar-right">
            <span>{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
            <ThemeToggle storageKey="gn-admin-theme" defaultLight />
          </div>
        </header>
        <main className="admin-content">
          <ActiveComponent
            token={token}
            onNavigate={(key) => {
              setActiveTab(key)
              window.scrollTo(0, 0)
            }}
          />
        </main>
      </div>
    </div>
  )
}
