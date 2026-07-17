import type { SVGProps } from 'react'

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z" />
      <path d="M3 9h4v12H3zM10 9h3.8v1.7h.05a4.2 4.2 0 0 1 3.75-2.06C21.2 8.64 22 11 22 14.2V21h-4v-6c0-1.43-.03-3.27-2-3.27-2 0-2.3 1.56-2.3 3.17V21h-4Z" />
    </svg>
  )
}

export function WhatsappIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M3 21l1.65-4.5A8 8 0 1 1 12 20a8 8 0 0 1-3.7-.9L3 21Z" />
      <path d="M9 8.5c-.3 0-.6.1-.8.4-.3.3-.7.8-.7 1.7 0 1 .7 2 1.8 3.2 1.4 1.5 2.9 2 3.9 2 .8 0 1.3-.4 1.6-.7.2-.3.3-.7.2-.9l-1.4-.7c-.2-.1-.5 0-.6.2l-.4.5c-.6-.3-1.2-.7-1.7-1.4-.2-.3 0-.5.1-.7l.3-.5c.1-.2.1-.4 0-.6L10.4 9c-.2-.4-.4-.5-.7-.5H9Z" fill="currentColor" stroke="none" />
    </svg>
  )
}
