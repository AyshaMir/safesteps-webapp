import { useState } from 'react'
import { ArrowLeft, ArrowClockwise } from '@phosphor-icons/react'
import StepIllustration from '../../emergency/StepIllustration'

export default function EmergencyPreview({ steps, onClose }) {
  const [currentStep, setCurrentStep] = useState(0)
  const [history, setHistory] = useState([])
  const [finished, setFinished] = useState(false)
  const [error, setError] = useState(null)

  const step = steps[currentStep]

  function goToStep(target) {
    if (target === null) {
      setFinished(true)
      return
    }

    if (
      !Number.isInteger(target) ||
      target < 0 ||
      target >= steps.length
    ) {
      setError('Invalid branching destination.')
      return
    }

    setHistory(previous => [...previous, currentStep])
    setCurrentStep(target)
    setError(null)
  }

  function handleNext() {
    goToStep(
      currentStep + 1 < steps.length
        ? currentStep + 1
        : null
    )
  }

  function handleBack() {
    setError(null)

    if (finished) {
      setFinished(false)
      return
    }

    if (history.length === 0) return

    setCurrentStep(history[history.length - 1])
    setHistory(previous => previous.slice(0, -1))
  }

  function restart() {
    setCurrentStep(0)
    setHistory([])
    setFinished(false)
    setError(null)
  }

  return (
    <section className="admin-emergency-preview">

      <header className="preview-header">
        <h2>Emergency Mode Preview</h2>

        <button
          type="button"
          className="text-btn"
          onClick={onClose}
        >
          Close
        </button>
      </header>

      <p className="muted">
        Preview only. Your changes have not been published.
      </p>

      <div className="preview-screen">

        <div className="preview-controls">
          <button
            type="button"
            className="back-button"
            onClick={handleBack}
            disabled={!finished && history.length === 0}
            aria-label="Previous step"
          >
            <ArrowLeft size={24} />
          </button>

          <button
            type="button"
            className="text-btn"
            onClick={restart}
            aria-label="Restart preview"
          >
            <ArrowClockwise size={24} />
          </button>
        </div>

        {finished ? (
          <div className="preview-content">
            <h1>What Now?</h1>

            <p>Emergency flow completed.</p>

            <button
              type="button"
              className="step-button primary"
              onClick={restart}
            >
              RESTART
            </button>
          </div>
        ) : !step ? (
          <p>No emergency steps to preview.</p>
        ) : (
          <>
            <div className="progress-dots">
              {steps.map((_, index) => (
                <span
                  key={index}
                  className={
                    index === currentStep ? 'active' : ''
                  }
                />
              ))}
            </div>

            <div className="preview-content">
              <p className="muted">
                Step {currentStep + 1} of {steps.length}
              </p>

              <StepIllustration src={step.image} />
              <h1>{step.text || 'Empty instruction'}</h1>

              {error && (
                <p role="alert" className="field__error">
                  {error}
                </p>
              )}

              {step.type === 'question' ? (
                <div className="step-actions question-actions">
                  <button
                    type="button"
                    className="step-button primary"
                    onClick={() => goToStep(step.yes)}
                  >
                    YES
                  </button>

                  <button
                    type="button"
                    className="step-button secondary"
                    onClick={() => goToStep(step.no)}
                  >
                    NO
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  className="step-button primary"
                  onClick={handleNext}
                >
                  NEXT
                </button>
              )}
            </div>
          </>
        )}

        <div className="preview-call-bar">
          Call 1122 — Preview only
        </div>

      </div>
    </section>
  )
}
