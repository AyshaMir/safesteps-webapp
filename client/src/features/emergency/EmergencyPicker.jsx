import { useEffect, useState } from 'react'

import {
  ArrowLeft,
  HouseLine,
  Fire,
  CloudRain,
  Sun,
  Heartbeat,
  Warning,
} from '@phosphor-icons/react'

import { useNavigate } from 'react-router-dom'
import Call1122Bar from '../../components/Call1122Bar'
import WarningBox from '../../components/WarningBox'

import {
  ChokingArt,
  BleedingArt,
  BurnArt,
  FaintingArt,
} from '../../components/guideArt'

import { getGuides } from '../learn/guidesApi'

const EMERGENCY_ICONS = {
  choking: ChokingArt,
  'severe-bleeding': BleedingArt,
  burns: BurnArt,
  fainting: FaintingArt,
  earthquake: HouseLine,
  fire: Fire,
  'heavy-rainfall': CloudRain,
  heatwave: Sun,
}

function EmergencyPicker() {
  const navigate = useNavigate()

  const [guides, setGuides] = useState(null)
  const [error, setError] = useState(false)
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    let cancelled = false

    getGuides()
      .then(data => {
        if (!cancelled) {
          setGuides(data.guides)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError(true)
        }
      })

    return () => {
      cancelled = true
    }
  }, [retry])

  function handleRetry() {
    setError(false)
    setGuides(null)
    setRetry(previous => previous + 1)
  }

  const emergencies = (guides ?? [])
    .filter(guide =>
      Array.isArray(guide.emergencySteps) &&
      guide.emergencySteps.length > 0
    )
    .map(guide => ({
      label: guide.pickerLabel || guide.title,
      slug: guide.slug,
      icon:
        EMERGENCY_ICONS[guide.slug] ??
        (guide.category === 'medical'
          ? Heartbeat
          : Warning),
      type:
        guide.category === 'medical'
          ? 'medical'
          : 'disaster',
    }))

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

        {error ? (
          <WarningBox
            title="Emergency guidance unavailable"
            onRetry={handleRetry}
          >
            If you need urgent help, call 1122.
          </WarningBox>
        ) : !guides ? (
          <p role="status">
            Loading emergencies...
          </p>
        ) : emergencies.length === 0 ? (
          <p>
            No emergency guides are currently available.
            If you need urgent help, call 1122.
          </p>
        ) : (
          <>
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
          </>
        )}
      </main>

      <Call1122Bar />

    </div>
  )
}

function EmergencySection({ title, items, navigate }) {
  if (items.length === 0) return null

  return (
    <section className="emergency-section">
      <h2>{title}</h2>

      <div className="emergency-grid">
        {items.map(item => (
          <button
            key={item.slug}
            type="button"
            className={`emergency-tile ${item.type}`}
            onClick={() =>
              navigate(`/emergency/${item.slug}`)
            }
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