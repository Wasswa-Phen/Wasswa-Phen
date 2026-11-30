import type { SubmissionStatus } from '@/lib/formSubmission'

export function HoneypotField({
  value,
  onChange,
}: {
  value: string
  onChange: (next: string) => void
}) {
  return (
    <input
      type="text"
      name="botcheck"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      className="pointer-events-none fixed -left-[9999px] h-px w-px opacity-0"
    />
  )
}

export function FormStatusNotice({ status }: { status: SubmissionStatus }) {
  const toneClass =
    status.tone === 'success'
      ? 'border-emerald-700/30 bg-emerald-50 text-emerald-900'
      : status.tone === 'error'
        ? 'border-red-700/30 bg-red-50 text-red-900'
        : status.tone === 'info'
          ? 'border-[#2f5dcc]/30 bg-[#dbe5fb]/60 text-[#071d49]'
          : 'border-transparent bg-transparent text-transparent'

  return (
    <p
      role="status"
      aria-live="polite"
      className={`mt-5 min-h-[2.75rem] border px-4 py-3 text-sm leading-6 transition ${toneClass}`}
    >
      {status.message}
    </p>
  )
}
