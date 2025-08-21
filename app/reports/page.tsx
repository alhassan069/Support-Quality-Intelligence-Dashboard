"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { ReportViewer } from "@/components/reports/report-viewer"
import { ReportFilters } from "@/components/reports/report-filters"
import { ExportControls } from "@/components/reports/export-controls"
import { useState } from "react"

export interface ReportData {
  date: string
  emailVolume: {
    high: number
    medium: number
    low: number
    total: number
  }
  responseMetrics: {
    responseRate: number
    slaBreaches: number
    avgResponseTime: number
  }
  qualityMetrics: {
    accuracy: number
    tone: number
    compliance: number
  }
}

export default function ReportsPage() {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [reportType, setReportType] = useState("daily")
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
    to: new Date(),
  })

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>
            <p className="text-muted-foreground">Daily and weekly trends with export capabilities</p>
          </div>
          <ExportControls selectedDate={selectedDate} reportType={reportType} dateRange={dateRange} />
        </div>

        <ReportFilters
          selectedDate={selectedDate}
          onDateChange={setSelectedDate}
          reportType={reportType}
          onReportTypeChange={setReportType}
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
        />

        <ReportViewer selectedDate={selectedDate} reportType={reportType} dateRange={dateRange} />
      </div>
    </DashboardLayout>
  )
}
