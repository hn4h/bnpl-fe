import type { ReactNode } from 'react'

type ModalProps = {
  children: ReactNode
  isOpen: boolean
}

export function Modal({ children, isOpen }: ModalProps) {
  if (!isOpen) {
    return null
  }

  return (
    <div className="modal" role="dialog" aria-modal="true">
      {children}
    </div>
  )
}
