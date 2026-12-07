import { AdminDashboard } from '@/components/admin-dashboard'
import { AppHeader } from '@/components/app-header'
import { SystemHero } from '@/components/system-hero'
export default function AdminPage() { return <div className="min-h-screen bg-background text-foreground"><AppHeader/><SystemHero area="admin"/><div id="contenido-admin" className="scroll-reveal-content scroll-mt-48 md:scroll-mt-24"><AdminDashboard/></div></div> }
