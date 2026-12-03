import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Arrow } from '@/components/Icons'

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary'
export type ButtonSurface = 'light' | 'dark'
export type ButtonIcon = 'arrow' | 'diagonal' | 'none'

function getButtonClasses({
  variant,
  surface = 'light',
  fullWidth = false,
  className = '',
}: {
  variant: ButtonVariant
  surface?: ButtonSurface
  fullWidth?: boolean
  className?: string
}) {
  const base =
    variant === 'primary'
      ? 'btn btn-primary'
      : variant === 'secondary'
        ? `btn ${surface === 'dark' ? 'btn-secondary-dark' : 'btn-secondary-light'}`
        : `btn-tertiary ${surface === 'dark' ? 'btn-tertiary-dark' : 'btn-tertiary-light'}`

  const widthClass = fullWidth ? 'w-full justify-between' : ''
  return `${base} ${widthClass} ${className}`.trim()
}

function renderIcon(icon: ButtonIcon) {
  if (icon === 'none') return null
  return (
    <span
      aria-hidden="true"
      className={
        icon === 'diagonal'
          ? 'btn-icon-diagonal inline-flex shrink-0'
          : 'btn-icon-arrow inline-flex shrink-0'
      }
    >
      <Arrow diagonal={icon === 'diagonal'} className="h-4 w-4 shrink-0" />
    </span>
  )
}

export function Button({
  variant = 'primary',
  surface = 'light',
  icon = 'arrow',
  fullWidth = false,
  className = '',
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  surface?: ButtonSurface
  icon?: ButtonIcon
  fullWidth?: boolean
  children: ReactNode
}) {
  return (
    <button
      {...props}
      className={getButtonClasses({ variant, surface, fullWidth, className })}
    >
      <span>{children}</span>
      {renderIcon(icon)}
    </button>
  )
}

export function ButtonLink({
  to,
  href,
  external = false,
  variant = 'primary',
  surface = 'light',
  icon = 'arrow',
  fullWidth = false,
  className = '',
  onClick,
  children,
}: {
  to?: string
  href?: string
  external?: boolean
  variant?: ButtonVariant
  surface?: ButtonSurface
  icon?: ButtonIcon
  fullWidth?: boolean
  className?: string
  onClick?: () => void
  children: ReactNode
}) {
  const classes = getButtonClasses({ variant, surface, fullWidth, className })

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={onClick}
        className={classes}
      >
        <span>{children}</span>
        {renderIcon(icon)}
      </a>
    )
  }

  return (
    <Link to={to ?? '/'} onClick={onClick} className={classes}>
      <span>{children}</span>
      {renderIcon(icon)}
    </Link>
  )
}
