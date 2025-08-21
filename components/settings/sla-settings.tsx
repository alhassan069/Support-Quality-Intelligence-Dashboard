"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Clock, AlertTriangle, Save, RotateCcw } from "lucide-react"
import { useState } from "react"

interface SlaThreshold {
  priority: "high" | "medium" | "low"
  responseTime: number
  escalationTime: number
  enabled: boolean
}

export function SlaSettings() {
  const [thresholds, setThresholds] = useState<SlaThreshold[]>([
    { priority: "high", responseTime: 4, escalationTime: 8, enabled: true },
    { priority: "medium", responseTime: 12, escalationTime: 24, enabled: true },
    { priority: "low", responseTime: 48, escalationTime: 72, enabled: true },
  ])

  const [businessHours, setBusinessHours] = useState({
    enabled: true,
    start: "09:00",
    end: "17:00",
    timezone: "UTC-5",
    weekendsIncluded: false,
  })

  const updateThreshold = (priority: string, field: string, value: number | boolean) => {
    setThresholds((prev) =>
      prev.map((threshold) => (threshold.priority === priority ? { ...threshold, [field]: value } : threshold)),
    )
  }

  const handleSave = () => {
    console.log("Saving SLA settings:", { thresholds, businessHours })
    alert("SLA settings saved successfully!")
  }

  const handleReset = () => {
    setThresholds([
      { priority: "high", responseTime: 4, escalationTime: 8, enabled: true },
      { priority: "medium", responseTime: 12, escalationTime: 24, enabled: true },
      { priority: "low", responseTime: 48, escalationTime: 72, enabled: true },
    ])
    alert("SLA settings reset to defaults")
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-destructive text-destructive-foreground"
      case "medium":
        return "bg-secondary text-secondary-foreground"
      case "low":
        return "bg-muted text-muted-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="space-y-6">
      {/* SLA Thresholds */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground flex items-center">
            <Clock className="h-5 w-5 mr-2 text-primary" />
            Response Time Thresholds
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {thresholds.map((threshold) => (
            <div key={threshold.priority} className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Badge className={getPriorityColor(threshold.priority)}>{threshold.priority} priority</Badge>
                  <Switch
                    checked={threshold.enabled}
                    onCheckedChange={(checked) => updateThreshold(threshold.priority, "enabled", checked)}
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{threshold.enabled ? "Active" : "Disabled"}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pl-6">
                <div className="space-y-2">
                  <Label htmlFor={`response-${threshold.priority}`} className="text-card-foreground">
                    First Response Time (hours)
                  </Label>
                  <Input
                    id={`response-${threshold.priority}`}
                    type="number"
                    value={threshold.responseTime}
                    onChange={(e) =>
                      updateThreshold(threshold.priority, "responseTime", Number.parseInt(e.target.value) || 0)
                    }
                    disabled={!threshold.enabled}
                    className="bg-input border-border text-foreground"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`escalation-${threshold.priority}`} className="text-card-foreground">
                    Escalation Time (hours)
                  </Label>
                  <Input
                    id={`escalation-${threshold.priority}`}
                    type="number"
                    value={threshold.escalationTime}
                    onChange={(e) =>
                      updateThreshold(threshold.priority, "escalationTime", Number.parseInt(e.target.value) || 0)
                    }
                    disabled={!threshold.enabled}
                    className="bg-input border-border text-foreground"
                  />
                </div>
              </div>

              {threshold.priority !== "low" && <Separator />}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Business Hours */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Business Hours Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-card-foreground">Enable Business Hours</Label>
              <p className="text-sm text-muted-foreground">SLA calculations only apply during business hours</p>
            </div>
            <Switch
              checked={businessHours.enabled}
              onCheckedChange={(checked) => setBusinessHours((prev) => ({ ...prev, enabled: checked }))}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="start-time" className="text-card-foreground">
                Start Time
              </Label>
              <Input
                id="start-time"
                type="time"
                value={businessHours.start}
                onChange={(e) => setBusinessHours((prev) => ({ ...prev, start: e.target.value }))}
                disabled={!businessHours.enabled}
                className="bg-input border-border text-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="end-time" className="text-card-foreground">
                End Time
              </Label>
              <Input
                id="end-time"
                type="time"
                value={businessHours.end}
                onChange={(e) => setBusinessHours((prev) => ({ ...prev, end: e.target.value }))}
                disabled={!businessHours.enabled}
                className="bg-input border-border text-foreground"
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="text-card-foreground">Include Weekends</Label>
              <p className="text-sm text-muted-foreground">Apply SLA thresholds on weekends</p>
            </div>
            <Switch
              checked={businessHours.weekendsIncluded}
              onCheckedChange={(checked) => setBusinessHours((prev) => ({ ...prev, weekendsIncluded: checked }))}
              disabled={!businessHours.enabled}
            />
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex items-center justify-end space-x-4">
        <Button variant="outline" onClick={handleReset} className="border-border text-foreground bg-transparent">
          <RotateCcw className="h-4 w-4 mr-2" />
          Reset to Defaults
        </Button>
        <Button onClick={handleSave} className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </div>
    </div>
  )
}
