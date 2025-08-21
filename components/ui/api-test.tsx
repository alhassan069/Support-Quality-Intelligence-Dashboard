"use client"

import { useState } from "react"
import { useApiInfo, useHealthCheck } from "@/hooks/use-api"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle, XCircle, Activity, RefreshCw } from "lucide-react"

export function ApiTest() {
  const { data: apiInfo, loading: infoLoading, error: infoError, refetch: refetchInfo } = useApiInfo()
  const { data: health, loading: healthLoading, error: healthError, refetch: refetchHealth } = useHealthCheck()
  const [isTesting, setIsTesting] = useState(false)

  const runTest = async () => {
    setIsTesting(true)
    await Promise.all([refetchInfo(), refetchHealth()])
    setIsTesting(false)
  }

  const isConnected = !infoError && !healthError && apiInfo && health

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5" />
          API Connection Test
        </CardTitle>
        <CardDescription>
          Test connectivity to the Support Quality Intelligence API
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Connection Status */}
        <div className="flex items-center justify-between">
          <span className="font-medium">Connection Status</span>
          <div className="flex items-center gap-2">
            {isConnected ? (
              <Badge variant="default" className="flex items-center gap-1">
                <CheckCircle className="h-3 w-3" />
                Connected
              </Badge>
            ) : (
              <Badge variant="destructive" className="flex items-center gap-1">
                <XCircle className="h-3 w-3" />
                Disconnected
              </Badge>
            )}
          </div>
        </div>

        {/* API Info */}
        {apiInfo && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium">API Information</h4>
            <div className="text-sm space-y-1">
              <div className="flex justify-between">
                <span>Name:</span>
                <span className="font-mono">{apiInfo.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Version:</span>
                <span className="font-mono">{apiInfo.version}</span>
              </div>
              <div className="flex justify-between">
                <span>Status:</span>
                <Badge variant="outline" className="text-xs">
                  {apiInfo.connections?.status}
                </Badge>
              </div>
            </div>
          </div>
        )}

        {/* Health Status */}
        {health && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium">Health Status</h4>
            <div className="text-sm space-y-1">
              <div className="flex justify-between">
                <span>Status:</span>
                <Badge 
                  variant={health.ok ? "default" : "destructive"}
                  className="text-xs"
                >
                  {health.ok ? "Healthy" : "Unhealthy"}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span>Timestamp:</span>
                <span className="font-mono text-xs">
                  {new Date(health.timestamp).toLocaleTimeString()}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Errors */}
        {(infoError || healthError) && (
          <Alert variant="destructive">
            <XCircle className="h-4 w-4" />
            <AlertDescription>
              {infoError && <div>API Info Error: {infoError}</div>}
              {healthError && <div>Health Check Error: {healthError}</div>}
            </AlertDescription>
          </Alert>
        )}

        {/* Test Button */}
        <Button 
          onClick={runTest} 
          disabled={infoLoading || healthLoading || isTesting}
          className="w-full"
        >
          {(infoLoading || healthLoading || isTesting) ? (
            <>
              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
              Testing Connection...
            </>
          ) : (
            <>
              <Activity className="h-4 w-4 mr-2" />
              Test Connection
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
