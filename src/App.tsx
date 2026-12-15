import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import './index.css'
import associates from './config/associates.json'
import content from './config/content.json'
import features from './config/features.json'
import founder from './config/founder.json'
import site from './config/site.json'
import theme from './config/theme.json'

const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`
const whatsappHref = (message = site.whatsappDefaultMessage) => `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`

function Icon({ name }: { name: 'arrow' | 'menu' | 'close' | 'phone' | 'mail' | 'pin' | 'whatsapp' }) {
  const paths = {
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    phone: <path d="M7.2 3.5 10 8 8.4 9.6a15 15 0 0 0 6 6L16 14l4.5 2.8v3.1c0 .7-.5 1.2-1.2 1.2C10.2 20.9 3.1 13.8 2.9 4.7c0-.7.5-1.2 1.2-1.2z" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    whatsapp: <><path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.6A8.5 8.5 0 1 1 20.5 11.5Z" /><path d="M8.2 7.5c.3-.5.6-.5.9-.5l.7 1.7c.1.3 0 .5-.2.7l-.5.6c.8 1.5 1.9 2.6 3.4 3.3l.6-.7c.2-.2.4-.3.7-.2l1.8.8c.5.2.5.7.2 1.3-.4.7-1.3 1.3-2.2 1.3-3 0-6.7-3.6-6.7-6.5 0-1.1.6-1.8 1.3-2.2Z" /></>,
  }
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null)

  const closeMenu = (returnFocus = false) => {
    setMenuOpen(false)
    if (returnFocus) requestAnimationFrame(() => menuButtonRef.current?.focus())
  }

  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    requestAnimationFrame(() => firstMenuLinkRef.current?.focus())
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu(true)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const heroStyle = {
    '--hero-bg': theme.heroBackgroundColor,
    '--hero-text': theme.heroTextColor,
    '--hero-accent': theme.heroAccentColor,
    '--hero-min-height': theme.heroMinimumHeight,
    '--desktop-portrait-width': theme.desktopPortraitWidth,
    '--mobile-portrait-height': theme.mobilePortraitMaxHeight,
    '--desktop-content-align': theme.desktopContentAlignment,
    '--mobile-content-align': theme.mobileContentAlignment,
    '--hero-scale': theme.heroTypographyScale,
    '--hero-bg-image': theme.heroBackgroundImage ? `url(${asset(theme.heroBackgroundImage)})` : 'none',
    '--hero-overlay': theme.heroBackgroundOverlay || 'none',
    '--portrait-align': theme.portraitAlignment,
    '--desktop-image-position': founder.desktopImagePosition,
    '--mobile-image-position': founder.mobileImagePosition,
  } as CSSProperties

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  const scrollTo = (id: string) => `${import.meta.env.BASE_URL}#${id}`

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className={`site-header ${features.enableStickyNavigation ? 'is-sticky' : ''}`}>
        <div className="header-inner">
          <a className="brand" href={scrollTo('home')} aria-label={`${site.businessName} home`}>
            <span className="brand-mark" aria-hidden="true"><span>A&Co.</span></span>
            <span className="brand-copy"><strong>{site.shortName}</strong><small>Attorneys & Solicitors</small></span>
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {site.navigation.map(item => <a key={item.target} href={scrollTo(item.target)}>{item.label}</a>)}
          </nav>
          <a className="header-cta" href={scrollTo('contact')}>Let’s talk <Icon name="arrow" /></a>
          <button ref={menuButtonRef} className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(open => !open)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
        </div>
        <div className={`mobile-nav-layer ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
          <button className="nav-backdrop" aria-label="Close navigation" tabIndex={menuOpen ? 0 : -1} onClick={() => closeMenu(true)} />
          <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
            <p>Navigate</p>
            {site.navigation.map((item, index) => <a ref={index === 0 ? firstMenuLinkRef : undefined} tabIndex={menuOpen ? 0 : -1} key={item.target} href={scrollTo(item.target)} onClick={() => closeMenu()}>{item.label}</a>)}
            <a className="mobile-consult" tabIndex={menuOpen ? 0 : -1} href={scrollTo('contact')} onClick={() => closeMenu()}>Book a consultation</a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section id="home" className="hero" style={heroStyle}>
          <div className="hero-pattern" aria-hidden="true" />
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow"><span />{site.hero.eyebrow}</p>
              <h1>{site.hero.headline}</h1>
              <p className="hero-intro">{site.hero.introduction}</p>
              <div className="hero-actions"><a className="button button-primary" href={scrollTo(site.hero.primaryTarget)}>{site.hero.primaryLabel}<Icon name="arrow" /></a>{features.showSecondaryHeroButton && <a className="button button-secondary" href={scrollTo(site.hero.secondaryTarget)}>{site.hero.secondaryLabel}</a>}</div>
              <div className="hero-trust"><span>Strategic</span><span>Commercially minded</span><span>Client focused</span></div>
            </div>
            {features.showFounderPortrait && founder.portraitVisible && <div className="founder-portrait-column">
              <div className="portrait-frame"><img src={asset(founder.portraitImagePath)} onError={event => { const image = event.currentTarget; if (!image.src.endsWith(founder.placeholderImagePath)) image.src = asset(founder.placeholderImagePath) }} alt={founder.portraitAlt} width="720" height="900" loading="eager" fetchPriority="high" style={{ objectPosition: founder.imageFocalPoint, transform: `scale(${founder.imageScale})` }} />{(features.showFounderName || features.showFounderTitle) && (founder.nameVisible || founder.titleVisible) && <div className="portrait-caption">{features.showFounderName && founder.nameVisible && <strong>{founder.fullName}</strong>}{features.showFounderTitle && founder.titleVisible && <span>{founder.position} · {founder.professionalTitle}</span>}</div>}</div>
            </div>}
          </div>
          <a className="scroll-cue" href={scrollTo('expertise')} aria-label="Scroll to expertise"><span />Scroll to explore</a>
        </section>

        {features.showPracticeAreas && <section id="expertise" className="section expertise-section"><div className="section-inner"><div className="section-heading"><div><p className="eyebrow dark"><span />Our expertise</p><h2>Clarity in complex matters.</h2></div><p>We focus on the issues that shape organisations and lives, bringing depth where it matters and plain language throughout.</p></div><div className="practice-grid">{content.practiceAreas.map(area => <article className="practice-card" key={area.title}><div><h3>{area.title}</h3><p>{area.description}</p></div><a href={scrollTo('contact')} aria-label={`Discuss ${area.title}`}>Discuss a matter <Icon name="arrow" /></a></article>)}</div></div></section>}
        <section className="principles-band" aria-label="Firm at a glance"><div>{content.principles.map(item => <div className="principle" key={item.metric}><strong>{item.metric}</strong><span>{item.label}</span></div>)}</div></section>

        {features.showPeople && <section id="people" className="section people-section"><div className="section-inner"><div className="section-heading"><div><p className="eyebrow dark"><span />Our people</p><h2>Experienced judgment. Human perspective.</h2><p className="people-caption">Senior attention, direct communication and a team assembled around the realities of your matter.</p></div></div><div className="people-grid">{associates.map(person => person.founderReference ? <article className="person-card founder-card" key={person.id}><div className="person-image founder-thumb"><img src={asset(person.imagePath || founder.portraitImagePath)} width="720" height="900" loading="lazy" alt={person.imageAlt || founder.portraitAlt} onError={event => { event.currentTarget.src = asset(founder.placeholderImagePath) }} /></div><div className="person-info"><span>{founder.position}</span><h3>{founder.fullName}</h3><p>{founder.professionalTitle}</p></div></article> : <article className="person-card" key={person.id}><div className="person-image associate-image" aria-hidden={!person.imagePath}>{person.imagePath ? <img src={asset(person.imagePath)} alt={person.imageAlt} width="600" height="750" loading="lazy" /> : <><span>{person.initials}</span><i /></>}</div><div className="person-info"><span>{person.title}</span><h3>{person.name}</h3><p>{person.qualification}</p></div></article>)}</div></div></section>}

        {features.showInsights && <section id="insights" className="section insights-section"><div className="section-inner"><div className="section-heading"><div><p className="eyebrow dark"><span />Perspectives</p><h2>Ideas for what comes next.</h2></div><a className="text-link" href={scrollTo('contact')}>Speak with our team <Icon name="arrow" /></a></div><div className="insight-grid">{content.insights.map((insight, index) => <article className="insight-card" key={insight.title}><div className={`insight-art art-${index}`} aria-hidden="true" /><div className="insight-copy"><p>{insight.category} <span>·</span> {insight.date}</p><h3>{insight.title}</h3><span>{insight.summary}</span><a href={scrollTo('contact')} aria-label={`Enquire about ${insight.title}`}>Read more <Icon name="arrow" /></a></div></article>)}</div></div></section>}

        {features.showFaq && <section className="section faq-section"><div className="section-inner faq-layout"><div><p className="eyebrow dark"><span />Before we meet</p><h2>Common questions, clear answers.</h2><p>Can’t find what you need? Reach out and our team will respond during business hours.</p><a className="text-link" href={scrollTo('contact')}>Ask us directly <Icon name="arrow" /></a></div><div className="faq-list">{content.faqs.map((faq, index) => <details key={faq.question} open={index === 0}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></div></section>}

        {features.showContact && <section id="contact" className="contact-section"><div className="section-inner contact-layout"><div className="contact-copy"><p className="eyebrow"><span />Start a conversation</p><h2>Your next step deserves the right counsel.</h2><p>Tell us a little about what you’re facing. We’ll listen first, then help you understand the best way forward.</p><div className="contact-details"><a href={telHref(site.phone)}><Icon name="phone" /><span><small>Call us</small>{site.phone}</span></a><a href={`mailto:${site.email}`}><Icon name="mail" /><span><small>Email us</small>{site.email}</span></a><a href={whatsappHref()} target="_blank" rel="noreferrer"><Icon name="whatsapp" /><span><small>WhatsApp</small>Message the firm</span></a><div><Icon name="pin" /><span><small>Visit</small>{site.address}</span></div></div><p className="office-hours">{site.officeHours} · {site.location}</p></div><form className="contact-form" onSubmit={handleSubmit}><div className="form-row"><label>Full name<input name="name" autoComplete="name" required placeholder="Your full name" /></label><label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label></div><div className="form-row"><label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="+234" /></label><label>Area of interest<select name="area" defaultValue=""><option value="" disabled>Select an area</option>{content.practiceAreas.map(area => <option key={area.title}>{area.title}</option>)}</select></label></div><label>How can we help?<textarea name="message" rows={4} required placeholder="A brief, non-sensitive overview of your matter" /></label><label className="consent"><input type="checkbox" required /><span>I understand that submitting this form does not create an attorney-client relationship.</span></label><button className="button button-primary" type="submit">Request a consultation <Icon name="arrow" /></button><p className={`form-status ${submitted ? 'is-visible' : ''}`} role="status">Thank you. This demo form has validated your enquiry; connect it to a secure endpoint before publication.</p></form></div></section>}
      </main>
      <footer><div className="footer-inner"><a className="brand footer-brand" href={scrollTo('home')}><span className="brand-mark"><span>A&Co.</span></span><span className="brand-copy"><strong>{site.shortName}</strong><small>Attorneys & Solicitors</small></span></a><p>{site.tagline}</p><div><a href={`mailto:${site.email}`}>Email</a><a href={founder.linkedinUrl}>LinkedIn</a><span>© {new Date().getFullYear()} {site.businessName}</span></div></div></footer>
      {features.enableMobileWhatsappButton && <a className="floating-whatsapp" href={whatsappHref()} target="_blank" rel="noreferrer" aria-label="Chat with the firm on WhatsApp"><Icon name="whatsapp" /><span>WhatsApp</span></a>}
    </div>
  )
}

export default App
