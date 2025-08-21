"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, MessageSquare, AlertTriangle, Clock, Target, Smile, CheckCircle } from "lucide-react"
import { useDashboardOverview } from "@/hooks/use-api"
import { Skeleton } from "@/components/ui/skeleton"

export function MetricsGrid() {
  const { data: overview, loading, error } = useDashboardOverview()

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-4" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-20 mb-2" />
                <Skeleton className="h-3 w-24" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  if (error || !overview) {
    return (
      <Card className="bg-card border-border">
        <CardContent className="p-6">
          <div className="text-center text-muted-foreground">{error || "Failed to load dashboard metrics"}</div>
        </CardContent>
      </Card>
    )
  }

  const metrics = [
    {
      title: "Total Emails Today",
      value: overview.today_emails.toString(),
      change: `${overview.inbound_emails + overview.outbound_emails} total`,
      icon: Mail,
      color: "text-primary",
    },
    {
      title: "Priority Breakdown",
      value: `High: ${overview.priority_distribution.high} | Med: ${overview.priority_distribution.medium} | Low: ${overview.priority_distribution.low}`,
      change: `${overview.high_priority_pending} pending`,
      icon: AlertTriangle,
      color: "text-secondary",
    },
    {
      title: "Avg Response Time",
      value: `${overview.avg_response_time_hours.toFixed(1)}h`,
      change: `${overview.sla_breach_count} breaches`,
      icon: Clock,
      color: "text-chart-4",
    },
    {
      title: "Pending Responses",
      value: overview.pending_responses.toString(),
      change: `${overview.high_priority_pending} high priority`,
      icon: Target,
      color: "text-chart-1",
    },
    {
      title: "Spam Filtered",
      value: overview.spam_filtered.toString(),
      change: "Auto-filtered",
      icon: CheckCircle,
      color: "text-chart-2",
    },
    {
      title: "SLA Status",
      value: overview.sla_breach_count === 0 ? "On Track" : `${overview.sla_breach_count} Breaches`,
      change: "Current period",
      icon: Smile,
      color: overview.sla_breach_count === 0 ? "text-chart-5" : "text-destructive",
    },
  ]

  const categoryBreakdown = Object.entries(overview.categories).map(([key, count]) => ({
    label: key.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
    count,
    color: getCategoryColor(key),
  }))

  return (
    <div className="space-y-6">
      {/* Main Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metrics.map((metric) => (
          <Card key={metric.title} className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-card-foreground">{metric.title}</CardTitle>
              <metric.icon className={`h-4 w-4 ${metric.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-card-foreground">{metric.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-primary">{metric.change}</span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Category Breakdown */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground flex items-center">
            <MessageSquare className="h-5 w-5 mr-2 text-primary" />
            Email Categories Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            {categoryBreakdown.map((category) => (
              <div key={category.label} className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${category.color}`} />
                <span className="text-sm text-card-foreground">{category.label}</span>
                <Badge variant="secondary" className="text-xs">
                  {category.count}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function getCategoryColor(category: string): string {
  const colors = {
    access_issues: "bg-primary",
    billing_queries: "bg-chart-4",
    technical_support: "bg-chart-1",
    general_information: "bg-chart-2",
    others: "bg-secondary",
  }
  return colors[category as keyof typeof colors] || "bg-muted"
}
