'use client'

import { useEffect, useState, useRef } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import {
  Phone, MessageCircle, Mail, MapPin, Menu, X, ArrowRight, ChevronRight,
  Shield, Zap, Award, Users, Globe, Clock, Lock, HeartHandshake,
  CreditCard, FileText, Plane, Hotel, Bus, Car, IdCard, ShieldCheck,
  Building2, Receipt, Briefcase, FileCheck, Wallet, Send,
  Star, CheckCircle2, Sparkles, TrendingUp, ChevronDown,
  PhoneCall, Headphones, Stamp, FileSignature,
  Megaphone, Gavel, ScrollText
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { toast } from 'sonner'

const COMPANY = {
  name: 'Shukla Enterprises',
  founder: 'Sumit Shukla',
  gst: '07IMSPS7376R1ZC',
  phone: '+91 89208 25390',
  phone2: '+91 97162 83041',
  whatsapp: '918920825390',
  waText: 'Hi%20Shukla%20Enterprises%2C%20I%20would%20like%20to%20enquire%20about%20your%20services.',
  email: 'info@shuklaenterprises.in',
  address: '3829/7 Shop No. 3, Old Plot 70, In Front of Metro Pillar 233, Kanhaiya Nagar, Tri Nagar, Delhi – 110035, India',
  founderPhoto: '/sumit_portrait.jpg',
}

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

const DOMESTIC_SERVICES = [
  { icon: IdCard, title: 'PAN Card', desc: 'Apply, Correction & Renewal', color: 'from-blue-500 to-blue-700' },
  { icon: FileCheck, title: 'Aadhaar Correction', desc: 'Update name, address, mobile', color: 'from-indigo-500 to-indigo-700' },
  { icon: Stamp, title: 'Passport Apply', desc: 'Normal & Tatkal services', color: 'from-cyan-500 to-blue-700' },
  { icon: Plane, title: 'Flight Booking', desc: 'Domestic flight tickets', color: 'from-sky-500 to-blue-700' },
  { icon: Hotel, title: 'Hotel Booking', desc: 'Best price hotel reservations', color: 'from-blue-500 to-indigo-700' },
  { icon: Bus, title: 'Bus Booking', desc: 'Pan-India bus tickets', color: 'from-violet-500 to-blue-700' },
  { icon: Car, title: 'Cab / Car Booking', desc: 'Outstation & airport cabs', color: 'from-blue-600 to-purple-700' },
  { icon: FileSignature, title: 'Driving License', desc: 'New & renewal assistance', color: 'from-indigo-500 to-blue-700' },
  { icon: ShieldCheck, title: 'Police Verification', desc: 'Domestic PCC services', color: 'from-blue-500 to-cyan-700' },
  { icon: Receipt, title: 'GST Registration', desc: 'New GST number & filing', color: 'from-blue-700 to-indigo-700' },
  { icon: FileText, title: 'ITR Filing', desc: 'Income tax returns expertly filed', color: 'from-sky-600 to-blue-800' },
  { icon: Building2, title: 'Pvt Ltd Company', desc: 'Company registration & ROC', color: 'from-indigo-600 to-blue-800' },
  { icon: Briefcase, title: 'Government Forms', desc: 'All online govt form services', color: 'from-blue-500 to-violet-700' },
  { icon: CreditCard, title: 'Credit Card to Bank', desc: 'Transfer assistance, fast & safe', color: 'from-cyan-500 to-indigo-700' },
  { icon: Megaphone, title: 'Digital Marketing', desc: 'SEO, social media & ads campaigns', color: 'from-amber-500 to-yellow-600' },
  { icon: Gavel, title: 'GEM Tender', desc: 'Government e-Marketplace tender bidding', color: 'from-yellow-500 to-amber-700' },
  { icon: ScrollText, title: 'GEM Assistance', desc: 'GEM seller registration & catalog setup', color: 'from-amber-400 to-orange-600' },
]

const INTERNATIONAL_SERVICES = [
  { icon: Plane, title: 'International Flight', desc: 'Worldwide flight bookings at best fares', color: 'from-amber-400 to-orange-600' },
  { icon: Car, title: 'International Cab', desc: 'Cab booking abroad — Canada, UAE & more', color: 'from-amber-500 to-rose-600' },
  { icon: ShieldCheck, title: 'Canada Police Verification', desc: 'For Indian immigrants to Canada', color: 'from-yellow-500 to-amber-700' },
  { icon: Stamp, title: 'Passport Renewal', desc: 'International passport renewal support', color: 'from-orange-500 to-amber-700' },
  { icon: Globe, title: 'Immigration Support', desc: 'Documentation & advisory assistance', color: 'from-amber-400 to-yellow-700' },
]

const WHY_US = [
  { icon: Zap, title: 'Fast Processing', desc: 'Quick turnaround for all applications & paperwork.' },
  { icon: HeartHandshake, title: 'Trusted Assistance', desc: 'Experienced advisors guide you end-to-end.' },
  { icon: Wallet, title: 'Affordable Pricing', desc: 'Transparent fees with no hidden charges.' },
  { icon: Headphones, title: 'Professional Support', desc: 'Dedicated support team for every customer.' },
  { icon: Lock, title: 'Secure Documentation', desc: 'Bank-grade security for your sensitive papers.' },
  { icon: PhoneCall, title: 'Online & Offline', desc: 'Apply online or visit our Delhi office.' },
  { icon: Globe, title: 'International Reach', desc: 'Specialised immigration & overseas help.' },
  { icon: Star, title: 'Customer First', desc: '5-star rated customer satisfaction record.' },
]

const PROCESS_STEPS = [
  { icon: MessageCircle, title: 'Contact Us', desc: 'Reach out via WhatsApp, call, or our inquiry form.' },
  { icon: Send, title: 'Share Documents', desc: 'Securely share required documents online.' },
  { icon: ShieldCheck, title: 'Verification', desc: 'Our experts verify and validate every detail.' },
  { icon: Sparkles, title: 'Processing', desc: 'We file & process with the right authority.' },
  { icon: Award, title: 'Successful Delivery', desc: 'Receive your approved document — fast & hassle-free.' },
]

const TESTIMONIALS = [
  { name: 'Rohan Sharma', role: 'IT Professional, Delhi', text: 'Got my passport via Tatkal in under a week. Sumit ji and his team are extremely professional and responsive.', rating: 5 },
  { name: 'Priya Verma', role: 'Entrepreneur, Noida', text: 'GST registration and ITR filing — both done flawlessly. Shukla Enterprises saved me hours of paperwork.', rating: 5 },
  { name: 'Amit Kapoor', role: 'Software Engineer, Toronto', text: 'Canada police verification was super smooth. They handled everything remotely. Highly recommended for immigrants!', rating: 5 },
  { name: 'Neha Singh', role: 'Homemaker, Tri Nagar', text: 'Aadhaar correction and PAN linking done in one visit. Friendly staff and very transparent pricing.', rating: 5 },
  { name: 'Vikram Mehta', role: 'Travel Agent, Mumbai', text: 'My go-to partner for international flight & visa documentation. Reliable and quick every single time.', rating: 5 },
  { name: 'Ananya Iyer', role: 'Doctor, Bengaluru', text: 'Pvt Ltd company registration was effortless with their guidance. Truly a one-stop digital service partner.', rating: 5 },
]

const FAQS = [
  { q: 'What services does Shukla Enterprises provide?', a: 'We provide a complete suite of government documentation services (PAN, Aadhaar, Passport, Driving License, Police Verification), financial services (GST, ITR, Company Registration), travel bookings (flights, hotels, cabs, bus) and international assistance including Canada police verification and immigration documentation.' },
  { q: 'How long does passport processing take?', a: 'Normal passport typically takes 15-30 working days, while Tatkal passports can be processed in 3-7 working days subject to police verification and government processing timelines.' },
  { q: 'Do you offer international assistance?', a: 'Yes. We handle international flight bookings, international cab bookings, Canada police verification for Indian immigrants, passport renewals abroad, and complete immigration documentation support.' },
  { q: 'Is my data and documentation secure?', a: 'Absolutely. All documents are handled under strict confidentiality, securely stored, and shared only with the relevant authorities. We follow bank-grade security practices.' },
  { q: 'What are your charges?', a: 'Our service fees are transparent and affordable. Every quotation is shared upfront with no hidden charges. WhatsApp us for an instant estimate based on your requirement.' },
  { q: 'Where is your office located?', a: 'Our office is in Kanhaiya Nagar, Tri Nagar, Delhi – 110035, right in front of Metro Pillar 233. You can visit us or get all services done remotely.' },
]

const STATS = [
  { value: '10K+', label: 'Happy Customers' },
  { value: '15+', label: 'Service Categories' },
  { value: '99%', label: 'Success Rate' },
  { value: '24/7', label: 'Support Available' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }
  })
}

