"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { MetricsGrid } from "@/components/dashboard/metrics-grid"
import { ChartsSection } from "@/components/dashboard/charts-section"
import { AlertsPanel } from "@/components/dashboard/alerts-panel"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { ApiStatus } from "@/components/ui/api-status"

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <DashboardHeader />
        <ApiStatus />
        <MetricsGrid />
        <ChartsSection />
        <AlertsPanel />
      </div>
    </DashboardLayout>
  )
}
