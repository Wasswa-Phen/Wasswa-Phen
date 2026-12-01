import { Arrow, SocialIcon, type SocialIconName } from '@/components/Icons'
import { SITE } from '@/data/portfolio'

export function ContactChannels() {
  const channels: {
    icon: SocialIconName
    label: string
    value: string
    href: string
    external: boolean
  }[] = [
    {
      icon: 'whatsapp',
      label: 'WhatsApp / Airtel',
      value: SITE.contact.whatsappDisplay,
      href: SITE.contact.whatsappHref,
      external: true,
    },
    {
      icon: 'phone',
      label: 'MTN Phone',
      value: SITE.contact.mtnDisplay,
      href: SITE.contact.mtnHref,
      external: false,
    },
    {
      icon: 'email',
      label: 'Email',
      value: SITE.contact.email,
      href: `mailto:${SITE.contact.email}`,
      external: false,
    },
  ]

  return (
    <div>
      <address className="not-italic border-t border-brand-border">
        {channels.map((channel) => (
          <a
            key={channel.label}
            href={channel.href}
            target={channel.external ? '_blank' : undefined}
            rel={channel.external ? 'noopener noreferrer' : undefined}
            className="group flex items-center justify-between gap-4 border-b border-brand-border py-5 transition hover:border-brand-action"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-brand-border bg-white text-brand-action transition group-hover:border-brand-action group-hover:bg-brand-action group-hover:text-white">
                <SocialIcon name={channel.icon} className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-action">
                  {channel.label}
                </p>
                <p className="font-display mt-1 break-all text-lg font-semibold tracking-[-0.02em] text-brand-navy transition group-hover:text-brand-action">
                  {channel.value}
                </p>
              </div>
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-border text-brand-navy transition group-hover:rotate-45 group-hover:border-brand-action group-hover:bg-brand-action group-hover:text-white">
              <Arrow diagonal />
            </span>
          </a>
        ))}
      </address>

      <div className="mt-10">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-navy/75">
          GitHub &amp; Social Profiles
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {SITE.contact.socials
            .filter((s) => s.id !== 'email')
            .map((social) => (
              <a
                key={social.id}
                href={social.href}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-2 border border-brand-border bg-white px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-navy transition hover:border-brand-navy hover:bg-brand-navy hover:text-white"
              >
                <SocialIcon name={social.id} className="h-3.5 w-3.5" />
                <span>{social.label}</span>
              </a>
            ))}
        </div>
      </div>
    </div>
  )
}
