import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { useAuth } from './context/useAuth'
import { useEffect } from 'react'
import { prefetchGuides } from './pwa/prefetchGuides'

// Person 1
import Home from './Home'
import EmergencyPicker from './features/emergency/EmergencyPicker'
import EmergencySteps from './features/emergency/EmergencySteps'
import WhatNow from './features/emergency/WhatNow'
import PrepareHome from './features/prepare/PrepareHome'
import PrepareIntro from './features/prepare/PrepareIntro'
import EmergencyPlan from './features/prepare/EmergencyPlan'
import KitChecklist from './features/prepare/KitChecklist'
import EmergencyContacts from './features/prepare/EmergencyContacts'

// Person 2
import LearnPage from './features/learn/LearnPage'
import GuidePage from './features/learn/GuidePage'
import AdminGuidesPage from './features/admin/guides/AdminGuidesPage'
import GuideEditorPage from './features/admin/guides/GuideEditorPage'

// Person 3
import LoginPage from './features/auth/LoginPage'
import SignupPage from './features/auth/SignupPage'
import ProfilePage from './features/auth/ProfilePage'
import ProtectedRoute from './features/auth/ProtectedRoute'
import AdminRoute from './features/auth/AdminRoute'
import AdminLayout from './features/admin/AdminLayout'
import AdminDashboard from './features/admin/AdminDashboard'
import AdminAccountPage from './features/admin/AdminAccountPage'
import AdminChecklistPage from './features/admin/checklist/AdminChecklistPage'

// Shared components
import PlaceholderPage from './components/PlaceholderPage'
import LoadingPage from './components/LoadingPage'

function PrepareAccess({ children }) {
  const { user, ready } = useAuth()

  if (!ready) return <LoadingPage />

  return user ? children : <PrepareIntro />
}

function AppRoutes() {
  return (
    <Routes>

      {/* Person 1 — Home and Emergency Mode */}

      <Route path="/" element={<Home />} />

      <Route
        path="/emergency"
        element={<EmergencyPicker />}
      />

      <Route
        path="/emergency/:slug"
        element={<EmergencySteps />}
      />

      <Route
        path="/emergency/:slug/done"
        element={<WhatNow />}
      />

      {/* Person 1 — Prepare */}

      <Route
        path="/prepare"
        element={
          <PrepareAccess>
            <PrepareHome />
          </PrepareAccess>
        }
      />

      <Route
        path="/prepare/plan"
        element={
          <PrepareAccess>
            <EmergencyPlan />
          </PrepareAccess>
        }
      />

      <Route
        path="/prepare/checklist"
        element={
          <PrepareAccess>
            <KitChecklist />
          </PrepareAccess>
        }
      />

      <Route
        path="/prepare/contacts"
        element={
          <PrepareAccess>
            <EmergencyContacts />
          </PrepareAccess>
        }
      />

      {/* Person 2 — Learn and Guides */}

      <Route
        path="/learn"
        element={<LearnPage />}
      />

      <Route
        path="/guides/:slug"
        element={<GuidePage />}
      />

      {/* Person 3 — Authentication */}

      <Route path="/login" element={<LoginPage />} />

      <Route path="/signup" element={<SignupPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/profile" element={<ProfilePage />} />
      </Route>

      {/* Admin access */}

      <Route path="/admin" element={<AdminRoute />}>

        <Route
          index
          element={<AdminDashboard />}
        />

        <Route
          path="guides"
          element={<AdminGuidesPage />}
        />

        <Route
          path="guides/new"
          element={<GuideEditorPage />}
        />

        <Route
          path="guides/:id/edit"
          element={<GuideEditorPage />}
        />

        <Route
          path="checklist"
          element={<AdminChecklistPage />}
        />

        <Route
          path="account"
          element={<AdminAccountPage />}
        />

        <Route
          path="*"
          element={
            <AdminLayout>
              <p>Page not found.</p>
            </AdminLayout>
          }
        />

      </Route>

      {/* Unknown routes */}

      <Route
        path="*"
        element={
          <PlaceholderPage title="Page not found" owner="nobody" />
        }
      />

    </Routes>
  )
}

function App() {
  useEffect(() => {
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(() => prefetchGuides())

      return () => window.cancelIdleCallback(id)
    }

    const timer = setTimeout(() => prefetchGuides(), 2000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}


export default App