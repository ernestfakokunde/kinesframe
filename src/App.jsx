import { useEffect, useState } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ExternalLink, Menu, MessageCircle, Volume2, X } from 'lucide-react'
import { offers, processSteps, uploadedVideos, webProjects } from './data'
import animatedLogo from './assets/kineframes-logo-animated.svg'
import brandLogo from './assets/kineframes-logo.svg'
import animatedWhiteLogo from './assets/kineframes-logo-white-animated.svg'

const enter = {
  hidden: { opacity: 0, y: 30, scale: .985, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transition: { duration: .72, ease: [.2, .75, .2, 1] } },
}

function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  return <motion.div className={className} variants={enter} initial="hidden" whileInView="show" viewport={{ once: true, amount: .15 }} transition={reduce ? { duration: 0, delay: 0 } : { delay }}>{children}</motion.div>
}

function Header() {
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  const links = [['Home', '/'], ['Work', '/work'], ['Services', '/#services'], ['About', '/#about']]
  return <motion.header initial={reduce ? false : { y: -18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: reduce ? 0 : .6, ease: [.2, .75, .2, 1] }} className="relative z-20 border-b border-black/[.06] bg-[#fffdfc]/85 backdrop-blur-md">
    <div className="page-wrap flex h-[76px] items-center justify-between">
      <Link to="/" aria-label="Kineframes Studio home" className="inline-flex items-center rounded-md transition-transform duration-300 hover:scale-[1.03]"><img src={animatedLogo} alt="Kineframes Studio" className="block h-[46px] w-[176px] object-contain" /></Link>
      <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">{links.map(([label, to]) => <NavLink key={label} to={to} className="nav-link">{label}</NavLink>)}</nav>
      <Link to="/start" className="pill hidden px-[17px] py-[11px] sm:inline-flex">Start a project <ArrowUpRight size={15}/></Link>
      <button className="grid size-10 place-items-center rounded-full border border-black/10 md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={18}/> : <Menu size={18}/>}</button>
    </div>
    {open && <nav aria-label="Mobile navigation" className="page-wrap grid gap-1 pb-4 md:hidden">{links.map(([label, to]) => <Link onClick={() => setOpen(false)} key={label} to={to} className="rounded-xl px-3 py-3 text-sm hover:bg-black/5">{label}</Link>)}<Link onClick={() => setOpen(false)} to="/start" className="rounded-xl bg-[#1f1f24] px-3 py-3 text-sm text-white">Start a project →</Link></nav>}
  </motion.header>
}

function Footer() {
  const phone = import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, '')
  return <Reveal><footer className="border-t border-black/[.08] py-8"><div className="page-wrap flex flex-col justify-between gap-4 text-xs text-[#77747a] sm:flex-row sm:items-center"><Link to="/" aria-label="Kineframes Studio home" className="inline-flex w-fit items-center rounded-md"><img src={brandLogo} alt="Kineframes Studio" className="block h-10 w-[152px] object-contain" /></Link><span>We make your product easy to understand.</span>{phone ? <a className="inline-flex items-center gap-2 text-[#1f1f24] transition-colors hover:text-[#ff4d5e]" href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer"><MessageCircle size={14}/> Chat on WhatsApp</a> : <span className="inline-flex items-center gap-2" title="Set VITE_WHATSAPP_NUMBER in .env"><MessageCircle size={14}/> WhatsApp number needed</span>}<span>© {new Date().getFullYear()} Kineframes Studio</span></div></footer></Reveal>
}

