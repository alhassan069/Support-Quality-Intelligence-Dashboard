"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { AgentCards } from "@/components/agents/agent-cards"
import { AgentLeaderboard } from "@/components/agents/agent-leaderboard"
import { AgentFilters } from "@/components/agents/agent-filters"
import { useState } from "react"

export interface Agent {
  id: string
  name: string
  email: string
  avatar: string
  department: string
  joinDate: string
  responseRates: {
    high: number
    medium: number
    low: number
    overall: number
  }
  avgResponseTime: number
  accuracy: number
  toneScore: number
  compliance: number
  totalEmails: number
  resolvedEmails: number
  status: "active" | "away" | "offline"
}

export default function AgentsPage() {
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards")
  const [sortBy, setSortBy] = useState("overall")
  const [filterDepartment, setFilterDepartment] = useState("all")

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Agent Performance</h1>
            <p className="text-muted-foreground">Evaluate and compare support agent performance</p>
          </div>
        </div>

        <AgentFilters
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          sortBy={sortBy}
          onSortByChange={setSortBy}
          filterDepartment={filterDepartment}
          onFilterDepartmentChange={setFilterDepartment}
        />

        {viewMode === "cards" ? (
          <AgentCards sortBy={sortBy} filterDepartment={filterDepartment} />
        ) : (
          <AgentLeaderboard sortBy={sortBy} filterDepartment={filterDepartment} />
        )}
      </div>
    </DashboardLayout>
  )
}
