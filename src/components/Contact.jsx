export default function Contact() {
  return (
    <section id="contact" className="chapter chapter--contact">
      <div className="contact__atmosphere" />
      <div className="contact__content">
        <p className="contact__closing-line">
          For the dreamers and loners.
        </p>
        <div className="contact__links">
          <a href="mailto:yishen@doubleexposure.xyz" className="contact__link">
            <span className="contact__label">Director</span>
            <span className="contact__email">yishen@doubleexposure.xyz</span>
          </a>
          <a href="mailto:production@doubleexposure.xyz" className="contact__link">
            <span className="contact__label">Production</span>
            <span className="contact__email">production@doubleexposure.xyz</span>
          </a>
        </div>
        <p className="contact__fade">Double Exposure</p>
      </div>
    </section>
  )
}
