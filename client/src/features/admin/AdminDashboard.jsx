import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import {
  BookOpen,
  ClipboardText,
  CheckCircle,
  FileText,
  CaretRight,
  Plus,
} from '@phosphor-icons/react'

import AdminLayout from './AdminLayout'
import WarningBox from '../../components/WarningBox'
import { api } from '../../api/api'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [error, setError] = useState(null)
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    let cancelled = false

    Promise.all([
      api('/admin/guides'),
      api('/admin/checklist'),
    ])
      .then(([guideData, checklistData]) => {
        if (cancelled) return

        const guides = guideData.guides
        const items = checklistData.items

        setStats({
          totalGuides: guides.length,
          publishedGuides: guides.filter(
            guide => guide.published
          ).length,
          draftGuides: guides.filter(
            guide => !guide.published
          ).length,
          totalItems: items.length,
          publishedItems: items.filter(
            item => item.published
          ).length,
          draftItems: items.filter(
            item => !item.published
          ).length,
        })
      })
      .catch(err => {
        if (!cancelled) setError(err.message)
      })

    return () => {
      cancelled = true
    }
  }, [retry])

  function handleRetry() {
    setError(null)
    setStats(null)
    setRetry(previous => previous + 1)
  }

  return (
    <AdminLayout>
      <div className="admin-page admin-dashboard">

        <header className="prepare-heading">
          <h2>Dashboard</h2>
          <p>
            Manage emergency guidance and
            preparedness content.
          </p>
        </header>

        {error && (
          <WarningBox
            title="Couldn't load dashboard"
            onRetry={handleRetry}
          >
            {error}
          </WarningBox>
        )}

        {!stats && !error && (
          <p role="status">Loading dashboard...</p>
        )}

        {stats && (
          <>
            <section className="admin-dashboard-section">
              <h2>Emergency guides</h2>

              <div className="admin-stats-grid">
                <StatCard
                  icon={BookOpen}
                  label="Total guides"
                  value={stats.totalGuides}
                />

                <StatCard
                  icon={CheckCircle}
                  label="Published"
                  value={stats.publishedGuides}
                />

                <StatCard
                  icon={FileText}
                  label="Drafts"
                  value={stats.draftGuides}
                />
              </div>
            </section>

            <section className="admin-dashboard-section">
              <h2>Kit checklist</h2>

              <div className="admin-stats-grid">
                <StatCard
                  icon={ClipboardText}
                  label="Total items"
                  value={stats.totalItems}
                />

                <StatCard
                  icon={CheckCircle}
                  label="Published"
                  value={stats.publishedItems}
                />

                <StatCard
                  icon={FileText}
                  label="Drafts"
                  value={stats.draftItems}
                />
              </div>
            </section>
          </>
        )}

        <section className="admin-dashboard-section">
          <h2>Manage content</h2>

          <div className="admin-dashboard-actions">
            <ActionCard
              icon={Plus}
              title="Add emergency"
              description="Create a new guide and emergency flow"
              to="/admin/guides/new"
            />

            <ActionCard
              icon={BookOpen}
              title="Manage guides"
              description="Edit and publish emergency content"
              to="/admin/guides"
            />

            <ActionCard
              icon={ClipboardText}
              title="Manage checklist"
              description="Manage emergency kit requirements"
              to="/admin/checklist"
            />
          </div>
        </section>

      </div>
    </AdminLayout>
  )
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="admin-stat-card">
      <Icon size={26} weight="duotone" />
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  )
}

function ActionCard({
  icon: Icon,
  title,
  description,
  to,
}) {
  return (
    <Link
      to={to}
      className="prepare-card admin-action-card"
    >
      <span className="admin-action-icon">
        <Icon size={28} weight="duotone" />
      </span>

      <div className="admin-action-text">
        <strong>{title}</strong>
        <p>{description}</p>
      </div>

      <CaretRight size={22} />
    </Link>
  )
}