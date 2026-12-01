export default function PageHero({ kicker, title, description, children, tone = 'leaf' }) {
  return (
    <section className={`page-hero page-hero--${tone}`}>
      <div className="page-hero-blob" aria-hidden="true" />
      <div className="container page-hero-inner">
        <div>
          {kicker && <p className="eyebrow">{kicker}</p>}
          <h1>{title}</h1>
          {description && <p className="lead">{description}</p>}
          {children && <div className="page-hero-actions">{children}</div>}
        </div>
      </div>
    </section>
  )
}
