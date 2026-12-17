import { waUrl } from '../content.js'

export const containerClass = 'mx-auto w-full max-w-[1200px] px-5 sm:px-8'
export const h2Class =
  'font-serif text-[clamp(2rem,7vw,2.875rem)] leading-[1.12] tracking-[-0.015em]'

export function WaLink({ className = '', children, ...props }) {
  return (
    <a href={waUrl} target="_blank" rel="noopener noreferrer" className={className} {...props}>
      {children}
    </a>
  )
}

export const btnPrimary =
  'inline-flex min-h-[54px] items-center justify-center rounded-full bg-navy px-8 text-[17px] font-bold text-white transition hover:bg-[#16407a]'
export const btnAccent =
  'inline-flex min-h-[54px] items-center justify-center rounded-full bg-orange px-7 text-[17px] font-bold text-navy transition hover:bg-[#ffa63d]'
