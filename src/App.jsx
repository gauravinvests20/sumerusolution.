import { useState, useEffect, useRef } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Sun, Zap, Droplets, Lightbulb, Phone, Mail, MapPin,
  Menu, X, ChevronRight, ArrowRight, CheckCircle,
  Clock, Award, Users, FileText, Send
} from 'lucide-react'

// Custom Instagram icon
const InstagramIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
)

gsap.registerPlugin(ScrollTrigger)

// ============== COMPANY DATA ==============
const company = {
  name: 'Sumeru Solution',
  tagline: 'Powering Tomorrow with Solar Today',
  taglineSub: 'Expert solar solutions for homes & businesses across Vadodara & Gujarat',
  phone: '+91 88664 26625',
  email: 'sales@sumerusolution.in',
  location: 'Vadodara, Gujarat, India',
  years: '4+',
  services: [
    { title: 'Solar Rooftop Installation', desc: 'Turn your roof into a power plant with premium rooftop solar systems', icon: Sun },
    { title: 'Solar EPC', desc: 'End-to-end Engineering, Procurement & Construction for solar projects', icon: Zap },
    { title: 'Solar Water Pumps', desc: 'Eco-friendly agricultural water pumping solutions', icon: Droplets },
    { title: 'Solar Lighting', desc: 'Bright, sustainable lighting for streets, homes & commercial spaces', icon: Lightbulb },
  ],
  certifications: ['MNRE Authorized', 'ISO 9001:2015', '4+ Years Experience'],
}

