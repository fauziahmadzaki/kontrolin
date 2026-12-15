import type { ComponentType } from 'react'
import { getModule, type ModuleId } from '#/content/modules'
import { BillingPreview } from './BillingPreview'
import { ConsoleShell } from './ConsoleShell'
import { HomepassPreview } from './HomepassPreview'
import { SupportPreview } from './SupportPreview'
import { WorkOrderPreview } from './WorkOrderPreview'

const PREVIEWS: Record<ModuleId, ComponentType> = {
  billing: BillingPreview,
  'work-order': WorkOrderPreview,
  homepass: HomepassPreview,
  support: SupportPreview,
}

export function ModuleConsole({ activeId }: { activeId: ModuleId }) {
  const module = getModule(activeId)
  const Preview = PREVIEWS[activeId]

  return (
    <ConsoleShell activeId={activeId} title={module.name}>
      <div
        key={activeId}
        className="flex flex-1 animate-console-in flex-col"
        role="tabpanel"
        id={`panel-${activeId}`}
        aria-labelledby={`tab-${activeId}`}
      >
        <Preview />
      </div>
    </ConsoleShell>
  )
}