// ==================== NAV ====================
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-2.5' : 'py-4'}`}
    >
      <div className={`mx-auto max-w-7xl px-4 transition-all duration-500 ${scrolled ? 'mt-2' : 'mt-3'}`}>
        <div className={`flex items-center justify-between rounded-2xl px-4 sm:px-6 py-3 ${scrolled ? 'glass-strong shadow-2xl' : 'glass'}`}>
          <a href="#home" className="flex items-center gap-2.5">
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#1a1a1a] to-black flex items-center justify-center font-display text-lg font-bold shadow-lg shadow-amber-500/20 border border-amber-400/40">
              <span className="bg-gradient-to-br from-amber-200 via-yellow-400 to-amber-600 bg-clip-text text-transparent">S</span>
              <div className="absolute inset-0 rounded-xl ring-1 ring-amber-400/30" />
            </div>
            <div className="leading-tight">
              <div className="font-display text-base sm:text-lg font-bold bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600 bg-clip-text text-transparent">Shukla Enterprises</div>
              <div className="text-[10px] text-amber-300/70 -mt-0.5 hidden sm:block">Documentation • Travel • International</div>
            </div>
          </a>
          <div className="hidden lg:flex items-center gap-1">
            {NAV.map(n => (
              <a key={n.href} href={n.href} className="px-3.5 py-2 text-sm text-white/70 hover:text-white transition-colors rounded-lg hover:bg-white/5">{n.label}</a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <a href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex">
              <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white border-0 shadow-lg shadow-blue-500/30 rounded-xl">
                <MessageCircle className="w-4 h-4 mr-1.5" /> WhatsApp
              </Button>
            </a>
            <button onClick={() => setOpen(!open)} className="lg:hidden p-2 text-white">
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-2 glass-strong rounded-2xl overflow-hidden"
            >
              <div className="py-2">
                {NAV.map(n => (
                  <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="flex items-center justify-between px-5 py-3 text-white/80 hover:bg-white/5 hover:text-white">
                    {n.label} <ChevronRight className="w-4 h-4 opacity-50" />
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}

// ==================== HERO ====================
function Hero() {
  const { scrollY } = useScroll()
  const yBg = useTransform(scrollY, [0, 800], [0, 200])
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
      {/* Backdrop */}
      <motion.div style={{ y: yBg }} className="absolute inset-0 bg-grid" />
      <div className="absolute top-20 -left-20 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 grid lg:grid-cols-12 gap-10 items-center w-full">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs sm:text-sm text-blue-100/90">Trusted by 10,000+ customers across India</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-balance"
          >
            India's <span className="gradient-text">Trusted Digital</span> Documentation & Travel Service Partner
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 text-lg sm:text-xl text-white/70 max-w-2xl leading-relaxed"
          >
            Fast, reliable & professional online services for <span className="text-white">PAN Card, Aadhaar, Passport, Travel Booking, GST, ITR, Visa</span> & International Assistance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex flex-col sm:flex-row gap-3"
          >
            <a href="#contact">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl px-7 py-6 text-base font-semibold glow-blue group">
                Apply Now <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </a>
            <a href={`https://wa.me/${COMPANY.whatsapp}?text=${COMPANY.waText}`} target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="glass border-white/15 hover:bg-white/10 text-white rounded-xl px-7 py-6 text-base font-semibold">
                <MessageCircle className="w-5 h-5 mr-2 text-emerald-400" /> Contact on WhatsApp
              </Button>
            </a>
          </motion.div>

          {/* trust strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {STATS.map((s, i) => (
              <div key={i} className="glass rounded-xl px-4 py-3">
                <div className="text-2xl sm:text-3xl font-bold gradient-text">{s.value}</div>
                <div className="text-xs text-white/60 mt-0.5">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right visual */}
        <div className="lg:col-span-5 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            {/* Mock Dashboard Card */}
            <div className="relative gradient-border p-6 rounded-3xl glass-strong shadow-2xl shadow-blue-500/20">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <div className="text-xs text-blue-300/80">Service Dashboard</div>
                  <div className="text-lg font-semibold">Application Status</div>
                </div>
                <Badge className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">Live</Badge>
              </div>
              <div className="space-y-3">
                {[
                  { icon: Stamp, name: 'Passport — Tatkal', status: 'Approved', color: 'emerald' },
                  { icon: Receipt, name: 'GST Registration', status: 'Processing', color: 'blue' },
                  { icon: Plane, name: 'Flight Booking — DEL→YYZ', status: 'Confirmed', color: 'emerald' },
                  { icon: ShieldCheck, name: 'Canada Police Verif.', status: 'Verified', color: 'emerald' },
                ].map((row, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.12 }}
                    className="flex items-center justify-between rounded-xl bg-white/5 border border-white/10 px-3.5 py-3 hover:bg-white/10 transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500/30 to-indigo-600/30 border border-blue-400/30 flex items-center justify-center">
                        <row.icon className="w-4 h-4 text-blue-300" />
                      </div>
                      <div className="text-sm font-medium">{row.name}</div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-md ${row.color === 'emerald' ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30' : 'bg-blue-500/15 text-blue-300 border border-blue-500/30'}`}>
                      {row.status}
                    </span>
                  </motion.div>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between glass rounded-xl px-3.5 py-3">
                <div className="flex items-center gap-2 text-xs text-white/70"><Sparkles className="w-3.5 h-3.5 text-amber-300" /> 100% Secure & Verified</div>
                <TrendingUp className="w-4 h-4 text-emerald-300" />
              </div>
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-5 -left-5 glass rounded-2xl px-3.5 py-2.5 shadow-lg"
            >
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-300" />
                <div>
                  <div className="text-xs text-white/60">Rated</div>
                  <div className="text-sm font-semibold">4.9 / 5</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity }}
              className="absolute -bottom-5 -right-2 glass rounded-2xl px-3.5 py-2.5 shadow-lg"
            >
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-emerald-300" />
                <div>
                  <div className="text-xs text-white/60">GST Verified</div>
                  <div className="text-[10px] font-mono text-white/80">{COMPANY.gst}</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1 text-white/40">
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </div>
    </section>
  )
}

// ==================== MARQUEE ====================
function TrustMarquee() {
  const items = ['PAN Card', 'Aadhaar', 'Passport (Tatkal)', 'GST Registration', 'ITR Filing', 'Flight Booking', 'Hotel Booking', 'Driving License', 'Canada PCC', 'Immigration', 'Pvt Ltd Co.', 'Visa Assistance']
  return (
    <div className="relative py-6 border-y border-white/5 bg-white/[0.02] overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...items, ...items].map((it, i) => (
          <div key={i} className="flex items-center gap-3 mx-6 text-white/40">
            <CheckCircle2 className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-medium tracking-wide">{it}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ==================== ABOUT ====================
function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}
          className="relative"
        >
          <div className="relative gradient-border rounded-3xl overflow-hidden bg-gradient-to-br from-[#0a0d1e] via-[#0d1126] to-[#0a0d1e]">
            <picture>
              <source srcSet="/sumit_portrait.webp" type="image/webp" />
              <img
                src="/sumit_portrait.jpg"
                alt="Sumit Shukla — Founder, Shukla Enterprises"
                width={900}
                height={1080}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full h-[420px] sm:h-[480px] lg:h-[560px] object-cover object-top"
                style={{ display: 'block', backgroundColor: '#0a0d1e' }}
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                  const next = e.currentTarget.parentElement?.nextElementSibling
                  if (next) next.classList.remove('hidden')
                }}
              />
            </picture>
            {/* Fallback if image fails */}
            <div className="hidden absolute inset-0 flex-col items-center justify-center text-center p-8">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-300 to-yellow-700 flex items-center justify-center font-bold text-3xl text-black shadow-2xl shadow-amber-500/30 mb-4">SS</div>
              <div className="font-display text-2xl text-amber-300">Sumit Shukla</div>
              <div className="text-sm text-white/60">Founder & CEO</div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#05060f] via-transparent to-transparent pointer-events-none" />
            <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 glass-strong rounded-full px-3 py-1 border border-amber-400/30">
              <Award className="w-3.5 h-3.5 text-amber-300" />
              <span className="text-[11px] font-medium text-amber-100">Founder &amp; CEO</span>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="absolute -bottom-6 -right-4 sm:right-6 glass-strong rounded-2xl p-5 shadow-2xl max-w-[280px] border border-amber-400/20"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-amber-300 via-yellow-500 to-amber-700 flex items-center justify-center font-bold text-black shadow-lg shadow-amber-500/30">SS</div>
              <div>
                <div className="text-sm font-semibold">{COMPANY.founder}</div>
                <div className="text-xs text-amber-300/80">Founder & CEO</div>
              </div>
            </div>
            <p className="text-xs text-white/70 italic leading-relaxed">"Your trusted documentation & travel partner — built on speed, trust & service."</p>
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1.5 mb-5">
            <Sparkles className="w-3.5 h-3.5 text-blue-300" />
            <span className="text-xs text-blue-100">About Shukla Enterprises</span>
          </motion.div>
          <motion.h2 variants={fadeUp} custom={1} className="font-display text-4xl sm:text-5xl font-bold leading-tight">
            A Delhi-based <span className="gradient-text">digital service partner</span> trusted by thousands.
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} className="mt-5 text-white/70 leading-relaxed text-lg">
            Shukla Enterprises is a Delhi-based digital service provider helping customers with <span className="text-white">government documentation, financial services, travel bookings, immigration support and international assistance</span> with fast and professional service.
          </motion.p>
          <motion.div variants={fadeUp} custom={3} className="mt-7 grid sm:grid-cols-2 gap-3">
            {[
              { icon: Headphones, text: 'Experienced support team' },
              { icon: HeartHandshake, text: 'Trusted customer handling' },
              { icon: Globe, text: 'Complete online processing' },
              { icon: Lock, text: 'Secure document handling' },
              { icon: Zap, text: 'Fast approvals assistance' },
              { icon: Award, text: 'GST registered: 07IMSPS7376R1ZC' },
            ].map((f, i) => (
              <div key={i} className="flex items-center gap-3 glass rounded-xl px-4 py-3">
                <div className="w-9 h-9 rounded-lg bg-blue-500/15 border border-blue-400/30 flex items-center justify-center">
                  <f.icon className="w-4 h-4 text-blue-300" />
                </div>
                <span className="text-sm text-white/85">{f.text}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

// ==================== SERVICES ====================
function ServiceCard({ item, i }) {
  const Icon = item.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
      whileHover={{ y: -6 }}
      className="group relative"
    >
      <div className="relative h-full gradient-border rounded-2xl p-5 glass overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10">
        <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500`} />
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <h3 className="font-semibold text-base mb-1">{item.title}</h3>
        <p className="text-xs text-white/60 leading-relaxed">{item.desc}</p>
        <div className="mt-4 flex items-center gap-1.5 text-xs text-blue-300 opacity-0 group-hover:opacity-100 transition-opacity">
          Apply now <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </motion.div>
  )
}

function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-dots opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="text-center mb-14">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1.5 mb-4">
            <Briefcase className="w-3.5 h-3.5 text-blue-300" />
            <span className="text-xs text-blue-100">Our Services</span>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-display text-4xl sm:text-5xl font-bold">
            Complete <span className="gradient-text">Documentation & Travel</span> Solutions
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-4 text-white/60 max-w-2xl mx-auto">
            From PAN cards to international immigration — we handle every step with speed, security & professional care.
          </motion.p>
        </div>

        {/* Domestic */}
        <div className="flex items-center gap-3 mb-6">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
          <Badge className="bg-blue-500/15 text-blue-200 border border-blue-500/40">🇮🇳 Domestic Services</Badge>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {DOMESTIC_SERVICES.map((s, i) => <ServiceCard key={i} item={s} i={i} />)}
        </div>

        {/* International */}
        <div className="flex items-center gap-3 mb-6 mt-16">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
          <Badge className="bg-amber-500/15 text-amber-200 border border-amber-500/40">🌍 International Services</Badge>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {INTERNATIONAL_SERVICES.map((s, i) => <ServiceCard key={i} item={s} i={i} />)}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mt-16 relative overflow-hidden gradient-border rounded-3xl glass-strong p-8 sm:p-10"
        >
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-blue-600/30 blur-3xl" />
          <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold">Get Your Work Done <span className="gradient-text">Fast & Professionally</span></h3>
              <p className="mt-2 text-white/60 text-sm sm:text-base">Connect now and our team will get back within minutes.</p>
            </div>
            <div className="flex gap-2.5">
              <a href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl"><MessageCircle className="w-4 h-4 mr-2" /> WhatsApp</Button>
              </a>
              <a href={`tel:${COMPANY.phone}`}>
                <Button size="lg" variant="outline" className="glass border-white/15 hover:bg-white/10 text-white rounded-xl"><Phone className="w-4 h-4 mr-2" /> Call Now</Button>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ==================== WHY US ====================
function WhyUs() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-14">
          <Badge className="bg-blue-500/15 text-blue-200 border border-blue-500/40 mb-4">Why Choose Us</Badge>
          <h2 className="font-display text-4xl sm:text-5xl font-bold">Built on <span className="gradient-text">Trust, Speed</span> & Service Excellence</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WHY_US.map((w, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }} transition={{ delay: i * 0.05, duration: 0.5 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group relative gradient-border rounded-2xl glass p-6 overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-blue-600/0 group-hover:bg-blue-600/30 blur-2xl transition-all duration-500" />
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/30 to-indigo-700/30 border border-blue-400/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <w.icon className="w-5 h-5 text-blue-300" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{w.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{w.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ==================== PROCESS ====================
function Process() {
  return (
    <section id="process" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="text-center mb-14">
          <Badge className="bg-blue-500/15 text-blue-200 border border-blue-500/40 mb-4">Simple 5-Step Process</Badge>
          <h2 className="font-display text-4xl sm:text-5xl font-bold">How We <span className="gradient-text">Get It Done</span></h2>
        </div>
        <div className="relative">
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-blue-500/60 to-transparent" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
            {PROCESS_STEPS.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-xl" />
                  <div className="relative w-24 h-24 rounded-full glass-strong border border-blue-400/30 flex items-center justify-center shadow-2xl">
                    <s.icon className="w-9 h-9 text-blue-300" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center font-bold text-sm shadow-lg">{i + 1}</div>
                </div>
                <h3 className="mt-5 font-semibold text-lg">{s.title}</h3>
                <p className="mt-2 text-sm text-white/60 max-w-[200px]">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ==================== TESTIMONIALS ====================
function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-14">
          <Badge className="bg-blue-500/15 text-blue-200 border border-blue-500/40 mb-4">Customer Reviews</Badge>
          <h2 className="font-display text-4xl sm:text-5xl font-bold">Loved by <span className="gradient-text">10,000+ Customers</span></h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }} transition={{ delay: (i % 3) * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="relative gradient-border rounded-2xl glass p-6"
            >
              <div className="flex items-center gap-1 mb-3">
                {[...Array(t.rating)].map((_, j) => <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-sm text-white/80 leading-relaxed">"{t.text}"</p>
              <div className="mt-5 flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center font-semibold text-sm">
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-white/50">{t.role}</div>
                </div>
                <div className="ml-auto text-[10px] text-white/40 flex items-center gap-1">
                  <svg viewBox="0 0 48 48" className="w-4 h-4"><path fill="#4285F4" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#34A853" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#EA4335" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
                  Google Review
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ==================== FAQ ====================
function FAQ() {
  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <Badge className="bg-blue-500/15 text-blue-200 border border-blue-500/40 mb-4">FAQ</Badge>
          <h2 className="font-display text-4xl sm:text-5xl font-bold">Frequently Asked <span className="gradient-text">Questions</span></h2>
        </div>
        <Accordion type="single" collapsible className="space-y-3">
          {FAQS.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="glass rounded-2xl border border-white/10 px-5">
              <AccordionTrigger className="text-left text-base font-medium hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="text-white/70 leading-relaxed">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

// ==================== CONTACT ====================
function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' })
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.phone) {
      toast.error('Please enter your name and phone number')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (res.ok) {
        toast.success('Inquiry submitted! We\'ll contact you shortly.')
        setForm({ name: '', phone: '', email: '', service: '', message: '' })
      } else {
        toast.error(data.error || 'Could not submit. Try WhatsApp.')
      }
    } catch {
      toast.error('Network error. Please try WhatsApp.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <Badge className="bg-blue-500/15 text-blue-200 border border-blue-500/40 mb-4">Get In Touch</Badge>
          <h2 className="font-display text-4xl sm:text-5xl font-bold">Let's Get Your <span className="gradient-text">Work Done</span></h2>
          <p className="mt-4 text-white/60 max-w-xl mx-auto">Reach out via WhatsApp, phone, email or fill the form below. We respond within minutes.</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Info cards */}
          <div className="lg:col-span-2 space-y-4">
            <div className="gradient-border rounded-2xl glass p-5 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center shrink-0"><MapPin className="w-5 h-5 text-blue-300" /></div>
              <div>
                <div className="text-xs text-white/50 mb-1">Office Address</div>
                <div className="text-sm text-white/90 leading-relaxed">{COMPANY.address}</div>
              </div>
            </div>
            <div className="gradient-border rounded-2xl glass p-5 flex items-start gap-4 hover:bg-white/5 transition">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center shrink-0"><Phone className="w-5 h-5 text-emerald-300" /></div>
              <div className="flex-1">
                <div className="text-xs text-white/50 mb-1">Call Us</div>
                <a href={`tel:${COMPANY.phone}`} className="text-base font-semibold block hover:text-emerald-300 transition">{COMPANY.phone}</a>
                <a href={`tel:${COMPANY.phone2}`} className="text-base font-semibold block hover:text-emerald-300 transition">{COMPANY.phone2}</a>
              </div>
            </div>
            <a href={`mailto:${COMPANY.email}`} className="block">
              <div className="gradient-border rounded-2xl glass p-5 flex items-start gap-4 hover:bg-white/5 transition">
                <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center shrink-0"><Mail className="w-5 h-5 text-blue-300" /></div>
                <div>
                  <div className="text-xs text-white/50 mb-1">Email Us</div>
                  <div className="text-base font-semibold">{COMPANY.email}</div>
                </div>
              </div>
            </a>
            <a href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer" className="block">
              <div className="gradient-border rounded-2xl glass p-5 flex items-start gap-4 hover:bg-white/5 transition">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center shrink-0"><MessageCircle className="w-5 h-5 text-emerald-300" /></div>
                <div>
                  <div className="text-xs text-white/50 mb-1">WhatsApp</div>
                  <div className="text-base font-semibold">+{COMPANY.whatsapp}</div>
                </div>
              </div>
            </a>
            <div className="gradient-border rounded-2xl glass p-5 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center shrink-0"><Receipt className="w-5 h-5 text-amber-300" /></div>
              <div>
                <div className="text-xs text-white/50 mb-1">GST Number</div>
                <div className="text-sm font-mono font-semibold">{COMPANY.gst}</div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <Card className="gradient-border bg-transparent border-0 rounded-3xl glass-strong p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold mb-1">Send an Inquiry</h3>
              <p className="text-sm text-white/60 mb-6">Fill the form and our team will reach out shortly.</p>
              <form onSubmit={submit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-white/60 mb-1.5 block">Full Name *</label>
                    <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Rohan Sharma" className="bg-white/5 border-white/10 text-white placeholder:text-white/30 h-11 rounded-xl" />
                  </div>
                  <div>
                    <label className="text-xs text-white/60 mb-1.5 block">Phone Number *</label>
                    <Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 9XXXXXXXXX" className="bg-white/5 border-white/10 text-white placeholder:text-white/30 h-11 rounded-xl" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-white/60 mb-1.5 block">Email</label>
                    <Input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" className="bg-white/5 border-white/10 text-white placeholder:text-white/30 h-11 rounded-xl" />
                  </div>
                  <div>
                    <label className="text-xs text-white/60 mb-1.5 block">Service Required</label>
                    <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })} className="w-full bg-white/5 border border-white/10 text-white h-11 rounded-xl px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="" className="bg-[#0a0d1e]">Select a service…</option>
                      {[...DOMESTIC_SERVICES, ...INTERNATIONAL_SERVICES].map(s => <option key={s.title} value={s.title} className="bg-[#0a0d1e]">{s.title}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-white/60 mb-1.5 block">Message</label>
                  <Textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell us about your requirement..." rows={4} className="bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-xl resize-none" />
                </div>
                <Button type="submit" disabled={loading} size="lg" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl py-6 text-base font-semibold glow-blue">
                  {loading ? 'Sending…' : (<>Submit Inquiry <Send className="w-4 h-4 ml-2" /></>)}
                </Button>
              </form>
            </Card>
          </div>
        </div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mt-10 gradient-border rounded-3xl overflow-hidden glass"
        >
          <iframe
            title="Shukla Enterprises Location"
            src="https://www.google.com/maps?q=Kanhaiya+Nagar+Tri+Nagar+Delhi+110035&output=embed"
            width="100%" height="380" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            style={{ border: 0, filter: 'invert(0.92) hue-rotate(180deg)' }}
          />
        </motion.div>
      </div>
    </section>
  )
}

// ==================== FOOTER ====================
function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-black/40 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#1a1a1a] to-black border border-amber-400/40 flex items-center justify-center font-display text-lg font-bold shadow-lg shadow-amber-500/20">
              <span className="bg-gradient-to-br from-amber-200 via-yellow-400 to-amber-600 bg-clip-text text-transparent">S</span>
            </div>
            <div className="font-display text-lg font-bold bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600 bg-clip-text text-transparent">Shukla Enterprises</div>
          </div>
          <p className="text-sm text-white/60 leading-relaxed">India's trusted digital documentation & travel service partner. Helping you navigate government paperwork, travel and international services with speed and care.</p>
          <div className="flex gap-2.5 mt-5">
            {['facebook', 'instagram', 'twitter', 'linkedin'].map(s => (
              <a key={s} href="#" className="w-9 h-9 rounded-lg glass border border-white/10 flex items-center justify-center hover:bg-white/10 transition">
                <span className="text-xs text-white/70 capitalize">{s[0]}</span>
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm text-white/60">
            {NAV.map(n => <li key={n.href}><a href={n.href} className="hover:text-blue-300 transition">{n.label}</a></li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-white">Popular Services</h4>
          <ul className="space-y-2 text-sm text-white/60">
            {['PAN Card', 'Passport (Tatkal)', 'GST Registration', 'ITR Filing', 'Flight Booking', 'Canada PCC', 'Immigration Support'].map(s => <li key={s}><a href="#services" className="hover:text-blue-300 transition">{s}</a></li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-white">Contact</h4>
          <ul className="space-y-3 text-sm text-white/60">
            <li className="flex gap-2.5"><MapPin className="w-4 h-4 mt-0.5 text-amber-300 shrink-0" /><span>{COMPANY.address}</span></li>
            <li className="flex gap-2.5"><Phone className="w-4 h-4 mt-0.5 text-amber-300 shrink-0" /><div className="flex flex-col"><a href={`tel:${COMPANY.phone}`} className="hover:text-white">{COMPANY.phone}</a><a href={`tel:${COMPANY.phone2}`} className="hover:text-white">{COMPANY.phone2}</a></div></li>
            <li className="flex gap-2.5"><Mail className="w-4 h-4 mt-0.5 text-amber-300 shrink-0" /><a href={`mailto:${COMPANY.email}`} className="hover:text-white">{COMPANY.email}</a></li>
            <li className="flex gap-2.5"><Receipt className="w-4 h-4 mt-0.5 text-amber-300 shrink-0" /><span className="font-mono">GST: {COMPANY.gst}</span></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-white/40">© {new Date().getFullYear()} {COMPANY.name}. All rights reserved. Founder: {COMPANY.founder}.</p>
        <p className="text-xs text-white/40">Crafted with ❤ in Delhi, India.</p>
      </div>
    </footer>
  )
}

// ==================== FLOATING WHATSAPP ====================
function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${COMPANY.whatsapp}?text=${COMPANY.waText}`}
      target="_blank" rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 group"
      aria-label="WhatsApp Shukla Enterprises"
    >
      <div className="relative">
        <div className="absolute inset-0 rounded-full pulse-ring" />
        <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] flex items-center justify-center shadow-2xl shadow-emerald-500/40 group-hover:scale-110 transition-transform">
          <svg viewBox="0 0 32 32" className="w-7 h-7 sm:w-8 sm:h-8 fill-white"><path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.4-.545-.484-1.064-1.04-1.474-1.638-.198-.288-.354-.5-.354-.71v-.115c.024-.42.224-.617.45-.83.226-.213.473-.443.667-.792.115-.207.198-.4.198-.625a.7.7 0 0 0-.05-.265c-.115-.265-.493-1.205-.65-1.6-.116-.292-.298-.31-.41-.31s-.232-.018-.36-.018a.7.7 0 0 0-.5.232c-.602.578-.852 1.32-.852 2.226 0 .85.402 1.668.785 2.27.65 1.027 1.485 1.987 2.452 2.74.967.755 2.05 1.354 3.21 1.795.43.157.83.232 1.182.232.74 0 1.404-.165 1.92-.595.466-.4.74-.91.74-1.572 0-.116-.027-.232-.058-.323-.05-.207-.5-.367-.79-.5-.058-.025-.116-.058-.182-.083zM26.625 5.375A14.99 14.99 0 0 0 16 1C7.715 1 1 7.715 1 16c0 2.625.692 5.225 2.025 7.5L1 31l7.7-2.025A14.965 14.965 0 0 0 16 31c8.285 0 15-6.715 15-15a14.96 14.96 0 0 0-5.375-10.625zM16 28.5c-2.225 0-4.4-.6-6.3-1.7l-.45-.275-4.575 1.2 1.225-4.45-.295-.475A12.43 12.43 0 0 1 3.5 16c0-6.9 5.6-12.5 12.5-12.5S28.5 9.1 28.5 16 22.9 28.5 16 28.5z"/></svg>
        </div>
      </div>
      <div className="absolute right-full top-1/2 -translate-y-1/2 mr-3 whitespace-nowrap bg-white text-black text-xs font-semibold px-3 py-1.5 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition pointer-events-none">
        Chat with us
      </div>
    </a>
  )
}

// ==================== PAGE ====================
function App() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <TrustMarquee />
      <About />
      <Services />
      <WhyUs />
      <Process />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  )
}

export default App
