'use client'

import { useEffect, useId, useState } from 'react'
import { AlertCircle, Check, CheckCircle2, Loader2, MessageCircle } from 'lucide-react'
import { contact, whatsappLink } from '@/data/site'

const NEEDS = ['Online store', 'Business website', 'Web or mobile app', 'Not sure yet']
const TIMELINES = ['As soon as possible', 'Within a month', 'No rush']
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const DRAFT_KEY = 'quote-draft'
const DRAFT_TTL = 7 * 24 * 60 * 60 * 1000

type Draft = { name: string; email: string; business: string; needs: string[]; timeline: string; message: string }
const empty: Draft = { name: '', email: '', business: '', needs: [], timeline: '', message: '' }

const inputCls = (invalid: boolean) =>
  `w-full rounded-[10px] border bg-white px-4 py-3 text-base text-[#2E0E1D] outline-none transition-colors duration-150 placeholder:text-[#8A6A76] focus:ring-2 dark:bg-[#11070D] dark:text-brand-cream dark:placeholder:text-[#B88E7D] ${
    invalid ? 'border-red-600 focus:ring-red-600/30 dark:border-red-400' : 'border-line focus:border-brand-terra-ink focus:ring-brand-terra/20'
  }`

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-[15px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-terra-ink focus-visible:ring-offset-2 ${
        on ? 'bg-ink text-surface' : 'border border-line text-ink hover:border-ink'
      }`}
    >
      {on && <Check size={15} aria-hidden="true" />}
      {children}
    </button>
  )
}

export function QuoteForm() {
  const id = useId()
  const [d, setD] = useState<Draft>(empty)
  const [touched, setTouched] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [honeypot, setHoneypot] = useState('')

  // Restore an unsent draft (kept for 7 days) so nobody has to retype
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY)
      if (!raw) return
      const saved = JSON.parse(raw) as { at: number; draft: Draft }
      if (Date.now() - saved.at < DRAFT_TTL) setD({ ...empty, ...saved.draft })
      else localStorage.removeItem(DRAFT_KEY)
    } catch {
      /* storage unavailable or corrupt: start fresh */
    }
  }, [])

  useEffect(() => {
    if (status === 'sent') return
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ at: Date.now(), draft: d }))
    } catch {
      /* ignore */
    }
  }, [d, status])

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setD((prev) => ({ ...prev, [k]: v }))
  const toggleNeed = (n: string) => set('needs', d.needs.includes(n) ? d.needs.filter((x) => x !== n) : [...d.needs, n])

  const emailValid = EMAIL.test(d.email.trim())
  const emailError = touched && !emailValid ? (d.email ? 'That email doesn’t look right. Check for typos, e.g. name@business.com' : 'We need your email to send your quote.') : ''

  const waText = `Hi Gran Jefe Studio, I would like a quote.\n\nName: ${d.name || '-'}\nBusiness: ${d.business || '-'}\nI need: ${d.needs.join(', ') || '-'}\nTimeline: ${d.timeline || '-'}\n\n${d.message}`

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (!emailValid || status === 'sending') return
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: d.name,
          email: d.email.trim(),
          services: d.needs,
          timeline: d.timeline,
          message: [d.business && `Business: ${d.business}`, d.message].filter(Boolean).join('\n\n'),
          company: honeypot,
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
      try {
        localStorage.removeItem(DRAFT_KEY)
      } catch {
        /* ignore */
      }
    } catch {
      // Keep everything they typed so they can retry or switch to WhatsApp
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="rounded-[20px] border border-brand-teal/40 bg-brand-mint p-8 text-center text-[#0B3B2C] dark:bg-[#12302A] dark:text-brand-mint">
        <CheckCircle2 size={40} className="mx-auto text-brand-teal" aria-hidden="true" />
        <h2 className="mt-4 font-display text-[28px] font-bold">Thanks{d.name ? `, ${d.name.split(' ')[0]}` : ''}. We&rsquo;ve got it.</h2>
        <p className="mx-auto mt-3 max-w-[44ch] text-[17px] leading-relaxed">
          We&rsquo;ll reply to <strong>{d.email}</strong> {contact.responseTime} with a plan and a fixed quote.
        </p>
        <button
          type="button"
          onClick={() => {
            setD(empty)
            setTouched(false)
            setStatus('idle')
          }}
          className="mt-6 inline-flex min-h-11 items-center rounded px-2 text-[15px] font-bold underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
        >
          Send another enquiry
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="mb-2 block text-[15px] font-bold text-ink">
            Your name
          </label>
          <input id={`${id}-name`} autoComplete="name" value={d.name} onChange={(e) => set('name', e.target.value)} placeholder="e.g. Amaka Obi" className={inputCls(false)} />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="mb-2 block text-[15px] font-bold text-ink">
            Email <span className="font-normal text-ink-soft">(required)</span>
          </label>
          <input
            id={`${id}-email`}
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            value={d.email}
            onChange={(e) => set('email', e.target.value)}
            onBlur={() => setTouched(true)}
            aria-invalid={!!emailError}
            aria-describedby={emailError ? `${id}-email-error` : undefined}
            placeholder="name@business.com"
            className={inputCls(!!emailError)}
          />
          {emailError && (
            <p id={`${id}-email-error`} className="mt-2 flex items-start gap-1.5 text-sm text-red-700 dark:text-red-400">
              <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              {emailError}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`${id}-business`} className="mb-2 block text-[15px] font-bold text-ink">
          What does your business do?
        </label>
        <input id={`${id}-business`} value={d.business} onChange={(e) => set('business', e.target.value)} placeholder="e.g. We sell handmade bags in Lagos" className={inputCls(false)} />
      </div>

      <fieldset>
        <legend className="mb-3 text-[15px] font-bold text-ink">What do you need? <span className="font-normal text-ink-soft">(pick any)</span></legend>
        <div className="flex flex-wrap gap-2">
          {NEEDS.map((n) => (
            <Chip key={n} on={d.needs.includes(n)} onClick={() => toggleNeed(n)}>
              {n}
            </Chip>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-[15px] font-bold text-ink">When would you like it?</legend>
        <div className="flex flex-wrap gap-2">
          {TIMELINES.map((t) => (
            <Chip key={t} on={d.timeline === t} onClick={() => set('timeline', d.timeline === t ? '' : t)}>
              {t}
            </Chip>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor={`${id}-message`} className="mb-2 block text-[15px] font-bold text-ink">
          Anything else? <span className="font-normal text-ink-soft">(optional)</span>
        </label>
        <textarea
          id={`${id}-message`}
          rows={4}
          value={d.message}
          onChange={(e) => set('message', e.target.value)}
          placeholder="Sites you like, what is not working today, a deadline you are aiming for..."
          className={`${inputCls(false)} resize-y`}
        />
      </div>

      {/* Honeypot: hidden from people and assistive tech, catches form-filling bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </label>
      </div>

      {status === 'error' && (
        <div role="alert" className="flex items-start gap-2 rounded-[10px] border border-red-600/30 bg-red-50 p-4 text-[15px] text-red-800 dark:bg-red-950/40 dark:text-red-300">
          <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
          We couldn&rsquo;t send that just now. Your answers are saved. Please try again, or send them on WhatsApp instead.
        </div>
      )}

      <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-brand-terra px-7 text-base font-bold text-white transition-[background-color,transform] duration-150 hover:bg-[#B82A00] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-terra-ink focus-visible:ring-offset-2"
        >
          {status === 'sending' ? (
            <>
              <Loader2 size={18} className="animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            'Get my custom quote'
          )}
        </button>
        <a
          href={whatsappLink(waText)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded text-base font-bold text-ink underline-offset-[6px] decoration-2 decoration-brand-teal hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
        >
          <MessageCircle size={18} className="text-brand-teal" aria-hidden="true" />
          Send on WhatsApp instead
        </a>
      </div>
    </form>
  )
}
