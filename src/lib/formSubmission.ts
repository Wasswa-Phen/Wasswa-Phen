import { SITE } from '@/data/portfolio'

const COOLDOWN_KEY = 'pheny_form_cooldown'
const COOLDOWN_SECONDS = 30

export type SubmissionStatus = {
  tone: 'idle' | 'info' | 'success' | 'error'
  message: string
}

export interface PortfolioFormPayload {
  type: 'inquiry' | 'project'
  name: string
  email: string
  phone?: string
  service?: string
  budget?: string
  timeline?: string
  message: string
  botcheck?: string
}

function formatProjectMessage(fields: {
  phone: string
  service: string
  budget: string
  timeline: string
  details: string
}): string {
  return [
    `Phone / WhatsApp: ${fields.phone}`,
    `Service Needed: ${fields.service}`,
    `Budget (UGX): ${fields.budget}`,
    `Expected Timeline: ${fields.timeline}`,
    '',
    'Project Details & Scope:',
    fields.details,
  ].join('\n')
}

export async function submitPortfolioForm(payload: PortfolioFormPayload): Promise<SubmissionStatus> {
  const name = payload.name.trim()
  const email = payload.email.trim()
  const rawMessage = payload.message.trim()
  const phone = (payload.phone ?? '').trim()
  const service = (payload.service ?? '').trim()
  const budget = (payload.budget ?? '').trim()
  const timeline = (payload.timeline ?? '').trim()

  // Honeypot trap
  if (payload.botcheck && payload.botcheck.trim().length > 0) {
    return {
      tone: 'success',
      message: "Message sent. If you don't hear back, message me on WhatsApp.",
    }
  }

  // Cooldown check (30 seconds)
  try {
    const lastSubmitTime = window.localStorage.getItem(COOLDOWN_KEY)
    if (lastSubmitTime) {
      const elapsed = (Date.now() - parseInt(lastSubmitTime, 10)) / 1000
      if (!Number.isNaN(elapsed) && elapsed < COOLDOWN_SECONDS) {
        const remaining = Math.ceil(COOLDOWN_SECONDS - elapsed)
        return {
          tone: 'error',
          message: `Please wait ${remaining} seconds before submitting again, or message Stephen directly on WhatsApp at ${SITE.contact.whatsappDisplay}.`,
        }
      }
    }
  } catch {
    // localStorage may be restricted; continue safely
  }

  if (!name || !email) {
    return {
      tone: 'error',
      message: 'Please enter your name and email address before submitting.',
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      tone: 'error',
      message: 'Please enter a valid email address.',
    }
  }

  if (payload.type === 'project' && (!phone || !service || !budget || !timeline)) {
    return {
      tone: 'error',
      message: 'Please complete your phone number, service discipline, budget in UGX, and expected timeline.',
    }
  }

  if (!rawMessage) {
    return {
      tone: 'error',
      message:
        payload.type === 'project'
          ? 'Please share your project details and scope before submitting.'
          : 'Please describe your inquiry before sending.',
    }
  }

  if (name.length > 100) {
    return { tone: 'error', message: 'Name exceeds the 100 character limit.' }
  }
  if (email.length > 254) {
    return { tone: 'error', message: 'Email exceeds the 254 character limit.' }
  }
  if (phone.length > 50) {
    return { tone: 'error', message: 'Phone number exceeds the 50 character limit.' }
  }
  if (rawMessage.length > 2000) {
    return { tone: 'error', message: 'Message exceeds the 2000 character limit.' }
  }

  const formattedMessage =
    payload.type === 'project'
      ? formatProjectMessage({
          phone,
          service,
          budget,
          timeline,
          details: rawMessage,
        })
      : rawMessage

  const body = {
    type: payload.type,
    name,
    email,
    phone,
    service,
    budget,
    timeline,
    message: formattedMessage,
    details: rawMessage,
    timestamp: new Date().toISOString(),
  }

  try {
    await fetch(SITE.googleAppsScriptUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(body),
    })

    try {
      window.localStorage.setItem(COOLDOWN_KEY, Date.now().toString())
    } catch {
      // Ignore storage write failure
    }

    return {
      tone: 'success',
      message: "Message sent. If you don't hear back, message me on WhatsApp.",
    }
  } catch {
    return {
      tone: 'error',
      message: `Unable to send message automatically. Please reach Stephen directly on WhatsApp at ${SITE.contact.whatsappDisplay} or ${SITE.contact.email}.`,
    }
  }
}
