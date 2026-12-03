import { type FormEvent, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Button } from '@/components/Button'
import { ContactChannels } from '@/components/ContactChannels'
import { FormStatusNotice, HoneypotField } from '@/components/FormStatusNotice'
import { CheckIcon } from '@/components/Icons'
import { PageShell } from '@/components/Layout'
import { EditorialImage, Reveal } from '@/components/Motion'
import { PageHeader } from '@/components/PageHeader'
import { PROJECT_BRIEF_OPTIONS, SITE } from '@/data/portfolio'
import { type SubmissionStatus, submitPortfolioForm } from '@/lib/formSubmission'

const EXPECTATIONS = [
  'Fast response within 24 business hours',
  'Tailored visual communication & engineering',
  'Direct collaboration without agency overhead',
]

export function StartProjectPage() {
  const [searchParams] = useSearchParams()
  const initialService = searchParams.get('service') ?? ''

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState(() =>
    PROJECT_BRIEF_OPTIONS.services.includes(initialService as (typeof PROJECT_BRIEF_OPTIONS.services)[number])
      ? initialService
      : '',
  )
  const [budget, setBudget] = useState('')
  const [timeline, setTimeline] = useState('')
  const [message, setMessage] = useState('')
  const [botcheck, setBotcheck] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState<SubmissionStatus>({ tone: 'idle', message: '' })

  useEffect(() => {
    const paramService = searchParams.get('service') ?? ''
    if (
      paramService &&
      PROJECT_BRIEF_OPTIONS.services.includes(paramService as (typeof PROJECT_BRIEF_OPTIONS.services)[number])
    ) {
      setService(paramService)
    }
  }, [searchParams])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return

    const formData = new FormData(event.currentTarget)

    setSubmitting(true)
    setStatus({ tone: 'info', message: 'Sending your project brief directly to Stephen...' })

    const result = await submitPortfolioForm({
      type: 'project',
      name: String(formData.get('name') ?? name),
      email: String(formData.get('email') ?? email),
      phone: String(formData.get('phone') ?? phone),
      service: String(formData.get('service') ?? service),
      budget: String(formData.get('budget') ?? budget),
      timeline: String(formData.get('timeline') ?? timeline),
      message: String(formData.get('message') ?? message),
      botcheck: String(formData.get('botcheck') ?? botcheck),
    })

    setStatus(result)
    if (result.tone === 'success') {
      setName('')
      setEmail('')
      setPhone('')
      setService('')
      setBudget('')
      setTimeline('')
      setMessage('')
      setBotcheck('')
    }
    setSubmitting(false)
  }

  return (
    <PageShell>
      <PageHeader
        eyebrow="Project Brief"
        title="Start a project with"
        accent="intention."
        intro="Share your goals, scope, timeline, and budget in UGX. I will review your brief and respond with a clear proposed direction or direct consultation."
        actionLabel="General contact page"
        actionTo="/contact"
        imageSrc={SITE.visuals.studioCraft}
        imageAlt="Studio laptop showing structured wireframes alongside brand specification cards"
        imageTag="PROJECT BRIEF"
        imageCaption="Scoped Direction & UGX Estimation"
      />

      <section className="bg-brand-canvas text-brand-navy">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24 lg:px-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              {/* Studio Process Visual Pair */}
              <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <EditorialImage
                  src={SITE.visuals.collaborationBrief}
                  alt="Architectural blueprint sheets and tablet for project discovery"
                  indexTag="01 · DISCOVERY"
                  caption="Scope, Goals & Blueprint"
                  surface="light"
                  parallax
                  aspectClass="aspect-[16/9]"
                />
                <EditorialImage
                  src={SITE.visuals.webUiux}
                  alt="Modular UI/UX and web engineering deliverables on studio displays"
                  indexTag="02 · EXECUTION"
                  caption="Design, Systems & Delivery"
                  surface="light"
                  delay={90}
                  aspectClass="aspect-[16/9]"
                />
              </div>

              <Reveal delay={60}>
                <p className="eyebrow text-brand-action">Working Together</p>
                <h2 className="font-display mt-5 text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
                  Clear process from brief to launch.
                </h2>

                <ul className="mt-7 space-y-4 border-t border-brand-border pt-6">
                  {EXPECTATIONS.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm font-medium text-brand-navy">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-brand-navy text-brand-accent">
                        <CheckIcon />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-10">
                  <ContactChannels />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={100} className="border border-brand-border bg-white p-7 md:p-10">
                <div className="border-b border-brand-border pb-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-action">
                    Scoped Intake
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-semibold tracking-[-0.03em]">
                    Project Brief Details
                  </h3>
                </div>

                <form onSubmit={handleSubmit} className="mt-8" noValidate>
                  <HoneypotField value={botcheck} onChange={setBotcheck} />

                  <div className="mb-6 grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="project-name"
                        className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-brand-navy"
                      >
                        Your name *
                      </label>
                      <input
                        id="project-name"
                        name="name"
                        type="text"
                        required
                        maxLength={100}
                        autoComplete="name"
                        placeholder="e.g. Sarah Namukasa"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="field-input"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="project-email"
                        className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-brand-navy"
                      >
                        Your email *
                      </label>
                      <input
                        id="project-email"
                        name="email"
                        type="email"
                        required
                        maxLength={254}
                        autoComplete="email"
                        placeholder="you@domain.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="field-input"
                      />
                    </div>
                  </div>

                  <div className="mb-6 grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="project-phone"
                        className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-brand-navy"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="project-phone"
                        name="phone"
                        type="tel"
                        required
                        maxLength={50}
                        autoComplete="tel"
                        placeholder="+256 7XX XXXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="field-input"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="project-service"
                        className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-brand-navy"
                      >
                        Service Needed *
                      </label>
                      <select
                        id="project-service"
                        name="service"
                        required
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="field-input"
                      >
                        <option value="" disabled>
                          Select a discipline
                        </option>
                        {PROJECT_BRIEF_OPTIONS.services.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mb-6 grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="project-budget"
                        className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-brand-navy"
                      >
                        Budget (in UGX) *
                      </label>
                      <select
                        id="project-budget"
                        name="budget"
                        required
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="field-input"
                      >
                        <option value="" disabled>
                          Estimated budget
                        </option>
                        {PROJECT_BRIEF_OPTIONS.budgets.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="project-timeline"
                        className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-brand-navy"
                      >
                        Expected Timeline *
                      </label>
                      <select
                        id="project-timeline"
                        name="timeline"
                        required
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="field-input"
                      >
                        <option value="" disabled>
                          Target timeframe
                        </option>
                        {PROJECT_BRIEF_OPTIONS.timelines.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mb-8">
                    <label
                      htmlFor="project-details"
                      className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-brand-navy"
                    >
                      Project Details &amp; Scope *
                    </label>
                    <textarea
                      id="project-details"
                      name="message"
                      rows={5}
                      required
                      maxLength={2000}
                      placeholder="Tell me about your project, target audience, primary objectives, key features needed, and any reference inspirations..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="field-input resize-y"
                    />
                  </div>

                  <Button type="submit" disabled={submitting} variant="primary" icon="arrow" fullWidth>
                    {submitting ? 'Submitting project brief...' : 'Submit Project Brief'}
                  </Button>

                  <FormStatusNotice status={status} />
                </form>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
