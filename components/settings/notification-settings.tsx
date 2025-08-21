"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Bell, Mail, MessageSquare, Save, TestTube } from "lucide-react"
import { useState } from "react"

interface NotificationChannel {
  type: "email" | "slack" | "webhook"
  enabled: boolean
  config: Record<string, string>
}

interface NotificationRule {
  id: string
  name: string
  trigger: string
  channels: string[]
  enabled: boolean
}

export function NotificationSettings() {
  const [channels, setChannels] = useState<NotificationChannel[]>([
    {
      type: "email",
      enabled: true,
      config: {
        recipients: "admin@university.edu,manager@university.edu",
        subject: "[SQI Alert] {alert_type}",
      },
    },
    {
      type: "slack",
      enabled: false,
      config: {
        webhook: "",
        channel: "#support-alerts",
      },
    },
    {
      type: "webhook",
      enabled: false,
      config: {
        url: "",
        method: "POST",
      },
    },
  ])

  const [rules, setRules] = useState<NotificationRule[]>([
    {
      id: "1",
      name: "High Priority Overdue",
      trigger: "high_priority_overdue",
      channels: ["email"],
      enabled: true,
    },
    {
      id: "2",
      name: "SLA Breach",
      trigger: "sla_breach",
      channels: ["email", "slack"],
      enabled: true,
    },
    {
      id: "3",
      name: "Negative Sentiment",
      trigger: "negative_sentiment",
      channels: ["email"],
      enabled: false,
    },
    {
      id: "4",
      name: "Incorrect Information",
      trigger: "incorrect_info",
      channels: ["email"],
      enabled: true,
    },
  ])

  const updateChannel = (type: string, field: string, value: string | boolean) => {
    setChannels((prev) =>
      prev.map((channel) =>
        channel.type === type
          ? {
              ...channel,
              [field === "enabled" ? "enabled" : "config"]:
                field === "enabled" ? value : { ...channel.config, [field]: value },
            }
          : channel,
      ),
    )
  }

  const updateRule = (id: string, field: string, value: boolean | string[]) => {
    setRules((prev) => prev.map((rule) => (rule.id === id ? { ...rule, [field]: value } : rule)))
  }

  const handleSave = () => {
    console.log("Saving notification settings:", { channels, rules })
    alert("Notification settings saved successfully!")
  }

  const handleTestNotification = (channelType: string) => {
    console.log(`Testing ${channelType} notification`)
    alert(`Test notification sent via ${channelType}!`)
  }

  const getChannelIcon = (type: string) => {
    switch (type) {
      case "email":
        return <Mail className="h-4 w-4" />
      case "slack":
        return <MessageSquare className="h-4 w-4" />
      case "webhook":
        return <Bell className="h-4 w-4" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Notification Channels */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground flex items-center">
            <Bell className="h-5 w-5 mr-2 text-primary" />
            Notification Channels
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {channels.map((channel) => (
            <div key={channel.type} className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {getChannelIcon(channel.type)}
                  <div>
                    <h4 className="text-sm font-medium text-card-foreground capitalize">{channel.type}</h4>
                    <p className="text-xs text-muted-foreground">
                      {channel.enabled ? "Active" : "Disabled"} notification channel
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={channel.enabled}
                    onCheckedChange={(checked) => updateChannel(channel.type, "enabled", checked)}
                  />
                  {channel.enabled && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleTestNotification(channel.type)}
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      <TestTube className="h-3 w-3 mr-1" />
                      Test
                    </Button>
                  )}
                </div>
              </div>

              {channel.enabled && (
                <div className="pl-7 space-y-3">
                  {channel.type === "email" && (
                    <>
                      <div className="space-y-2">
                        <Label className="text-card-foreground">Recipients (comma-separated)</Label>
                        <Input
                          value={channel.config.recipients}
                          onChange={(e) => updateChannel(channel.type, "recipients", e.target.value)}
                          placeholder="admin@example.com, manager@example.com"
                          className="bg-input border-border text-foreground"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-card-foreground">Subject Template</Label>
                        <Input
                          value={channel.config.subject}
                          onChange={(e) => updateChannel(channel.type, "subject", e.target.value)}
                          placeholder="[Alert] {alert_type}"
                          className="bg-input border-border text-foreground"
                        />
                      </div>
                    </>
                  )}

                  {channel.type === "slack" && (
                    <>
                      <div className="space-y-2">
                        <Label className="text-card-foreground">Webhook URL</Label>
                        <Input
                          value={channel.config.webhook}
                          onChange={(e) => updateChannel(channel.type, "webhook", e.target.value)}
                          placeholder="https://hooks.slack.com/services/..."
                          className="bg-input border-border text-foreground"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-card-foreground">Channel</Label>
                        <Input
                          value={channel.config.channel}
                          onChange={(e) => updateChannel(channel.type, "channel", e.target.value)}
                          placeholder="#support-alerts"
                          className="bg-input border-border text-foreground"
                        />
                      </div>
                    </>
                  )}

                  {channel.type === "webhook" && (
                    <>
                      <div className="space-y-2">
                        <Label className="text-card-foreground">Webhook URL</Label>
                        <Input
                          value={channel.config.url}
                          onChange={(e) => updateChannel(channel.type, "url", e.target.value)}
                          placeholder="https://api.example.com/webhook"
                          className="bg-input border-border text-foreground"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-card-foreground">HTTP Method</Label>
                        <Select
                          value={channel.config.method}
                          onValueChange={(value) => updateChannel(channel.type, "method", value)}
                        >
                          <SelectTrigger className="bg-input border-border text-foreground">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="POST">POST</SelectItem>
                            <SelectItem value="PUT">PUT</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Notification Rules */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Alert Rules</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {rules.map((rule) => (
            <div key={rule.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center space-x-3">
                <Switch checked={rule.enabled} onCheckedChange={(checked) => updateRule(rule.id, "enabled", checked)} />
                <div>
                  <h4 className="text-sm font-medium text-card-foreground">{rule.name}</h4>
                  <div className="flex items-center space-x-2 mt-1">
                    {rule.channels.map((channel) => (
                      <Badge key={channel} variant="outline" className="text-xs">
                        {channel}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              <Badge variant={rule.enabled ? "default" : "secondary"} className="text-xs">
                {rule.enabled ? "Active" : "Disabled"}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex items-center justify-end">
        <Button onClick={handleSave} className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </div>
    </div>
  )
}
