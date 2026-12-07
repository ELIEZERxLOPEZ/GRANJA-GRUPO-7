'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

export function AppHeader() {
  const pathname = usePathname()
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let lastScrollY = window.scrollY
    const onScroll = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY < 80) {
        setHidden(false)
        lastScrollY = currentScrollY
      } else if (Math.abs(currentScrollY - lastScrollY) > 8) {
        setHidden(currentScrollY > lastScrollY)
        lastScrollY = currentScrollY
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return <header className={cn('sticky top-0 z-30 border-b border-border bg-card/95 text-foreground backdrop-blur transition-transform duration-300 ease-out motion-reduce:transition-none focus-within:translate-y-0', hidden && '-translate-y-full')}><div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4 lg:px-10"><Link href="/" className="flex items-center gap-3 font-display text-xl font-bold tracking-tight"><span className="grid size-10 place-items-center rounded-lg bg-foreground text-lg text-tag">H</span><span>El Hato<span className="block font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">Gestión de granja</span></span></Link><nav aria-label="Navegación de la aplicación" className="flex flex-wrap items-center gap-3 text-sm sm:gap-6"><Link href="/sistema" aria-current={pathname === '/sistema' ? 'page' : undefined} className={`py-2 font-medium transition-colors hover:text-primary ${pathname === '/sistema' ? 'text-primary' : 'text-muted-foreground'}`}>Catálogo</Link><Link href="/mis-pedidos" aria-current={pathname === '/mis-pedidos' ? 'page' : undefined} className={`py-2 font-medium transition-colors hover:text-primary ${pathname === '/mis-pedidos' ? 'text-primary' : 'text-muted-foreground'}`}>Mis pedidos</Link><Link href="/admin" aria-current={pathname === '/admin' ? 'page' : undefined} className="flex items-center gap-2 rounded-lg bg-foreground px-4 py-3 font-semibold text-background transition-transform hover:-translate-y-0.5">Panel administrativo <ArrowUpRight size={15}/></Link></nav></div></header>
}
