"use client"

import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Shield, RefreshCw } from "lucide-react"
import { useState } from "react"

export function DashboardHeader() {
  const { user } = useAuth()
  const [lastUpdated, setLastUpdated] = useState(new Date())

  const handleRefresh = () => {
    setLastUpdated(new Date())
    // In real app, this would trigger data refresh
  }

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Shield className="h-8 w-8 text-primary pulse-glow" />
          <div>
            <h1 className="text-3xl font-bold text-foreground">Support Quality Intelligence</h1>
            <p className="text-muted-foreground">Real-time monitoring dashboard</p>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div className="text-right">
          <p className="text-sm font-medium text-foreground">Welcome, {user?.name}</p>
          <p className="text-xs text-muted-foreground">Last updated: {lastUpdated.toLocaleTimeString()}</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRefresh}
          className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>
    </div>
  )
}
