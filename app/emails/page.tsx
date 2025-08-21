"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { EmailFilters } from "@/components/emails/email-filters"
import { EmailTable } from "@/components/emails/email-table"
import { EmailDetailDrawer } from "@/components/emails/email-detail-drawer"
import { useState } from "react"

export interface Email {
  id: string
  studentEmail: string
  studentName: string
  subject: string
  priority: "high" | "medium" | "low"
  status: "responded" | "unresponded" | "overdue"
  firstResponseTime: string | null
  accuracy: number
  tone: number
  compliance: number
  receivedAt: string
  lastUpdated: string
  thread: EmailMessage[]
  insights: EmailInsights
}

export interface EmailMessage {
  id: string
  from: string
  to: string
  content: string
  timestamp: string
  type: "incoming" | "outgoing"
}

export interface EmailInsights {
  sentiment: "positive" | "neutral" | "negative"
  sentimentScore: number
  factualCorrectness: "correct" | "incorrect" | "unverified"
  complianceNotes: string[]
  suggestedActions: string[]
}

export default function EmailsPage() {
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null)
  const [filters, setFilters] = useState({
    dateRange: { from: null, to: null },
    priority: "all",
    status: "all",
    search: "",
  })

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Email Explorer</h1>
            <p className="text-muted-foreground">Drill down to email and thread level analysis</p>
          </div>
        </div>

        <EmailFilters filters={filters} onFiltersChange={setFilters} />
        <EmailTable filters={filters} onEmailSelect={setSelectedEmail} />

        {selectedEmail && (
          <EmailDetailDrawer email={selectedEmail} open={!!selectedEmail} onClose={() => setSelectedEmail(null)} />
        )}
      </div>
    </DashboardLayout>
  )
}
