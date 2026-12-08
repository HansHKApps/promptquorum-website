import type { ReactNode } from 'react'

export type HomeCtaArt = 'apps' | 'mcp' | 'askhans' | 'academy' | 'directory' | 'guides'

/**
 * Picture call-to-action for the homepage banners. The picture (public/images/home-cta/*.webp) is text-free
 * neon artwork; the label is live text so every language works. Rendered inside an already-clickable <Link>
 * (`group`), so it is a <span>. In RTL the artwork is mirrored so the motif stays opposite the text.
 */
export function HomeCtaButton({ art, children, wide = false, wrap = false }: { art: HomeCtaArt; children: ReactNode; wide?: boolean; wrap?: boolean }) {
  return (
    <span className={`relative isolate min-h-[56px] items-center overflow-hidden rounded-xl bg-[#1a0b3d] ${wide ? 'flex w-full py-5 ps-6 pe-28 sm:pe-56 text-base' : `inline-flex ${wrap ? 'max-w-full' : 'shrink-0'} py-3 ps-6 pe-28 text-[15px]`} font-extrabold text-white ring-2 ring-white ring-offset-2 ring-offset-hub-violet-tint shadow-[0_10px_22px_-6px_var(--hub-violet)] transition-[transform,box-shadow] duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[0_14px_30px_-6px_var(--hub-violet),0_0_22px_2px_rgba(192,132,252,0.55)]`}>
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-cover bg-right bg-no-repeat transition-transform duration-500 group-hover:scale-110 rtl:-scale-x-100 rtl:group-hover:-scale-x-110 rtl:group-hover:scale-y-110"
        style={{ backgroundImage: `url(/images/home-cta/${art}${wide ? '-wide' : ''}.webp)` }}
      />
      {wide && <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1a0b3d]/85 via-[#1a0b3d]/55 to-transparent rtl:bg-gradient-to-l" />}
      <span className={`relative ${wide || wrap ? '' : 'whitespace-nowrap'} [text-shadow:0_1px_6px_rgba(10,0,40,0.7)]`}>{children}</span>
    </span>
  )
}