function PortfolioGrid() {
  return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {webProjects.map((project, index) => <Reveal key={project.title} delay={index * .05}>
      <motion.article whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }} className="h-full overflow-hidden rounded-[20px] border border-black/[.06] bg-white p-2 shadow-[0_8px_30px_rgba(31,31,36,.04)]">
        <a href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title} website`} className="project-preview group relative block aspect-video rounded-[14px] bg-[#ececed]">
          <img src={project.image} alt={project.imageAlt} loading="lazy" className="h-full w-full object-cover object-top"/>
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-[11px] font-semibold text-[#1f1f24] shadow-md transition-transform group-hover:-translate-y-0.5">Visit website <ExternalLink size={13}/></span>
        </a>
        <div className="px-3 pb-3 pt-4"><p className="text-[10px] font-medium uppercase tracking-[.12em] text-[#99959a]">{project.category} / {String(index + 1).padStart(2, '0')}</p><h3 className="mt-1 text-[16px] font-semibold tracking-[-.03em]">{project.title}</h3><p className="mt-2 text-sm leading-relaxed text-[#77747a]">{project.description}</p></div>
      </motion.article>
    </Reveal>)}
    {uploadedVideos.map((video, index) => <Reveal key={video.src} delay={(index + webProjects.length) * .04}>
      <motion.article whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }} className="h-full overflow-hidden rounded-[20px] border border-black/[.06] bg-white p-2 shadow-[0_8px_30px_rgba(31,31,36,.04)]">
        <video className="aspect-video w-full rounded-[14px] bg-[#1f1f24] object-cover" src={video.src} controls playsInline preload="metadata" aria-label={`${video.title}, with audio controls`}/>
        <div className="flex items-center justify-between gap-3 px-2 pb-2 pt-3">
          <div><p className="text-[10px] font-medium uppercase tracking-[.12em] text-[#99959a]">Motion / {String(index + 1).padStart(2, '0')}</p><h3 className="mt-1 text-[15px] font-semibold tracking-[-.03em]">{video.title}</h3></div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#f4f1f0] px-2.5 py-1.5 text-[10px] font-medium text-[#65636a]"><Volume2 size={12}/> Sound</span>
        </div>
      </motion.article>
    </Reveal>)}
  </div>
}
function Home() {
  const reduce = useReducedMotion()
  return <>
    <section className="hero-spray relative overflow-hidden"><motion.div aria-hidden="true" className="pointer-events-none absolute -right-20 top-24 size-72 rounded-full bg-[#ffd3e4]/70 blur-[90px]" animate={reduce ? {} : { x: [0, -35, 0], y: [0, 28, 0], scale: [1, 1.13, 1] }} transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}/>
      <div className="page-wrap relative py-7 md:py-10">
        <div className="relative grid min-h-[540px] items-center gap-8 overflow-hidden rounded-[28px] border border-[#1f1f24]/[.05] bg-[#fff0f5] px-6 py-10 sm:px-10 md:grid-cols-[1.1fr_.9fr] md:gap-4 md:rounded-[36px] md:px-14 md:py-14 lg:px-[72px]"><div className="pointer-events-none absolute -right-20 -top-36 size-[420px] rounded-full bg-[#ffd3e4]/80 blur-[80px]"/><div className="pointer-events-none absolute -bottom-40 left-[28%] size-[350px] rounded-full bg-[#e4e6ff]/70 blur-[90px]"/>
        <div className="relative z-10"><Reveal className="text-center"><h1 className="mx-auto max-w-[620px] text-[clamp(42px,5vw,68px)] font-semibold leading-[1.01] tracking-[-.07em]">A creative studio that makes products <span className="relative inline-block">easy<span className="absolute inset-x-[-.07em] bottom-[.02em] -z-10 h-[.34em] rotate-[-2deg] rounded-full bg-[#ffd3e4]"/></span> to understand.</h1><p className="mx-auto mt-6 max-w-[380px] text-sm leading-relaxed text-[#65636a] sm:text-base">We turn complicated ideas into clear, memorable experiences people can act on.</p><div className="mt-7 flex flex-wrap justify-center gap-3"><Link to="/start" className="pill">Start a project <ArrowUpRight size={16}/></Link><Link to="/work" className="pill pill-light">See the work <ArrowRight size={15}/></Link></div><div className="mt-9 hidden items-center justify-center gap-3 text-[10px] uppercase tracking-[.15em] text-[#77747a] sm:flex"><span className="h-px w-9 bg-[#ff4d5e]"/> Design · Motion · Digital</div></Reveal></div>
        <Reveal delay={.12} className="relative mx-auto w-full max-w-[390px] md:ml-auto"><div className="relative flex aspect-[.94] w-full items-center justify-center"><div className="absolute inset-[8%_2%_3%_8%] rounded-[30px] bg-[#dfe1ff]"/><div className="hero-brand-panel absolute inset-[1%_7%_9%_1%] flex flex-col justify-between overflow-hidden rounded-[24px] border-[6px] border-white p-6 shadow-[0_22px_48px_rgba(31,31,36,.15)] sm:p-8"><span className="relative z-10 text-[10px] font-semibold uppercase tracking-[.18em] text-white/70">Kineframes Studio / 01</span><div className="relative z-10"><p className="text-sm text-white/75">Clear ideas.</p><h2 className="mt-2 text-4xl font-semibold leading-[.95] tracking-[-.07em] text-white sm:text-5xl">Made to<br/>move.</h2></div><div className="relative z-10 flex gap-2 text-[10px] font-semibold uppercase tracking-[.08em] text-white"><span className="rounded-full bg-white/15 px-3 py-2">Motion</span><span className="rounded-full bg-white/15 px-3 py-2">Web</span></div><span aria-hidden="true" className="hero-brand-orbit absolute -right-12 -top-10 size-56 rounded-full border-[36px] border-[#ffd3e4]/70"/><span aria-hidden="true" className="absolute -bottom-24 -right-10 size-64 rounded-full bg-[#ff4d5e]/80 blur-[2px]"/></div><span className="absolute bottom-[1%] right-0 rounded-full border border-white bg-[#fffdfc] px-4 py-2 text-[10px] font-semibold shadow-lg">Story → screen → action</span></div></Reveal>
        <a href="#work" className="relative z-10 mt-8 hidden items-center gap-2 text-[10px] uppercase tracking-[.16em] text-[#77747a] md:flex">Scroll to explore <ArrowDown size={14}/></a>
        </div>
      </div>
    </section>
    <section id="work" className="page-wrap section-space"><Reveal className="mb-10 flex flex-col items-center gap-4 text-center"><p className="eyebrow">A little of what we do</p><h2 className="section-heading">Selected work<span className="text-[#ff4d5e]">.</span></h2><p className="max-w-lg text-sm leading-relaxed text-[#77747a]">Two live websites and five motion pieces, made to help people understand what comes next.</p></Reveal><PortfolioGrid/><Reveal className="mt-8 text-center"><Link to="/work" className="pill pill-light">Explore all work <ArrowRight size={15}/></Link></Reveal></section>
    <section id="services" className="relative overflow-hidden bg-[#f4f1f0] py-20 md:py-28"><div className="motion-orb pointer-events-none absolute -right-32 top-0 size-[520px] rounded-full bg-[#ffd3e4]/60 blur-[110px]"/><div className="page-wrap relative mx-auto max-w-[1120px] px-2 sm:px-4"><Reveal className="mx-auto mb-12 max-w-[620px] px-4 text-center"><p className="eyebrow mb-4">A few ways to work together</p><h2 className="section-heading">A clear place to start<span className="text-[#ff4d5e]">.</span></h2><p className="mx-auto mt-5 max-w-[420px] text-sm leading-relaxed text-[#65636a]">A focused offer for your next launch, with room to shape something custom.</p><span className="mt-5 inline-flex rounded-full border border-[#1f1f24]/10 bg-white/75 px-4 py-2.5 text-[11px] font-medium">50% upfront to begin</span></Reveal><div className="grid gap-4 md:grid-cols-3">{offers.map((offer, i) => <Reveal key={offer.number} delay={i * .08}><article className={`group relative flex min-h-[310px] flex-col overflow-hidden rounded-[24px] p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7 ${i === 0 ? 'bg-[#ffd3e4]' : i === 1 ? 'bg-[#e4e6ff]' : 'bg-[#1f1f24] text-white'}`}><div className="relative z-10 flex items-center justify-between"><span className={`text-xs font-medium ${i === 2 ? 'text-white/55' : 'text-[#1f1f24]/50'}`}>SERVICE <span className="mx-1 opacity-50">/</span> {offer.number}</span><span className={`grid size-10 place-items-center rounded-full ${i === 2 ? 'bg-white/10 text-white' : 'bg-white/70 text-[#1f1f24]'}`}><ArrowUpRight size={17}/></span></div><div className="relative z-10 mt-auto pt-12"><h3 className="max-w-[250px] text-2xl font-semibold leading-tight tracking-[-.05em]">{offer.title}</h3><p className={`mt-3 min-h-[42px] max-w-[270px] text-sm leading-relaxed ${i === 2 ? 'text-white/65' : 'text-[#1f1f24]/65'}`}>{offer.detail}</p><Link to="/start" aria-label={`Start a project for ${offer.title}`} className={`mt-6 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-transform group-hover:translate-x-1 ${i === 2 ? 'bg-[#ff4d5e] text-white' : 'bg-white text-[#1f1f24]'}`}>Start a project <ArrowUpRight size={14}/></Link></div><div aria-hidden="true" className={`absolute -right-10 -top-12 size-36 rounded-full blur-2xl ${i === 0 ? 'bg-white/35' : i === 1 ? 'bg-[#3b3bf5]/10' : 'bg-[#ff4d5e]/25'}`}/></article></Reveal>)}</div></div></section>
    <section className="relative overflow-hidden bg-[#e9eaff] py-20 md:py-28"><div className="motion-orb pointer-events-none absolute -left-28 -top-32 size-[360px] rounded-full bg-white/70 blur-[90px]"/><div className="page-wrap relative"><Reveal className="mx-auto mb-12 max-w-2xl text-center"><p className="eyebrow mb-4">Simple by design</p><h2 className="section-heading">From first thought<br/>to out in the world.</h2><span className="mt-4 inline-block text-xs font-medium text-[#5554a0]">A clear path, together <ArrowRight className="ml-2 inline" size={14}/></span></Reveal><div className="grid gap-3 sm:grid-cols-2">{processSteps.map((step, i) => <Reveal key={step.number} delay={i * .06}><article className={`step-card relative min-h-[210px] overflow-hidden rounded-[22px] p-6 sm:p-7 ${i % 2 === 0 ? 'bg-[#fffdfc]' : 'bg-[#f8f7ff]'}`}><div className="flex items-center justify-between"><span className="text-[11px] font-semibold tracking-[.12em] text-[#3b3bf5]">STEP {step.number}</span><span className="grid size-9 place-items-center rounded-full bg-[#e9eaff] text-[#3b3bf5]"><ArrowUpRight size={15}/></span></div><h3 className="mt-8 text-xl font-semibold tracking-[-.04em]">{step.title}</h3><p className="mt-2 max-w-[430px] text-sm leading-relaxed text-[#77747a]">{step.detail}</p><span aria-hidden="true" className="absolute -bottom-12 -right-8 text-[130px] font-semibold leading-none tracking-[-.1em] text-[#3b3bf5]/[.035]">{step.number}</span></article></Reveal>)}</div></div></section>
    <section id="about" className="relative overflow-hidden bg-[#1f1f24] py-20 text-center text-white md:py-28"><div className="motion-orb pointer-events-none absolute left-1/2 top-1/2 size-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3b3bf5]/20 blur-[110px]"/><div className="page-wrap relative"><Reveal className="mx-auto max-w-3xl"><img src={animatedWhiteLogo} alt="Kineframes Studio" className="mx-auto mb-8 block h-[48px] w-[184px] object-contain"/><p className="eyebrow mb-5 text-white/55">A small studio, a clear point of view</p><h2 className="text-[clamp(34px,5vw,62px)] font-medium leading-[1.05] tracking-[-.06em]">Good design helps people get it. Thoughtful technology helps them do something with it.</h2><p className="mx-auto mt-6 max-w-[580px] text-sm leading-relaxed text-white/65">Kineframes Studio is led by Ayo, a software engineer bringing creative design, motion design, and website development into one clear process.</p></Reveal></div></section>
    <section className="page-wrap py-16 md:py-24"><Reveal className="hero-spray relative overflow-hidden rounded-[28px] border border-[#1f1f24]/[.06] bg-[#ffd3e4] px-6 py-10 text-center sm:px-10 md:px-14 md:py-14"><div className="motion-orb pointer-events-none absolute -right-16 -top-36 size-[440px] rounded-full bg-[#ff4d5e]/20 blur-[80px]"/><div className="pointer-events-none absolute -bottom-32 -left-20 size-72 rounded-full bg-[#e4e6ff]/80 blur-[80px]"/><div className="relative mx-auto max-w-[720px]"><p className="eyebrow mb-4">Have a good one in mind?</p><h2 className="text-[clamp(42px,6vw,76px)] font-semibold leading-[.96] tracking-[-.075em]">Let’s make it make sense.</h2><p className="mx-auto mt-5 max-w-[390px] text-sm leading-relaxed text-[#57545b]">Tell us what you’re building. We’ll help turn the complicated bit into a clear next step.</p><Link to="/start" className="pill mt-7">Start a project <ArrowUpRight size={16}/></Link><div className="mx-auto mt-9 flex flex-wrap justify-center gap-2"><span className="rounded-full border border-white/70 bg-white/65 px-4 py-2 text-[11px] font-medium">Product video</span><span className="rounded-full border border-white/70 bg-white/65 px-4 py-2 text-[11px] font-medium">Websites</span><span className="rounded-full border border-white/70 bg-white/65 px-4 py-2 text-[11px] font-medium">Creative design</span></div></div></Reveal></section>
  </>
}

function Work() {
  return <main className="relative min-h-[70vh] overflow-hidden bg-[#f7f7f5] py-16 md:py-24"><div className="motion-orb pointer-events-none absolute -left-24 top-8 size-64 rounded-full bg-[#ffd3e4]/45 blur-[90px]"/><div className="pointer-events-none absolute -right-28 top-20 size-72 rounded-full bg-[#dfe1ff]/55 blur-[100px]"/><div className="page-wrap relative mx-auto max-w-[1120px]"><Reveal className="mx-auto mb-10 max-w-2xl text-center"><p className="eyebrow mb-3">Our work</p><h1 className="section-heading">Made to make it clear<span className="text-[#ff4d5e]">.</span></h1><p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#77747a]">Two live web projects and five motion pieces. Explore the websites or play each video with its original sound.</p></Reveal><PortfolioGrid/></div></main>
}
function StartProject() {
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  async function submit(event) {
    event.preventDefault(); setSending(true); setStatus('idle'); setMessage('')
    const formElement = event.currentTarget
    const form = Object.fromEntries(new FormData(formElement).entries())
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Something went wrong. Please try again.')
      setStatus('success'); setMessage('Thanks for reaching out. Your project note is in, and we’ll be in touch soon.'); formElement.reset()
    } catch (error) { setStatus('error'); setMessage(error.message || 'We could not send that just now. Please try again or use WhatsApp.') }
    finally { setSending(false) }
  }
  return <main className="page-wrap min-h-[75vh] py-14 md:py-20"><Reveal className="mx-auto max-w-2xl text-center"><p className="eyebrow mb-5">Start a project</p><h1 className="section-heading">Tell us what’s next.</h1><p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-[#77747a]">A few details help us understand where you’re going. We’ll get back to you with a clear next step.</p><p className="mt-5 inline-block rounded-full bg-[#e9eaff] px-4 py-2.5 text-xs font-medium text-[#4544ad]">Projects begin with 50% upfront</p></Reveal><Reveal delay={.1} className="mx-auto mt-10 max-w-3xl"><form onSubmit={submit} className="grid gap-5 rounded-[24px] border border-black/[.07] bg-white p-5 sm:p-8"><div className="grid gap-5 sm:grid-cols-2"><label className="grid gap-2 text-xs font-semibold">Your name<input name="name" required autoComplete="name" className="form-field" placeholder="Name"/></label><label className="grid gap-2 text-xs font-semibold">Email address<input name="email" type="email" required autoComplete="email" className="form-field" placeholder="you@company.com"/></label></div><label className="grid gap-2 text-xs font-semibold">Business or product<input name="business" className="form-field" placeholder="What are you building?"/></label><div className="grid gap-5 sm:grid-cols-2"><label className="grid gap-2 text-xs font-semibold">What do you need?<select name="service" required defaultValue="" className="form-field"><option value="" disabled>Select a service</option><option>Product video</option><option>Video + landing page</option><option>Creative design</option><option>Custom website</option><option>Something else</option></select></label><label className="grid gap-2 text-xs font-semibold">Budget<select name="budget" defaultValue="" className="form-field"><option value="" disabled>Select a range</option><option>Under ₦100,000</option><option>₦100,000 – ₦200,000</option><option>₦200,000 – ₦500,000</option><option>₦500,000+</option><option>Let’s discuss</option></select></label></div><label className="grid gap-2 text-xs font-semibold">A little about the project<textarea name="message" required rows="5" className="form-field resize-y" placeholder="What should people understand or be able to do?"/></label>{status !== 'idle' && <div role="status" aria-live="polite" className={`status-card ${status === 'success' ? 'status-success' : 'status-error'}`}>{status === 'success' && <Check className="mr-2 inline" size={16}/ >}{message}</div>}<button disabled={sending} className="pill w-full justify-between disabled:cursor-wait disabled:opacity-60">{sending ? 'Sending…' : 'Send project details'} {!sending && <ArrowUpRight size={16}/>}</button><p className="text-center text-[11px] text-[#77747a]">We’ll only use these details to reply to your enquiry.</p></form></Reveal></main>
}

function App() {
  useEffect(() => {
    const pixelId = import.meta.env.VITE_META_PIXEL_ID
    if (import.meta.env.VITE_META_PIXEL_ENABLED !== 'true' || !pixelId || window.kineframesPixelLoaded) return
    window.kineframesPixelLoaded = true
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://connect.facebook.net/en_US/fbevents.js'
    document.head.appendChild(script)
    window.fbq = window.fbq || function (...args) { (window.fbq.queue = window.fbq.queue || []).push(args) }
    window.fbq.queue = window.fbq.queue || []
    window.fbq.loaded = true
    window.fbq.version = '2.0'
    window.fbq.push = window.fbq
    window.fbq('init', pixelId)
    window.fbq('track', 'PageView')
  }, [])
  return <BrowserRouter><div className="min-h-screen"><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/work" element={<Work/>}/><Route path="/start" element={<StartProject/>}/><Route path="*" element={<main className="page-wrap py-28 text-center"><h1 className="section-heading">Page not found.</h1><Link to="/" className="pill mt-8">Go home <ArrowRight size={15}/></Link></main>}/></Routes><Footer/></div></BrowserRouter>
}

export default App
