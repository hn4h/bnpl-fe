import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  variant?: ButtonVariant
}

const variantClassNames: Record<ButtonVariant, string> = {
  primary: 'primary-button',
  secondary: 'secondary-button',
  ghost: 'ghost-button',
}

export function Button({ children, className, variant = 'primary', ...props }: ButtonProps) {
  const classes = [variantClassNames[variant], className].filter(Boolean).join(' ')

  return (
    <button className={classes} type="button" {...props}>
      {children}
    </button>
  )
}
