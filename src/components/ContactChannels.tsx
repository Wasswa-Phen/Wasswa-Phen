import { Arrow } from '@/components/Icons'
import { SITE } from '@/data/portfolio'

export function ContactChannels() {
  const channels = [
    {
      label: 'WhatsApp / Airtel',
      value: SITE.contact.whatsappDisplay,
      href: SITE.contact.whatsappHref,
      external: true,
    },
    {
      label: 'MTN Phone',
      value: SITE.contact.mtnDisplay,
      href: SITE.contact.mtnHref,
      external: false,
    },
    {
      label: 'Email',
      value: SITE.contact.email,
      href: `mailto:${SITE.contact.email}`,
      external: false,
    },
  ]

  return (
    <div>
      <address className="not-italic border-t border-[#071d49]/20">
        {channels.map((channel) => (
          <a
            key={channel.label}
            href={channel.href}
            target={channel.external ? '_blank' : undefined}
            rel={channel.external ? 'noopener noreferrer' : undefined}
            className="group flex items-center justify-between gap-4 border-b border-[#071d49]/20 py-5 transition hover:border-[#2f5dcc]"
          >
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#2f5dcc]">
                {channel.label}
              </p>
              <p className="font-display mt-1.5 break-all text-lg font-semibold tracking-[-0.02em] text-[#071d49] transition group-hover:text-[#2f5dcc]">
                {channel.value}
              </p>
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#071d49]/20 text-[#071d49] transition group-hover:rotate-45 group-hover:border-[#071d49] group-hover:bg-[#071d49] group-hover:text-white">
              <Arrow diagonal />
            </span>
          </a>
        ))}
      </address>

      <div className="mt-10">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#4b5e83]">
          Social Profiles
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {SITE.contact.socials
            .filter((s) => s.label !== 'Email')
            .map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'noopener noreferrer' : undefined}
                className="border border-[#071d49]/20 bg-white px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#071d49] transition hover:border-[#071d49] hover:bg-[#071d49] hover:text-white"
              >
                {social.label}
              </a>
            ))}
        </div>
      </div>
    </div>
  )
}
