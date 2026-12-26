import { useEffect, useState } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Check, Code2, ExternalLink, Layers3, Menu, MessageCircle, PenTool, Sparkles, Volume2, X } from 'lucide-react'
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
  return <motion.header initial={reduce ? false : { y: -18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: reduce ? 0 : .6, ease: [.2, .75, .2, 1] }} className="site-header sticky top-0 z-50 border-b border-black/[.06] bg-[#fffdfc]/85 backdrop-blur-xl">
    <div className="page-wrap flex h-[76px] items-center justify-between">
      <Link to="/" aria-label="Kineframes Studio home" className="inline-flex items-center rounded-md transition-transform duration-300 hover:scale-[1.03]"><img src={animatedLogo} alt="Kineframes Studio" className="block h-[46px] w-[176px] object-contain" /></Link>
      <nav aria-label="Main navigation" className="hidden items-center gap-2 rounded-full border border-black/[.06] bg-white/75 p-1.5 md:flex">{links.map(([label, to]) => <NavLink key={label} to={to} className={({ isActive }) => `nav-link rounded-full px-4 py-2.5 ${isActive ? 'bg-[#f0efff] text-[#5b55c6]' : ''}`}>{label}</NavLink>)}</nav>
      <Link to="/start" className="pill hidden px-[17px] py-[11px] shadow-[0_8px_20px_rgba(31,31,36,.12)] sm:inline-flex">Start a project <ArrowUpRight size={15}/></Link>
      <button className="grid size-10 place-items-center rounded-full border border-black/10 bg-white/80 transition-all hover:border-[#c8c4f4] hover:bg-[#f0efff] md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={18}/> : <Menu size={18}/>}</button>
    </div>
    <AnimatePresence initial={false}>{open && <motion.nav initial={reduce ? false : { opacity: 0, height: 0, y: -8 }} animate={{ opacity: 1, height: 'auto', y: 0 }} exit={reduce ? undefined : { opacity: 0, height: 0, y: -8 }} transition={{ duration: reduce ? 0 : .24, ease: 'easeOut' }} aria-label="Mobile navigation" className="page-wrap grid gap-1 overflow-hidden pb-4 md:hidden">{links.map(([label, to]) => <Link onClick={() => setOpen(false)} key={label} to={to} className="rounded-xl px-3 py-3 text-sm transition-colors hover:bg-[#f0efff]">{label}</Link>)}<Link onClick={() => setOpen(false)} to="/start" className="rounded-xl bg-[#1f1f24] px-3 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5b55c6]">Start a project <ArrowUpRight className="ml-2 inline" size={14}/></Link></motion.nav>}</AnimatePresence>
  </motion.header>
}
function Footer() {
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, '')
  return <Reveal><footer className="border-t border-black/[.08] py-8"><div className="page-wrap flex flex-col justify-between gap-4 text-xs text-[#77747a] sm:flex-row sm:items-center"><Link to="/" aria-label="Kineframes Studio home" className="inline-flex w-fit items-center rounded-md"><img src={brandLogo} alt="Kineframes Studio" className="block h-10 w-[152px] object-contain" /></Link><span>We make your product easy to understand.</span>{whatsappNumber ? <a className="inline-flex items-center gap-2 text-[#1f1f24] transition-colors hover:text-[#ff4d5e]" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer"><MessageCircle size={14}/> Chat on WhatsApp</a> : <span className="inline-flex items-center gap-2" title="Set VITE_WHATSAPP_NUMBER in .env"><MessageCircle size={14}/> WhatsApp number needed</span>}<span>© {new Date().getFullYear()} Kineframes Studio</span></div></footer></Reveal>
}

