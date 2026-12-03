import { type FormEvent, useState } from 'react'
import { Button, ButtonLink } from '@/components/Button'
import { ContactChannels } from '@/components/ContactChannels'
import { FormStatusNotice, HoneypotField } from '@/components/FormStatusNotice'
import { PageShell } from '@/components/Layout'
import { EditorialImage, Reveal } from '@/components/Motion'
import { PageHeader } from '@/components/PageHeader'
import { SITE } from '@/data/portfolio'
import { type SubmissionStatus, submitPortfolioForm } from '@/lib/formSubmission'

export function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [botcheck, setBotcheck] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState<SubmissionStatus>({ tone: 'idle', message: '' })

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return

    const formData = new FormData(event.currentTarget)

    setSubmitting(true)
    setStatus({ tone: 'info', message: 'Sending your message directly to Stephen...' })

    const result = await submitPortfolioForm({
      type: 'inquiry',
      name: String(formData.get('name') ?? name),
      email: String(formData.get('email') ?? email),
      message: String(formData.get('message') ?? message),
      botcheck: String(formData.get('botcheck') ?? botcheck),
    })

    setStatus(result)
    if (result.tone === 'success') {
      setName('')
      setEmail('')
      setMessage('')
      setBotcheck('')
    }
    setSubmitting(false)
  }

  return (
    <PageShell>
      <PageHeader
        eyebrow="Contact"
        title="Let’s create something"
        accent="exceptional."
        intro="Have an idea, a design need, or a digital experience to shape? Reach out directly or send an inquiry below."
        actionLabel="Prefer a full project brief?"
        actionTo="/start-project"
        imageSrc={SITE.visuals.collaborationBrief}
        imageAlt="Architectural consultation blueprints, pen, and digital devices on a deep navy desk"
        imageTag="CONTACT · KAMPALA"
        imageCaption="Direct Channels & Consultation"
      />

      <section className="bg-brand-canvas text-brand-navy">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24 lg:px-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <EditorialImage
                src={SITE.portraitSrc}
                alt={SITE.portraitAlt}
                indexTag={`${SITE.brand} · ${SITE.locationShort}`}
                caption="Kampala, Uganda · Remote Worldwide"
                surface="light"
                parallax
                aspectClass="aspect-[16/11]"
                imgClassName="object-cover object-[center_14%]"
                className="mb-8"
              />

              <Reveal delay={60}>
                <p className="eyebrow text-brand-action">Direct Channels</p>
                <h2 className="font-display mt-5 text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
                  Reach Stephen directly.
                </h2>
                <p className="mt-4 text-sm leading-7 text-brand-navy/80">
                  Available for design, web development, UI/UX architecture, and digital production inquiries in Kampala
                  and remotely.
                </p>

                <div className="mt-8">
                  <ContactChannels />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={100} className="border border-brand-border bg-white p-7 md:p-10">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-border pb-6">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-action">
                      General Inquiry
                    </p>
                    <h3 className="font-display mt-1 text-2xl font-semibold tracking-[-0.03em]">
                      Send a message
                    </h3>
                  </div>
                  <ButtonLink to="/start-project" variant="tertiary" surface="light" icon="arrow">
                    Scoped brief with UGX budget
                  </ButtonLink>
                </div>

                <form onSubmit={handleSubmit} className="mt-8" noValidate>
                  <HoneypotField value={botcheck} onChange={setBotcheck} />

                  <div className="mb-6">
                    <label
                      htmlFor="inquiry-name"
                      className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-brand-navy"
                    >
                      Your name *
                    </label>
                    <input
                      id="inquiry-name"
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

                  <div className="mb-6">
                    <label
                      htmlFor="inquiry-email"
                      className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-brand-navy"
                    >
                      Your email *
                    </label>
                    <input
                      id="inquiry-email"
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

                  <div className="mb-8">
                    <label
                      htmlFor="inquiry-message"
                      className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-brand-navy"
                    >
                      Tell me about your inquiry *
                    </label>
                    <textarea
                      id="inquiry-message"
                      name="message"
                      rows={5}
                      required
                      maxLength={2000}
                      placeholder="Please describe your design or technical inquiry..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="field-input resize-y"
                    />
                  </div>

                  <Button type="submit" disabled={submitting} variant="primary" icon="arrow" fullWidth>
                    {submitting ? 'Sending inquiry...' : 'Send Inquiry'}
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
