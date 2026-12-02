import {
  Link,
  NavLink,
  useNavigate,
} from 'react-router-dom'

import {
  SquaresFour,
  BookOpen,
  ClipboardText,
  ArrowsLeftRight,
  SignOut,
  ShieldCheck,
  UserCircle
} from '@phosphor-icons/react'

import { useAuth } from '../../context/useAuth'

export default function AdminLayout({ children }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function signOut() {
    logout()
    navigate('/', { replace: true })
  }

  return (
    <div className="admin">
      <header className="admin-header">

        <div className="admin-brand">
          <ShieldCheck size={28} weight="duotone" />
          <span>SafeSteps Admin</span>
        </div>

        <div className="admin-header-actions">
          <span className="admin-header__who">
            {user.name}
          </span>

          <Link to="/" className="admin-mode-switch">
            <ArrowsLeftRight size={20} />
            <span>User Mode</span>
          </Link>

          <button
            type="button"
            className="admin-signout"
            onClick={signOut}
          >
            <SignOut size={20} />
            <span>Sign out</span>
          </button>
        </div>

      </header>

      <div className="admin-body">

        <nav
          className="admin-sidebar"
          aria-label="Admin navigation"
        >
          <NavLink to="/admin" end>
            <SquaresFour size={24} weight="duotone" />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/admin/guides">
            <BookOpen size={24} weight="duotone" />
            <span>Guides</span>
          </NavLink>

          <NavLink to="/admin/checklist">
            <ClipboardText size={24} weight="duotone" />
            <span>Checklist</span>
          </NavLink>

        <NavLink to="/admin/account">
          <UserCircle size={24} weight="duotone" />
          <span>Account</span>
        </NavLink>
        </nav>

        <main className="admin-main">
          {children}
        </main>

      </div>
    </div>
  )
}