function PortfolioGrid() {
  const reduce = useReducedMotion()
  return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {webProjects.map((project, index) => <Reveal key={project.title} delay={index * .05}>
      <motion.article whileHover={reduce ? undefined : { y: -8, rotateZ: index ? .25 : -.25 }} transition={{ type: 'spring', stiffness: 220, damping: 19 }} className="work-card group h-full overflow-hidden rounded-[22px] border border-black/[.06] bg-white p-2">
        <a href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title} website`} className="project-preview group relative block aspect-video rounded-[14px] bg-[#ececed]">
          <img src={project.image} alt={project.imageAlt} loading="lazy" className="h-full w-full object-cover object-top"/>
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-[11px] font-semibold text-[#1f1f24] shadow-md transition-transform group-hover:-translate-y-0.5">Visit website <ExternalLink size={13}/></span>
        </a>
        <div className="px-3 pb-4 pt-4"><p className="text-[10px] font-semibold uppercase tracking-[.14em] text-[#7773d8]">{project.category} <span className="mx-1 text-[#d0cde8]">/</span> {String(index + 1).padStart(2, '0')}</p><h3 className="mt-2 text-lg font-semibold tracking-[-.045em]">{project.title}</h3><p className="mt-2 text-[13px] leading-[1.65] text-[#77747a]">{project.description}</p></div>
      </motion.article>
    </Reveal>)}
    {uploadedVideos.map((video, index) => <Reveal key={video.src} delay={(index + webProjects.length) * .04}>
      <motion.article whileHover={reduce ? undefined : { y: -8, rotateZ: index % 2 ? .25 : -.25 }} transition={{ type: 'spring', stiffness: 220, damping: 19 }} className="work-card group h-full overflow-hidden rounded-[22px] border border-black/[.06] bg-white p-2">
        <video className="aspect-video w-full rounded-[14px] bg-[#1f1f24] object-cover" src={video.src} controls playsInline preload="metadata" aria-label={`${video.title}, with audio controls`}/>
        <div className="flex items-center justify-between gap-3 px-2 pb-2 pt-3">
          <div><p className="text-[10px] font-semibold uppercase tracking-[.14em] text-[#7773d8]">Motion <span className="mx-1 text-[#d0cde8]">/</span> {String(index + webProjects.length + 1).padStart(2, '0')}</p><h3 className="mt-2 text-[16px] font-semibold tracking-[-.035em]">{video.title}</h3></div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#f4f1f0] px-2.5 py-1.5 text-[10px] font-medium text-[#65636a]"><Volume2 size={12}/> Sound</span>
        </div>
      </motion.article>
    </Reveal>)}
  </div>
}
function HeroBrandCard() {
  const reduce = useReducedMotion()
  return <Reveal delay={.12} className="relative mx-auto w-full max-w-[390px] md:ml-auto">
    <div className="relative flex aspect-[.94] w-full items-center justify-center">
      <div className="absolute inset-[8%_2%_3%_8%] rounded-[32px] bg-[#dfe1ff]"/>
      <motion.div whileHover={reduce ? undefined : { y: -5, rotateX: 2, rotateY: -3, scale: 1.012 }} transition={{ type: 'spring', stiffness: 180, damping: 18 }} className="hero-brand-card absolute inset-[1%_7%_9%_1%] flex flex-col justify-between overflow-hidden rounded-[30px] border border-white/80 p-6 shadow-[0_28px_70px_rgba(31,31,36,.22)] sm:p-8">
        <div aria-hidden="true" className="hero-card-orbit absolute -right-16 -top-16 size-64 rounded-full border-[38px] border-white/15"/>
        <div aria-hidden="true" className="hero-card-glow absolute -bottom-28 -right-20 size-72 rounded-full bg-[#ff4d5e]/80 blur-[3px]"/>
        <div className="relative z-10 flex items-center justify-between"><img src={animatedWhiteLogo} alt="Kineframes Studio" className="block h-[38px] w-[144px] object-contain object-left"/><span className="text-[10px] font-medium uppercase tracking-[.14em] text-white/55">CREATIVE × CODE</span></div>
        <div className="relative z-10"><p className="mb-3 text-[10px] font-semibold uppercase tracking-[.15em] text-white/60">Creative direction + engineering</p><h2 className="max-w-[310px] text-[clamp(42px,5.5vw,64px)] font-semibold leading-[.9] tracking-[-.085em] text-white">From complex<br/><span className="text-[#ffd3e4]">to clear.</span></h2></div>
        <div className="relative z-10 flex items-end justify-between gap-4"><div className="flex gap-2 text-[10px] font-semibold uppercase tracking-[.08em] text-white"><span className="rounded-full border border-white/15 bg-white/10 px-3 py-2.5 backdrop-blur-md">Motion</span><span className="rounded-full border border-white/15 bg-white/10 px-3 py-2.5 backdrop-blur-md">Web</span></div><span className="text-[10px] font-medium uppercase tracking-[.14em] text-white/55">STORY / SYSTEM / SOFTWARE</span></div>
      </motion.div>
      <motion.div aria-hidden="true" animate={reduce ? {} : { y: [0, -7, 0], rotate: [1, 0, 1] }} transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }} className="hero-interface-widget absolute right-[-1%] top-[53%] z-20 w-[142px] rounded-[17px] p-3.5">
        <div className="mb-3 flex items-center justify-between"><span className="flex gap-1"><i/><i/><i/></span><span className="text-[8px] font-bold uppercase tracking-[.12em] text-[#817ca3]">Build / 02</span></div>
        <div className="grid gap-1.5 font-mono text-[9px]"><span><b className="text-[#ff4d5e]">01</b> <em>const</em> story =</span><span className="pl-5 text-[#5b55c6]">makeClear()</span></div>
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-[#eceaf6]"><span className="hero-build-progress block h-full w-2/3 rounded-full bg-gradient-to-r from-[#ff4d5e] to-[#7773d8]"/></div>
      </motion.div>
      <span className="absolute bottom-[1%] right-0 rounded-full border border-white/80 bg-white/85 px-4 py-2.5 text-[10px] font-semibold text-[#292744] shadow-[0_12px_28px_rgba(31,31,36,.12)] backdrop-blur-xl">Story → screen → action</span>
    </div>
  </Reveal>
}

function MotionTicker() {
  const items = ['Creative direction', 'Motion design', 'Interface systems', 'Software engineering']
  return <div className="studio-ticker" aria-label="Creative direction, motion design, interface systems, software engineering"><span className="sr-only">Creative direction, motion design, interface systems, software engineering.</span><div aria-hidden="true" className="studio-ticker-track">{[0, 1].map(copy => <div key={copy} className="studio-ticker-group">{items.map((item, index) => <span key={item} className="studio-ticker-item"><span>{item}</span>{index === items.length - 1 ? <span className="ticker-spark">✳</span> : <span className="ticker-dot"/>}</span>)}</div>)}</div></div>
}

function Home() {
  const reduce = useReducedMotion()
  return <>
    <section className="hero-spray relative overflow-hidden"><motion.div aria-hidden="true" className="pointer-events-none absolute -right-20 top-24 size-72 rounded-full bg-[#ffd3e4]/70 blur-[90px]" animate={reduce ? {} : { x: [0, -35, 0], y: [0, 28, 0], scale: [1, 1.13, 1] }} transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}/>
      <div className="page-wrap relative py-7 md:py-10">
        <div className="relative grid min-h-[540px] items-center gap-8 overflow-hidden rounded-[28px] border border-[#1f1f24]/[.05] bg-[#fff0f5] px-6 py-10 sm:px-10 md:grid-cols-[1.1fr_.9fr] md:gap-4 md:rounded-[36px] md:px-14 md:py-14 lg:px-[72px]"><div className="pointer-events-none absolute -right-20 -top-36 size-[420px] rounded-full bg-[#ffd3e4]/80 blur-[80px]"/><div className="pointer-events-none absolute -bottom-40 left-[28%] size-[350px] rounded-full bg-[#e4e6ff]/70 blur-[90px]"/>
        <div className="relative z-10"><Reveal className="text-center"><h1 className="mx-auto max-w-[620px] text-[clamp(42px,5vw,68px)] font-semibold leading-[1.01] tracking-[-.07em]">We make complex ideas <span className="relative inline-block">easy<span className="absolute inset-x-[-.07em] bottom-[.02em] -z-10 h-[.34em] rotate-[-2deg] rounded-full bg-[#ffd3e4]"/></span> to understand.</h1><p className="mx-auto mt-6 max-w-[380px] text-sm leading-relaxed text-[#65636a] sm:text-base">Creative direction, motion design, and hands-on engineering for products people can use.</p><div className="mt-7 flex flex-wrap justify-center gap-3"><Link to="/start" className="pill">Start a project <ArrowUpRight size={16}/></Link><Link to="/work" className="pill pill-light">See the work <ArrowRight size={15}/></Link></div><div className="mt-9 hidden items-center justify-center gap-3 text-[10px] uppercase tracking-[.15em] text-[#77747a] sm:flex"><span className="h-px w-9 bg-[#ff4d5e]"/> Creative direction · Motion · Engineering</div></Reveal></div>
        <HeroBrandCard/>
        <a href="#work" className="relative z-10 mt-8 hidden items-center gap-2 text-[10px] uppercase tracking-[.16em] text-[#77747a] md:flex">Scroll to explore <ArrowDown size={14}/></a>
        </div>
      </div>
    </section>
    <MotionTicker/>
    <section id="work" className="page-wrap section-space"><Reveal className="mb-10 flex flex-col items-center gap-4 text-center"><p className="eyebrow">A little of what we do</p><h2 className="section-heading">Selected work<span className="text-[#ff4d5e]">.</span></h2><p className="max-w-lg text-sm leading-relaxed text-[#77747a]">Two live websites and five motion pieces, made to help people understand what comes next.</p></Reveal><PortfolioGrid/><Reveal className="mt-8 text-center"><Link to="/work" className="pill pill-light">Explore all work <ArrowRight size={15}/></Link></Reveal></section>
    <section id="services" className="services-stage relative overflow-hidden py-20 md:py-28"><div aria-hidden="true" className="services-orb services-orb-one"/><div aria-hidden="true" className="services-orb services-orb-two"/><div className="page-wrap relative z-10 mx-auto max-w-[1120px] px-2 sm:px-4"><Reveal className="mb-12 grid gap-5 md:grid-cols-[1fr_.55fr] md:items-end"><div><p className="eyebrow mb-4">A few ways to work together / 01—03</p><h2 className="section-heading max-w-xl">Good work starts with a clear idea<span className="text-[#ff4d5e]">.</span></h2></div><p className="max-w-sm text-sm leading-relaxed text-[#77747a] md:justify-self-end">Focused creative and technical help for the moment your product needs to click.</p></Reveal><div className="grid gap-4 md:grid-cols-3">{offers.map((offer, i) => { const ServiceIcon = [Sparkles, Layers3, Code2][i]; return <Reveal key={offer.number} delay={i * .08}><motion.article whileHover={reduce ? undefined : { y: -8, rotateZ: i === 1 ? 0 : i === 0 ? -.35 : .35 }} transition={{ type: 'spring', stiffness: 210, damping: 19 }} className={`service-card service-card-${i} group relative flex min-h-[350px] flex-col overflow-hidden rounded-[28px] p-6 sm:p-7`}><div className="service-card-glow" aria-hidden="true"/><div className="relative z-10 flex items-start justify-between"><span className="text-[10px] font-semibold uppercase tracking-[.16em] opacity-65">Service / {offer.number}</span><span className="service-icon grid size-12 place-items-center rounded-[17px]"><ServiceIcon size={20}/></span></div><div className="relative z-10 mt-auto pt-12"><p className="mb-3 text-[10px] font-semibold uppercase tracking-[.14em] opacity-60">{offer.price}</p><h3 className="max-w-[270px] text-[clamp(24px,2.5vw,32px)] font-semibold leading-[1.04] tracking-[-.06em]">{offer.title}</h3><p className="mt-3 min-h-[45px] max-w-[290px] text-[13px] leading-relaxed opacity-70">{offer.detail}</p><Link to="/start" aria-label={`Start a project for ${offer.title}`} className="service-link mt-6 inline-flex items-center gap-2 rounded-full px-4 py-3 text-xs font-semibold">Let’s talk <ArrowUpRight size={14}/></Link></div><span aria-hidden="true" className="service-index absolute -bottom-12 -right-2 select-none text-[180px] font-semibold leading-none tracking-[-.12em]">{offer.number}</span></motion.article></Reveal> })}</div></div></section>
    <section className="process-stage relative overflow-hidden py-20 md:py-28"><div aria-hidden="true" className="process-orb"/><div className="page-wrap relative z-10"><Reveal className="mx-auto mb-12 max-w-2xl text-center"><p className="eyebrow mb-4">Good ideas, thoughtfully built</p><h2 className="section-heading">Creative instinct.<br/><span className="text-[#7773d8]">Clear execution.</span></h2><p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-[#77747a]">A simple path from first thought to a finished experience people can use.</p></Reveal><div className="grid gap-4 sm:grid-cols-2">{processSteps.map((step, i) => <Reveal key={step.number} delay={i * .07}><motion.article whileHover={reduce ? undefined : { y: -6 }} transition={{ type: 'spring', stiffness: 220, damping: 20 }} className="step-card group relative min-h-[235px] overflow-hidden rounded-[25px] border border-white/80 p-6 sm:p-7"><div className="relative z-10 flex items-center justify-between"><span className="inline-flex items-center gap-2 rounded-full bg-white/75 px-3 py-2 text-[10px] font-semibold uppercase tracking-[.13em] text-[#615bd1]"><span className="size-1.5 rounded-full bg-[#ff4d5e]"/> Phase {step.number}</span><ArrowUpRight size={17} className="text-[#7773d8] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"/></div><h3 className="relative z-10 mt-9 text-xl font-semibold tracking-[-.045em]">{step.title}</h3><p className="relative z-10 mt-2 max-w-[430px] text-sm leading-relaxed text-[#77747a]">{step.detail}</p><span aria-hidden="true" className="step-watermark absolute -bottom-14 -right-2 text-[160px] font-semibold leading-none tracking-[-.12em]">{step.number}</span><span aria-hidden="true" className="step-progress absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-[#ff4d5e] to-[#7773d8] transition-all duration-500 group-hover:w-full"/></motion.article></Reveal>)}</div></div></section>
    <section id="about" className="about-stage relative overflow-hidden py-20 text-white md:py-28"><div aria-hidden="true" className="about-grid"/><div aria-hidden="true" className="about-orb"/><div className="page-wrap relative z-10"><Reveal className="mx-auto max-w-[980px] text-center"><img src={animatedWhiteLogo} alt="Kineframes Studio" className="mx-auto mb-7 block h-[48px] w-[184px] object-contain"/><p className="eyebrow mb-5 text-white/50">A small studio. Two ways of thinking.</p><h2 className="text-[clamp(34px,5vw,64px)] font-medium leading-[1.02] tracking-[-.065em]">Creative instinct shapes the story.<br/><span className="text-[#ffd3e4]">Engineering brings it to life.</span></h2><p className="mx-auto mt-6 max-w-[650px] text-sm leading-relaxed text-white/65 sm:text-base">Kineframes Studio is led by Ayo, a software engineer combining motion design, creative direction, and hands-on web development to make complex products easier to understand and use.</p></Reveal><div className="mx-auto mt-12 grid max-w-[980px] gap-3 text-left sm:grid-cols-3">{[{icon:PenTool,title:'Creative direction',detail:'A clear story, visual system, and point of view.'},{icon:Sparkles,title:'Motion design',detail:'Movement that makes product ideas easier to follow.'},{icon:Braces,title:'Software craft',detail:'Thoughtful interfaces built to work in the real world.'}].map((item,i)=>{const SkillIcon=item.icon;return <Reveal key={item.title} delay={i*.07}><motion.article whileHover={reduce?undefined:{y:-5}} className="about-skill h-full rounded-[20px] border border-white/10 p-5"><span className="mb-7 grid size-10 place-items-center rounded-[14px] bg-white/10 text-[#ffd3e4]"><SkillIcon size={18}/></span><h3 className="text-sm font-semibold">{item.title}</h3><p className="mt-2 text-xs leading-relaxed text-white/55">{item.detail}</p></motion.article></Reveal>})}</div></div></section>
    <section className="page-wrap py-16 md:py-24"><Reveal className="final-cta relative overflow-hidden rounded-[32px] px-6 py-12 text-center text-white sm:px-10 md:rounded-[40px] md:px-14 md:py-16"><div aria-hidden="true" className="final-cta-orbit final-cta-orbit-one"/><div aria-hidden="true" className="final-cta-orbit final-cta-orbit-two"/><div className="relative z-10 mx-auto max-w-[760px]"><span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.07] px-3 py-2 text-[10px] font-semibold uppercase tracking-[.14em] text-white/70"><span className="size-1.5 rounded-full bg-[#ff4d5e]"/> Your next idea starts here</span><h2 className="text-[clamp(40px,6vw,72px)] font-semibold leading-[.94] tracking-[-.075em]">Let’s build something<br/><span className="text-[#ffd3e4]">people understand.</span></h2><p className="mx-auto mt-5 max-w-[460px] text-sm leading-relaxed text-white/65">Tell us what you’re building. We’ll bring the creative thinking and engineering to make the next step clear.</p><Link to="/start" className="pill mt-7 bg-white px-6 py-4 text-[#1f1f24] shadow-[0_12px_35px_rgba(0,0,0,.18)] hover:bg-[#ffd3e4]">Start a project <ArrowUpRight size={16}/></Link><div className="mx-auto mt-9 flex flex-wrap justify-center gap-2"><span className="cta-chip">Creative direction</span><span className="cta-chip">Motion design</span><span className="cta-chip">Software engineering</span></div></div></Reveal></section>
  </>
}

function Work() {
  return <main className="relative min-h-[70vh] overflow-hidden bg-[#f7f7f5] py-16 md:py-24"><div className="motion-orb pointer-events-none absolute -left-24 top-8 size-64 rounded-full bg-[#ffd3e4]/45 blur-[90px]"/><div className="pointer-events-none absolute -right-28 top-20 size-72 rounded-full bg-[#dfe1ff]/55 blur-[100px]"/><div className="page-wrap relative mx-auto max-w-[1120px]"><Reveal className="mx-auto mb-10 max-w-2xl text-center"><p className="eyebrow mb-3">Our work</p><h1 className="section-heading">Creative work, built with clarity<span className="text-[#ff4d5e]">.</span></h1><p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#77747a]">Two live web projects and five motion pieces. Explore the websites or play each video with its original sound.</p></Reveal><PortfolioGrid/></div></main>
}
function StartProject() {
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const reduce = useReducedMotion()
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, '')
  const cardMotion = {
    hidden: { opacity: 0, y: 26, scale: .985 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: .65, ease: [.2, .75, .2, 1], delayChildren: .1, staggerChildren: .065 } },
  }
  const itemMotion = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { duration: .4, ease: 'easeOut' } },
  }

  async function submit(event) {
    event.preventDefault()
    setSending(true)
    setStatus('idle')
    setMessage('')
    const formElement = event.currentTarget
    const formData = new FormData(formElement)
    const endpoint = import.meta.env.VITE_LEADS_URL
    if (!endpoint) {
      setStatus('error')
      setMessage('The enquiry form is not connected yet. Please use WhatsApp to reach the studio.')
      setSending(false)
      return
    }
    const body = new URLSearchParams()
    for (const field of ['name', 'email', 'business', 'service', 'budget', 'message', 'website']) {
      body.append(field, String(formData.get(field) || ''))
    }
    try {
      const response = await fetch(endpoint, { method: 'POST', body })
      const responseText = await response.text()
      if (!response.ok || responseText !== 'ok') throw new Error('Submission was not accepted')
      setStatus('success')
      setMessage('Thanks for reaching out. Your project note is in, and we’ll be in touch soon.')
      formElement.reset()
    } catch {
      setStatus('error')
      setMessage('We could not send that just now. Please try again or use WhatsApp.')
    } finally {
      setSending(false)
    }
  }

  return <main className="contact-stage relative isolate min-h-[75vh] overflow-hidden py-14 md:py-20">
    <div aria-hidden="true" className="contact-aura contact-aura-one"/>
    <div aria-hidden="true" className="contact-aura contact-aura-two"/>
    <div className="page-wrap relative z-10">
      <div className="mx-auto grid max-w-[1120px] items-center gap-10 lg:grid-cols-[.82fr_1.18fr] lg:gap-14">
        <Reveal className="max-w-lg">
          <p className="eyebrow mb-5">Start a project / 01</p>
          <h1 className="text-[clamp(48px,6vw,76px)] font-semibold leading-[.92] tracking-[-.075em]">Tell us what’s<br/><span className="text-[#7773d8]">next.</span></h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-[#65636a] sm:text-base">A few thoughtful details help us understand what you’re building and find the clearest way forward.</p>
          <div className="mt-8 inline-flex items-center gap-3 rounded-[18px] border border-white/80 bg-white/65 px-4 py-3 shadow-[0_8px_30px_rgba(31,31,36,.04)] backdrop-blur-xl"><span className="grid size-10 place-items-center rounded-full bg-[#e9eaff] text-xs font-semibold text-[#4544ad]">50%</span><span><span className="block text-xs font-semibold text-[#1f1f24]">Upfront to begin</span><span className="mt-0.5 block text-[11px] text-[#77747a]">A clear start, with milestones agreed together.</span></span></div>
          <div className="mt-8 flex flex-col gap-3 border-t border-black/[.08] pt-6 text-xs text-[#77747a]"><span><b className="mr-2 text-[#ff4d5e]">01</b> Tell us about the idea</span><span><b className="mr-2 text-[#ff4d5e]">02</b> We’ll shape the right next step</span></div>
          {whatsappNumber && <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 text-xs font-semibold text-[#1f1f24] transition-colors hover:text-[#ff4d5e]"><MessageCircle size={15}/> Prefer WhatsApp? Chat with us <ArrowUpRight size={14}/></a>}
        </Reveal>

        <motion.div whileHover={reduce ? undefined : { y: -3 }} transition={{ type: 'spring', stiffness: 180, damping: 20 }} className="contact-card-frame rounded-[30px] p-px sm:rounded-[34px]">
          <motion.form onSubmit={submit} variants={cardMotion} initial={reduce ? false : 'hidden'} whileInView="show" viewport={{ once: true, amount: .15 }} className="contact-card-inner grid gap-5 rounded-[29px] p-5 sm:gap-6 sm:rounded-[33px] sm:p-8 md:p-9">
            <motion.div variants={itemMotion} className="flex items-center justify-between gap-4 border-b border-black/[.06] pb-5"><div><p className="eyebrow mb-2">Your project brief</p><h2 className="text-xl font-semibold tracking-[-.045em]">Let’s make a good start.</h2></div><span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#f0efff] text-xs font-semibold text-[#5b55c6]">01</span></motion.div>
            <motion.div variants={itemMotion} className="grid gap-5 sm:grid-cols-2"><label className="grid gap-2 text-xs font-semibold text-[#34333a]">Your name<input name="name" required autoComplete="name" className="form-field" placeholder="Name"/></label><label className="grid gap-2 text-xs font-semibold text-[#34333a]">Email address<input name="email" type="email" required autoComplete="email" className="form-field" placeholder="you@company.com"/></label></motion.div>
            <motion.label variants={itemMotion} className="grid gap-2 text-xs font-semibold text-[#34333a]">Business or product<input name="business" className="form-field" placeholder="What are you building?"/></motion.label>
            <motion.div variants={itemMotion} className="grid gap-5 sm:grid-cols-2"><label className="grid gap-2 text-xs font-semibold text-[#34333a]">What do you need?<select name="service" required defaultValue="" className="form-field"><option value="" disabled>Select a service</option><option>Product video</option><option>Video + landing page</option><option>Creative design</option><option>Custom website</option><option>Something else</option></select></label><label className="grid gap-2 text-xs font-semibold text-[#34333a]">Budget<select name="budget" defaultValue="" className="form-field"><option value="" disabled>Select a range</option><option>Under ₦100,000</option><option>₦100,000 – ₦200,000</option><option>₦200,000 – ₦500,000</option><option>₦500,000+</option><option>Let’s discuss</option></select></label></motion.div>
            <motion.label variants={itemMotion} className="grid gap-2 text-xs font-semibold text-[#34333a]">A little about the project<textarea name="message" required rows="4" className="form-field resize-y" placeholder="What should people understand or be able to do?"/></motion.label>
            <div className="website-field" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" name="website" type="text" tabIndex="-1" autoComplete="off"/></div>
            {status !== 'idle' && <motion.div initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} role="status" aria-live="polite" className={`status-card ${status === 'success' ? 'status-success' : 'status-error'}`}>{status === 'success' && <Check className="mr-2 inline" size={16}/ >}{message}</motion.div>}
            <motion.button variants={itemMotion} whileTap={reduce || sending ? undefined : { scale: .985 }} disabled={sending} className="pill w-full justify-between rounded-[15px] px-5 py-4 shadow-[0_12px_28px_rgba(59,59,245,.18)] disabled:cursor-wait disabled:opacity-60">{sending ? 'Sending…' : 'Send project details'} {!sending && <ArrowUpRight size={16}/>}</motion.button>
            <motion.p variants={itemMotion} className="text-center text-[11px] leading-relaxed text-[#85818a]">We’ll only use these details to reply to your enquiry.</motion.p>
          </motion.form>
        </motion.div>
      </div>
    </div>
  </main>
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