// ============== NAVBAR ==============
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass-dark py-3' : 'py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F27036] to-[#FBBF24] flex items-center justify-center">
            <Sun className="w-6 h-6 text-white" />
          </div>
          <span className="font-display font-bold text-xl">{company.name}</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {['Services', 'Why Us', 'Process', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`}
               className="font-body text-sm text-white/70 hover:text-white transition-colors">
              {item}
            </a>
          ))}
          <a href="#contact" className="magnetic-btn magnetic-btn-primary">
            Get Quote
          </a>
        </div>

        <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden glass-dark absolute top-full left-0 right-0 transition-all duration-300 ${mobileOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div className="px-6 py-4 flex flex-col gap-4">
          {['Services', 'Why Us', 'Process', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`}
               className="font-body text-lg text-white/70 hover:text-white transition-colors"
               onClick={() => setMobileOpen(false)}>
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}

// ============== HERO ==============
function Hero() {
  const heroRef = useRef(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.3
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1920&q=80"
          alt="Solar panels on roof"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/70 via-[#0a0a0a]/50 to-[#0a0a0a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#313960]/30 to-transparent" />
      </div>

      {/* Solar particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              background: i % 2 === 0 ? '#F27036' : '#FBBF24',
              left: `${10 + i * 8}%`,
              top: `${15 + (i % 4) * 20}%`,
              opacity: 0.6,
              animation: `float ${4 + i * 0.5}s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="hero-anim inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
          <Sun className="w-4 h-4 text-[#F27036]" />
          <span className="font-label text-xs tracking-wider text-white/80">AUTHORIZED SOLAR PARTNER</span>
        </div>

        <h1 className="hero-anim font-display text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="text-white">{company.name}</span>
        </h1>

        <p className="hero-anim font-display text-2xl md:text-3xl text-[#F27036] mb-4">
          {company.tagline}
        </p>

        <p className="hero-anim font-body text-lg text-white/60 max-w-2xl mx-auto mb-10">
          {company.taglineSub}
        </p>

        <div className="hero-anim flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#contact" className="magnetic-btn magnetic-btn-primary">
            Get Free Consultation
            <ArrowRight className="w-4 h-4 ml-2" />
          </a>
          <a href="#services" className="magnetic-btn magnetic-btn-secondary">
            View Services
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/40 rounded-full" />
        </div>
      </div>
    </section>
  )
}

// ============== FEATURES ==============
function Features() {
  const featuresRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: featuresRef.current,
          start: 'top 80%'
        }
      })
    }, featuresRef)
    return () => ctx.revert()
  }, [])

  const features = [
    {
      title: 'Stacked Shuffler',
      desc: 'Interactive card stack that shuffles on hover, showcasing multiple service highlights in a dynamic carousel.',
      pattern: 'stacked'
    },
    {
      title: 'Solar Animation',
      desc: 'Animated sun rays and energy flow visualization demonstrating how your system generates power.',
      pattern: 'solar'
    },
    {
      title: 'Scheduler',
      desc: 'Book your free site assessment at a time that works for you. Instant confirmation and reminder system.',
      pattern: 'scheduler'
    }
  ]

  return (
    <section ref={featuresRef} id="features" className="section-padding bg-[#0d0d0d] relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="hero-anim font-label text-xs tracking-widest text-[#F27036]">WHY CHOOSE US</span>
          <h2 className="hero-anim font-display text-4xl md:text-5xl font-bold mt-4">
            Experience the <span className="text-gradient">Difference</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div key={i} className="feature-card card-hover glass rounded-2xl p-8 relative overflow-hidden group">
              <div className={`absolute top-4 right-4 w-20 h-20 rounded-full opacity-20 transition-transform group-hover:scale-150 ${feature.pattern === 'solar' ? 'bg-gradient-to-br from-[#F27036] to-[#FBBF24]' : feature.pattern === 'scheduler' ? 'bg-[#313960]' : 'bg-white/10'}`} />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-[#313960]/30 flex items-center justify-center mb-6">
                  {feature.pattern === 'solar' && <Sun className="w-7 h-7 text-[#F27036]" />}
                  {feature.pattern === 'stacked' && <Zap className="w-7 h-7 text-[#F27036]" />}
                  {feature.pattern === 'scheduler' && <Clock className="w-7 h-7 text-[#F27036]" />}
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="font-body text-white/60 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============== PILLARS (Trust Stats) ==============
function Pillars() {
  const [inView, setInView] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const stats = [
    { value: company.years, label: 'Years Experience', icon: Clock },
    { value: '500+', label: 'Installations Completed', icon: Sun },
    { value: '5MW+', label: 'Solar Capacity Deployed', icon: Zap },
  ]

  return (
    <section ref={ref} className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl glass mb-6">
                <stat.icon className="w-10 h-10 text-[#F27036]" />
              </div>
              <div className="font-display text-5xl md:text-6xl font-bold text-gradient mb-2">
                {inView ? stat.value : '0'}
              </div>
              <div className="font-body text-white/60">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============== PROTOCOL (Process) ==============
function Protocol() {
  const protocolRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.protocol-step', {
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: protocolRef.current,
          start: 'top 70%'
        }
      })
    }, protocolRef)
    return () => ctx.revert()
  }, [])

  const steps = [
    { num: '01', title: 'Site Assessment', desc: 'Our engineers visit your location to evaluate roof condition, shading, and energy requirements.' },
    { num: '02', title: 'Custom Design', desc: 'We create a tailored solar system design optimized for maximum energy generation and cost savings.' },
    { num: '03', title: 'Installation & Support', desc: 'Professional installation with comprehensive warranty and ongoing maintenance support.' },
  ]

  return (
    <section ref={protocolRef} id="process" className="section-padding bg-[#0d0d0d] relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="font-label text-xs tracking-widest text-[#F27036]">OUR PROCESS</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-4">
            From Consultation to <span className="text-gradient">Power</span>
          </h2>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#313960] via-[#F27036] to-[#313960] opacity-30" />

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="protocol-step relative">
                <div className="glass rounded-2xl p-8 card-hover">
                  <div className="font-display text-6xl font-bold text-[#313960]/30 mb-4">{step.num}</div>
                  <h3 className="font-display text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="font-body text-white/60 text-sm leading-relaxed">{step.desc}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ChevronRight className="w-8 h-8 text-[#F27036]" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ============== SERVICES GRID ==============
function ServicesGrid() {
  const servicesRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-tile', {
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: servicesRef.current,
          start: 'top 80%'
        }
      })
    }, servicesRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={servicesRef} id="services" className="section-padding bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="font-label text-xs tracking-widest text-[#F27036]">OUR SERVICES</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-4">
            Complete <span className="text-gradient">Solar Solutions</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
          {company.services.map((service, i) => (
            <div key={i} className="service-tile group bg-[#0d0d0d] p-8 transition-all duration-300 hover:bg-[#111]">
              <div className="w-14 h-14 rounded-xl bg-[#313960]/20 flex items-center justify-center mb-6 group-hover:bg-[#313960]/40 transition-colors">
                <service.icon className="w-7 h-7 text-[#F27036]" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-3">{service.title}</h3>
              <p className="font-body text-white/50 text-sm leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============== TRUST SIGNALS ==============
function TrustSignals() {
  const trustRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.trust-item', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: trustRef.current,
          start: 'top 80%'
        }
      })
    }, trustRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={trustRef} className="section-padding">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-6">
          {company.certifications.map((cert, i) => (
            <div key={i} className="trust-item glass rounded-xl px-6 py-8 text-center">
              <CheckCircle className="w-10 h-10 text-[#F27036] mx-auto mb-4" />
              <div className="font-display font-semibold">{cert}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============== CONTACT FORM ==============
function ContactForm() {
  const [status, setStatus] = useState('idle')
  const contactRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-anim', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contactRef.current,
          start: 'top 80%'
        }
      })
    }, contactRef)
    return () => ctx.revert()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    setTimeout(() => setStatus('sent'), 2000)
  }

  return (
    <section ref={contactRef} id="contact" className="section-padding bg-[#0d0d0d] relative">
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <span className="contact-anim font-label text-xs tracking-widest text-[#F27036]">GET IN TOUCH</span>
          <h2 className="contact-anim font-display text-4xl md:text-5xl font-bold mt-4">
            Start Your <span className="text-gradient">Solar Journey</span>
          </h2>
          <p className="contact-anim font-body text-white/60 mt-4">
            Get a free consultation and customized quote for your solar needs
          </p>
        </div>

        <div className="glass rounded-2xl p-8 md:p-12">
          {status === 'sent' ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 rounded-full bg-[#F27036]/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-[#F27036]" />
              </div>
              <h3 className="font-display text-2xl font-semibold mb-2">Message Sent!</h3>
              <p className="font-body text-white/60">We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="contact-anim">
                  <label className="block font-body text-sm text-white/70 mb-2">Name</label>
                  <input type="text" required placeholder="Your name" className="form-input" />
                </div>
                <div className="contact-anim">
                  <label className="block font-body text-sm text-white/70 mb-2">Phone</label>
                  <input type="tel" required placeholder="+91 XXXXX XXXXX" className="form-input" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="contact-anim">
                  <label className="block font-body text-sm text-white/70 mb-2">Email</label>
                  <input type="email" required placeholder="your@email.com" className="form-input" />
                </div>
                <div className="contact-anim">
                  <label className="block font-body text-sm text-white/70 mb-2">Service Interest</label>
                  <select className="form-input">
                    <option value="">Select a service</option>
                    <option value="rooftop">Solar Rooftop</option>
                    <option value="epc">Solar EPC</option>
                    <option value="pumps">Solar Water Pumps</option>
                    <option value="lighting">Solar Lighting</option>
                  </select>
                </div>
              </div>

              <div className="contact-anim">
                <label className="block font-body text-sm text-white/70 mb-2">Message</label>
                <textarea rows={4} placeholder="Tell us about your requirements..." className="form-input resize-none" />
              </div>

              <div className="contact-anim">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="magnetic-btn magnetic-btn-primary w-full"
                >
                  {status === 'sending' ? (
                    <>Sending...</>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4 ml-2" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

// ============== FOOTER ==============
function Footer() {
  return (
    <footer className="bg-[#050505] pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F27036] to-[#FBBF24] flex items-center justify-center">
                <Sun className="w-6 h-6 text-white" />
              </div>
              <span className="font-display font-bold text-xl">{company.name}</span>
            </div>
            <p className="font-body text-white/50 text-sm leading-relaxed">
              Leading solar energy solutions provider in Vadodara, Gujarat. Powering homes and businesses with clean, renewable energy.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              {company.services.map((s, i) => (
                <li key={i}>
                  <a href="#services" className="font-body text-sm text-white/50 hover:text-white transition-colors">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#F27036] shrink-0 mt-0.5" />
                <span className="font-body text-sm text-white/50">{company.location}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#F27036] shrink-0" />
                <a href={`tel:${company.phone}`} className="font-body text-sm text-white/50 hover:text-white transition-colors">
                  {company.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#F27036] shrink-0" />
                <a href={`mailto:${company.email}`} className="font-body text-sm text-white/50 hover:text-white transition-colors">
                  {company.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-6">Follow Us</h4>
            <a
              href="https://instagram.com/sumerusolution"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass hover:bg-white/10 transition-colors"
            >
              <InstagramIcon className="w-5 h-5" />
              <span className="font-body text-sm">@sumerusolution</span>
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-white/30">
            © 2026 {company.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#privacy" className="font-body text-xs text-white/30 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="font-body text-xs text-white/30 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ============== PRIVACY PAGE ==============
function Privacy() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display text-4xl font-bold mb-8">Privacy Policy</h1>
        <div className="prose prose-invert">
          <p className="font-body text-white/70 leading-relaxed mb-6">
            At Sumeru Solution, we value your privacy. This policy outlines how we collect, use, and protect your information when you visit our website or contact us for solar services.
          </p>
          <p className="font-body text-white/70 leading-relaxed">
            We collect information you provide directly to us, such as name, email, phone number when you fill out our contact form. We use this information to respond to your inquiries and provide solar energy services.
          </p>
        </div>
      </div>
    </div>
  )
}

// ============== TERMS PAGE ==============
function Terms() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display text-4xl font-bold mb-8">Terms of Service</h1>
        <div className="prose prose-invert">
          <p className="font-body text-white/70 leading-relaxed mb-6">
            By accessing this website, you agree to be bound by these terms. If you do not agree to any part of these terms, please do not use our website.
          </p>
          <p className="font-body text-white/70 leading-relaxed">
            The content on this website is for general information purposes only. All solar services quotes provided are estimates and subject to final site assessment.
          </p>
        </div>
      </div>
    </div>
  )
}

// ============== MAIN APP ==============
export default function App() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      <Routes>
        <Route path="/" element={
          <>
            <Navbar />
            <Hero />
            <Features />
            <Pillars />
            <Protocol />
            <ServicesGrid />
            <TrustSignals />
            <ContactForm />
            <Footer />
          </>
        } />
        <Route path="/privacy" element={<><Navbar /><Privacy /><Footer /></>} />
        <Route path="/terms" element={<><Navbar /><Terms /><Footer /></>} />
      </Routes>
    </div>
  )
}