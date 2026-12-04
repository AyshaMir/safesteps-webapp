
import { useEffect, useState } from 'react'

import {
  ArrowLeft,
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
  EarthquakeArt,
  FireArt,
  HeavyRainfallArt,
  HeatwaveArt,
} from '../../components/guideArt'

import { getGuides } from '../learn/guidesApi'
import { HIDDEN_FROM_LEARN } from '../learn/guideVariants'

const EMERGENCY_ICONS = {
  choking: ChokingArt,
  'severe-bleeding': BleedingArt,
  burns: BurnArt,
  fainting: FaintingArt,
  earthquake: EarthquakeArt,
  fire: FireArt,
  'heavy-rainfall': HeavyRainfallArt,
  heatwave: HeatwaveArt,
}

function EmergencyPicker() {
  const navigate = useNavigate()

  const [guides, setGuides] = useState(null)
  const [error, setError] = useState(false)
  const [retry, setRetry] = useState(0)
  const [showChokingAge, setShowChokingAge] = useState(false)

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

  function selectEmergency(slug) {
    if (slug === 'choking') {
      setShowChokingAge(true)
      return
    }

    navigate(`/emergency/${slug}`)
  }

  const emergencies = (guides ?? [])
    .filter(guide => !HIDDEN_FROM_LEARN.has(guide.slug))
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

  // Choking age selection
  if (showChokingAge) {
    const availableVariants = (guides ?? []).filter(
      guide =>
        ['choking', 'choking-baby'].includes(guide.slug) &&
        guide.emergencySteps?.length > 0
    )

    return (
      <div className="panic-page emergency-picker-page">
        <header className="panic-header">
          <button
            type="button"
            className="back-button"
            aria-label="Back to emergencies"
            onClick={() => setShowChokingAge(false)}
          >
            <ArrowLeft size={26} weight="bold" />
          </button>
        </header>

        <main className="picker-content">
          <h1>Who is choking?</h1>

          <p className="choking-age-caption">
            Choose the correct age group.
            First-aid instructions are different for babies.
          </p>

          <div className="choking-age-options">
            {['choking', 'choking-baby'].map(slug => {
              const available = availableVariants.some(
                guide => guide.slug === slug
              )

              return (
                <button
                  key={slug}
                  type="button"
                  className="choking-age-button"
                  disabled={!available}
                  onClick={() =>
                    navigate(`/emergency/${slug}`)
                  }
                >
                  {slug === 'choking'
                    ? 'Adult or child (1 year and older)'
                    : 'Baby (under 1 year)'}

                  {!available && ' — Guide unavailable'}
                </button>
              )
            })}
          </div>
        </main>

        <Call1122Bar />
      </div>
    )
  }

  // Main emergency picker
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
              onSelect={selectEmergency}
            />

            <EmergencySection
              title="DISASTERS"
              items={disasters}
              onSelect={selectEmergency}
            />
          </>
        )}
      </main>

      <Call1122Bar />

    </div>
  )
}

function EmergencySection({ title, items, onSelect }) {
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
            onClick={() => onSelect(item.slug)}
          >
            <span className="emergency-icon">
              <item.icon size={40} />
            </span>

            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

export default EmergencyPicker
