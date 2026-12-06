const bundledIllustration = /^\/images\/emergency\/[a-z0-9]+(?:-[a-z0-9]+)*\.webp$/

export default function StepIllustration({ src }) {
  if (typeof src !== 'string' || !bundledIllustration.test(src)) return null

  return (
    <img
      key={src}
      className="emergency-step-image"
      src={src}
      alt=""
      onError={(event) => {
        event.currentTarget.hidden = true
      }}
    />
  )
}
