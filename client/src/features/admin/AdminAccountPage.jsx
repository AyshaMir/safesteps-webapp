import { ShieldCheck } from '@phosphor-icons/react'

import AdminLayout from './AdminLayout'
import { useAuth } from '../../context/useAuth'

import {
  DetailsForm,
  PasswordForm,
} from '../auth/ProfilePage'

export default function AdminAccountPage() {
  const { user } = useAuth()

  return (
    <AdminLayout>
      <div className="admin-page admin-account">

        <header className="prepare-heading">
          <h2>Account Settings</h2>
          <p>Manage your administrator account.</p>
        </header>

        <div className="profile__head">
          <span className="profile__avatar">
            {user.name.trim().charAt(0).toUpperCase()}
          </span>

          <div>
            <h1 className="h1">{user.name}</h1>
            <p className="muted">{user.email}</p>

            <span className="admin-role-badge">
              <ShieldCheck size={18} weight="fill" />
              Administrator
            </span>
          </div>
        </div>

        <DetailsForm />
        <PasswordForm />

      </div>
    </AdminLayout>
  )
}