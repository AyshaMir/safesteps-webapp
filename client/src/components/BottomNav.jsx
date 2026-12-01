import { NavLink, useLocation } from 'react-router-dom'
import {
  House,
  BookOpen,
  ShieldCheck,
} from '@phosphor-icons/react'

function BottomNav() {
  const { pathname } = useLocation()
  const isGuidePage = pathname.startsWith('/guides/')

  return (
    <nav className="bottom-nav">
      <NavLink to="/" end>
        <House size={26} weight="duotone" />
        <span>Home</span>
      </NavLink>

      <NavLink
        to="/learn"
        className={({ isActive }) =>
          isActive || isGuidePage ? 'active' : ''
        }
      >
        <BookOpen size={26} weight="duotone" />
        <span>Learn</span>
      </NavLink>

      <NavLink to="/prepare">
        <ShieldCheck size={26} weight="duotone" />
        <span>Prepare</span>
      </NavLink>
    </nav>
  )
}

export default BottomNav