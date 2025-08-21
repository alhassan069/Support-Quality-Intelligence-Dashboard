"use client"

import { useApiInfo, useHealthCheck, useDetailedHealthCheck } from "@/hooks/use-api"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"
import { CheckCircle, XCircle, AlertCircle, Activity } from "lucide-react"

export function ApiStatus() {
  const { data: apiInfo, loading: infoLoading, error: infoError } = useApiInfo()
  const { data: health, loading: healthLoading, error: healthError } = useHealthCheck()
  const { data: detailedHealth, loading: detailedLoading, error: detailedError } = useDetailedHealthCheck()

  if (infoLoading || healthLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>API Status</CardTitle>
          <CardDescription>Checking backend connectivity...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (infoError || healthError) {
    return (
      <Alert variant="destructive">
        <XCircle className="h-4 w-4" />
        <AlertDescription>
          Failed to connect to backend API. Please check your connection and try again.
          {infoError && <div className="mt-1 text-sm">Error: {infoError}</div>}
          {healthError && <div className="mt-1 text-sm">Health Check Error: {healthError}</div>}
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <div className="space-y-4">
      {/* API Info */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                {apiInfo?.name || "Support Quality Intelligence API"}
              </CardTitle>
              <CardDescription>{apiInfo?.description}</CardDescription>
            </div>
            <Badge variant="outline">v{apiInfo?.version}</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium">Database:</span>
              <Badge variant="secondary" className="ml-2">
                {apiInfo?.connections?.database}
              </Badge>
            </div>
            <div>
              <span className="font-medium">Vector Store:</span>
              <Badge variant="secondary" className="ml-2">
                {apiInfo?.connections?.vector_store}
              </Badge>
            </div>
            <div>
              <span className="font-medium">Status:</span>
              <Badge 
                variant={apiInfo?.connections?.status === "Production Ready" ? "default" : "secondary"}
                className="ml-2"
              >
                {apiInfo?.connections?.status}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Health Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            Health Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span>API Status</span>
              <Badge variant={health?.ok ? "default" : "destructive"}>
                {health?.ok ? "Healthy" : "Unhealthy"}
              </Badge>
            </div>
            
            {detailedHealth && (
              <>
                <div className="flex items-center justify-between">
                  <span>Database</span>
                  <Badge variant={detailedHealth.services?.database === "healthy" ? "default" : "destructive"}>
                    {detailedHealth.services?.database}
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <span>Vector Store</span>
                  <Badge variant={detailedHealth.services?.vector_store === "healthy" ? "default" : "destructive"}>
                    {detailedHealth.services?.vector_store}
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <span>OpenAI</span>
                  <Badge variant={detailedHealth.services?.openai === "healthy" ? "default" : "destructive"}>
                    {detailedHealth.services?.openai}
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <span>Google Drive</span>
                  <Badge variant={detailedHealth.services?.google_drive === "healthy" ? "default" : "destructive"}>
                    {detailedHealth.services?.google_drive}
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <span>Uptime</span>
                  <span className="text-sm text-muted-foreground">
                    {Math.floor((detailedHealth.uptime_seconds || 0) / 3600)}h {Math.floor(((detailedHealth.uptime_seconds || 0) % 3600) / 60)}m
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span>CPU Usage</span>
                  <span className="text-sm text-muted-foreground">
                    {detailedHealth.system_info?.cpu_percent?.toFixed(1)}%
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span>Memory Usage</span>
                  <span className="text-sm text-muted-foreground">
                    {detailedHealth.system_info?.memory_percent?.toFixed(1)}%
                  </span>
                </div>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Available Endpoints */}
      {apiInfo?.endpoints && (
        <Card>
          <CardHeader>
            <CardTitle>Available Endpoints</CardTitle>
            <CardDescription>Backend API endpoints</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {Object.entries(apiInfo.endpoints).map(([key, endpoint]) => (
                <div key={key} className="flex items-center justify-between text-sm">
                  <span className="font-medium capitalize">{key.replace(/_/g, ' ')}:</span>
                  <code className="text-xs bg-muted px-2 py-1 rounded">{endpoint}</code>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
