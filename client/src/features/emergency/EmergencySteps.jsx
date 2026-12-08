import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Call1122Bar from '../../components/Call1122Bar'
import { ArrowLeft, House } from '@phosphor-icons/react'
import { getGuide } from '../learn/guidesApi'
import StepIllustration from './StepIllustration'

function EmergencySteps() {
  const { slug } = useParams()

  return <EmergencyFlow key={slug} slug={slug} />
}

function EmergencyFlow({ slug }) {
  const navigate = useNavigate()

  const [steps, setSteps] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [retry, setRetry] = useState(0)

  const [currentStep, setCurrentStep] = useState(0)
  const [history, setHistory] = useState([])

  useEffect(() => {
    let cancelled = false

    getGuide(slug)
      .then((data) => {
        if (cancelled) return

        const guideSteps = data.guide?.emergencySteps

        if (!Array.isArray(guideSteps) || !guideSteps.length) {
          setError(true)
          return
        }

        setSteps(guideSteps)
        setError(false)
      })
      .catch(() => {
        if (!cancelled) setError(true)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [slug, retry])

  function handleRetry() {
    setLoading(true)
    setError(false)
    setRetry((previous) => previous + 1)
  }

  function goToStep(nextStep) {
    if (nextStep === null) {
      navigate(`/emergency/${slug}/done`)
      return
    }

    if (
      !Number.isInteger(nextStep) ||
      nextStep < 0 ||
      nextStep >= steps.length
    ) {
      setError(true)
      return
    }

    setHistory((previous) => [...previous, currentStep])
    setCurrentStep(nextStep)
  }

  function handleNext() {
    const nextStep = currentStep + 1

    if (nextStep >= steps.length) {
      navigate(`/emergency/${slug}/done`)
      return
    }

    goToStep(nextStep)
  }

  function handleBack() {
    if (history.length === 0) {
      navigate('/emergency')
      return
    }

    const previousStep = history[history.length - 1]

    setHistory((previous) => previous.slice(0, -1))
    setCurrentStep(previousStep)
  }

  const step = steps[currentStep]

  return (
    <div className="panic-page emergency-step-page">
      <header className="panic-header">
        <button
          className="back-button"
          type="button"
          aria-label="Go back"
          onClick={handleBack}
        >
          <ArrowLeft size={26} weight="bold" />
        </button>

        {!loading && !error && (
          <span className="emergency-step-counter">
            Step {history.length + 1}
          </span>
        )}
        <button
          className="back-button emergency-home-button"
          type="button"
          aria-label="Go to home"
          onClick={() => navigate('/', { replace: true })}
        >
          <House size={26} weight="bold" />
        </button>
      </header>

      <main key={currentStep} className="step-content">
        {loading ? (
          <p role="status">Loading emergency guidance...</p>
        ) : error || !step ? (
          <>
            <h1>Emergency guidance unavailable</h1>

            <p>
              If you need urgent help, call 1122.
            </p>

            <div className="step-actions">
              <button
                className="step-button primary"
                onClick={handleRetry}
              >
                RETRY
              </button>

              <button
                className="step-button secondary"
                onClick={() => navigate('/emergency')}
              >
                BACK
              </button>
            </div>
          </>
        ) : (
          <>
            <StepIllustration src={step.image} />

            <h1>{step.text}</h1>

            {step.type === 'question' ? (
              <div className="step-actions question-actions">
                <button
                  className="step-button primary"
                  onClick={() => goToStep(step.yes)}
                >
                  YES
                </button>

                <button
                  className="step-button secondary"
                  onClick={() => goToStep(step.no)}
                >
                  NO
                </button>
              </div>
            ) : (
              <div className="step-actions">
                <button
                  className="step-button primary"
                  onClick={handleNext}
                >
                  NEXT
                </button>
              </div>
            )}
          </>
        )}
      </main>

      <Call1122Bar />
    </div>
  )
}

export default EmergencySteps
