"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Clock, XCircle, Frown, ExternalLink } from "lucide-react"
import { useActiveAlerts } from "@/hooks/use-api"
import { apiClient } from "@/lib/api-client"
import { Skeleton } from "@/components/ui/skeleton"
import { useState } from "react"

const severityConfig = {
  critical: { color: "bg-destructive", textColor: "text-destructive-foreground", badge: "destructive" },
  high: { color: "bg-secondary", textColor: "text-secondary-foreground", badge: "secondary" },
  medium: { color: "bg-chart-5", textColor: "text-foreground", badge: "outline" },
}

const alertTypeIcons = {
  sla_breach: Clock,
  aging_query: AlertTriangle,
  factual_error: XCircle,
  negative_sentiment: Frown,
}

export function AlertsPanel() {
  const { data: alertsResponse, loading, error, refetch } = useActiveAlerts({ status: "active", limit: 10 })
  const [resolvingAlerts, setResolvingAlerts] = useState<Set<string>>(new Set())

  const handleResolveAlert = async (alertId: string) => {
    setResolvingAlerts((prev) => new Set(prev).add(alertId))

    try {
      const response = await apiClient.resolveAlert(alertId, "Resolved from dashboard")
      if (!response.error) {
        refetch() // Refresh the alerts list
      }
    } catch (error) {
      console.error("[v0] Failed to resolve alert:", error)
    } finally {
      setResolvingAlerts((prev) => {
        const newSet = new Set(prev)
        newSet.delete(alertId)
        return newSet
      })
    }
  }

  if (loading) {
    return (
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-5 w-16" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-start space-x-4 p-4 rounded-lg border border-border">
                <Skeleton className="h-8 w-8 rounded-full" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-48 mb-2" />
                  <Skeleton className="h-3 w-64 mb-2" />
                  <Skeleton className="h-3 w-32" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  if (error || !alertsResponse) {
    return (
      <Card className="bg-card border-border">
        <CardContent className="p-6">
          <div className="text-center text-muted-foreground">{error || "Failed to load alerts"}</div>
        </CardContent>
      </Card>
    )
  }

  const alerts = alertsResponse.alerts || []

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-card-foreground flex items-center">
            <AlertTriangle className="h-5 w-5 mr-2 text-secondary pulse-glow" />
            Critical Alerts
          </CardTitle>
          <Badge variant="secondary" className="text-xs">
            {alerts.length} Active
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        {alerts.length === 0 ? (
          <div className="text-center text-muted-foreground py-8">No active alerts</div>
        ) : (
          <div className="space-y-4">
            {alerts.map((alert) => {
              const config = severityConfig[alert.priority as keyof typeof severityConfig] || severityConfig.medium
              const IconComponent = alertTypeIcons[alert.type as keyof typeof alertTypeIcons] || AlertTriangle
              const isResolving = resolvingAlerts.has(alert.id)

              return (
                <div
                  key={alert.id}
                  className="flex items-start space-x-4 p-4 rounded-lg border border-border bg-muted/20 hover:bg-muted/30 transition-colors"
                >
                  <div className={`p-2 rounded-full ${config.color}`}>
                    <IconComponent className={`h-4 w-4 ${config.textColor}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-medium text-card-foreground">{alert.title}</h4>
                      <div className="flex items-center space-x-2">
                        <Badge variant={config.badge as any} className="text-xs">
                          {alert.priority}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {new Date(alert.created_at).toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{alert.message}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {alert.email_id ? `Email: ${alert.email_id}` : `Type: ${alert.type}`}
                      </span>
                      <div className="flex space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-primary hover:text-primary-foreground"
                          disabled={isResolving}
                          onClick={() => handleResolveAlert(alert.id)}
                        >
                          {isResolving ? "Resolving..." : "Resolve"}
                        </Button>
                        {alert.email_id && (
                          <Button variant="ghost" size="sm" className="text-primary hover:text-primary-foreground">
                            <ExternalLink className="h-3 w-3 mr-1" />
                            View Email
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
