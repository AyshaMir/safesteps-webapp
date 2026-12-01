import {
  ArrowLeft,
  HouseLine,
  Fire,
  CloudRain,
  Sun,
} from '@phosphor-icons/react'

import { useNavigate } from 'react-router-dom'
import Call1122Bar from '../../components/Call1122Bar'

import {
  ChokingArt,
  BleedingArt,
  BurnArt,
  FaintingArt,
} from '../../components/guideArt'

const emergencies = [
  {
    label: 'Choking',
    slug: 'choking',
    icon: ChokingArt,
    type: 'medical',
  },
  {
    label: 'Bad bleeding',
    slug: 'severe-bleeding',
    icon: BleedingArt,
    type: 'medical',
  },
  {
    label: 'A burn',
    slug: 'burns',
    icon: BurnArt,
    type: 'medical',
  },
  {
    label: 'Someone fainted',
    slug: 'fainting',
    icon: FaintingArt,
    type: 'medical',
  },
  {
    label: 'Earthquake',
    slug: 'earthquake',
    icon: HouseLine,
    type: 'disaster',
  },
  {
    label: 'Fire',
    slug: 'fire',
    icon: Fire,
    type: 'disaster',
  },
  {
    label: 'Heavy rain / flood',
    slug: 'heavy-rainfall',
    icon: CloudRain,
    type: 'disaster',
  },
  {
    label: 'Extreme heat',
    slug: 'heatwave',
    icon: Sun,
    type: 'disaster',
  },
]

function EmergencyPicker() {
  const navigate = useNavigate()

  const medical = emergencies.filter(
    item => item.type === 'medical'
  )

  const disasters = emergencies.filter(
    item => item.type === 'disaster'
  )

  return (
    <div className="panic-page emergency-picker-page">

      <header className="panic-header">
        <button
          className="back-button"
          type="button"
          aria-label="Back to Home"
          onClick={() => navigate('/')}
        >
          <ArrowLeft size={26} weight="bold" />
        </button>
      </header>

      <main className="picker-content">
        <h1>What is happening?</h1>

        <EmergencySection
          title="MEDICAL EMERGENCIES"
          items={medical}
          navigate={navigate}
        />

        <EmergencySection
          title="DISASTERS"
          items={disasters}
          navigate={navigate}
        />
      </main>

      <Call1122Bar />

    </div>
  )
}

function EmergencySection({ title, items, navigate }) {
  return (
    <section className="emergency-section">
      <h2>{title}</h2>

      <div className="emergency-grid">
        {items.map(item => (
          <button
            key={item.slug}
            type="button"
            className={`emergency-tile ${item.type}`}
            onClick={() => navigate(`/emergency/${item.slug}`)}
          >
            <span className="emergency-icon">
              {item.type === 'medical' ? (
                <item.icon size={40} />
              ) : (
                <item.icon size={32} weight="duotone" />
              )}
            </span>

            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

export default EmergencyPicker