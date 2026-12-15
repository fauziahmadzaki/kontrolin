import { useCallback, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { DifferenceSection } from '#/components/home/DifferenceSection'
import { FinalCta } from '#/components/home/FinalCta'
import { Hero } from '#/components/home/Hero'
import { ModulesSection } from '#/components/home/ModulesSection'
import { PartnerSection } from '#/components/home/PartnerSection'
import { PricingSection } from '#/components/home/PricingSection'
import { WorkflowSection } from '#/components/home/WorkflowSection'
import { SiteFooter } from '#/components/site/SiteFooter'
import { SiteHeader } from '#/components/site/SiteHeader'
import type { ModuleId } from '#/content/modules'
import { useReveal } from '#/hooks/useReveal'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const [activeModule, setActiveModule] = useState<ModuleId>('billing')
  useReveal()

  const selectModule = useCallback((id: ModuleId) => {
    setActiveModule(id)
    const target = document.getElementById('modul')
    if (!target) return
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    target.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }, [])

  return (
    <div className="min-h-svh bg-paper">
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <DifferenceSection onSelectModule={selectModule} />
        <PartnerSection />
        <ModulesSection activeId={activeModule} onChange={setActiveModule} />
        <WorkflowSection />
        <PricingSection />
        <FinalCta />
      </main>
      <SiteFooter onSelectModule={selectModule} />
    </div>
  )
}
