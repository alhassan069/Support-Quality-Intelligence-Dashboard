"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Cog, Database, Shield, Activity, Save, Download, Upload } from "lucide-react"
import { useState } from "react"

export function SystemSettings() {
  const [systemConfig, setSystemConfig] = useState({
    dataRetention: 90,
    maxEmailsPerPage: 50,
    enableAnalytics: true,
    enableAuditLog: true,
    autoArchive: true,
    debugMode: false,
  })

  const [backupSettings, setBackupSettings] = useState({
    autoBackup: true,
    backupFrequency: "daily",
    retentionPeriod: 30,
    lastBackup: "2024-01-15T02:00:00Z",
  })

  const handleSave = () => {
    console.log("Saving system settings:", { systemConfig, backupSettings })
    alert("System settings saved successfully!")
  }

  const handleExportConfig = () => {
    const config = { systemConfig, backupSettings }
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "sqi-config.json"
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImportConfig = () => {
    const input = document.createElement("input")
    input.type = "file"
    input.accept = ".json"
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (e) => {
          try {
            const config = JSON.parse(e.target?.result as string)
            if (config.systemConfig) setSystemConfig(config.systemConfig)
            if (config.backupSettings) setBackupSettings(config.backupSettings)
            alert("Configuration imported successfully!")
          } catch (error) {
            alert("Invalid configuration file")
          }
        }
        reader.readAsText(file)
      }
    }
    input.click()
  }

  const handleBackupNow = () => {
    setBackupSettings((prev) => ({ ...prev, lastBackup: new Date().toISOString() }))
    alert("Backup initiated successfully!")
  }

  return (
    <div className="space-y-6">
      {/* General System Settings */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground flex items-center">
            <Cog className="h-5 w-5 mr-2 text-primary" />
            General Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-card-foreground">Data Retention Period (days)</Label>
              <Input
                type="number"
                value={systemConfig.dataRetention}
                onChange={(e) =>
                  setSystemConfig((prev) => ({ ...prev, dataRetention: Number.parseInt(e.target.value) || 90 }))
                }
                className="bg-input border-border text-foreground"
              />
              <p className="text-xs text-muted-foreground">How long to keep email data before archiving</p>
            </div>

            <div className="space-y-2">
              <Label className="text-card-foreground">Max Emails Per Page</Label>
              <Input
                type="number"
                value={systemConfig.maxEmailsPerPage}
                onChange={(e) =>
                  setSystemConfig((prev) => ({ ...prev, maxEmailsPerPage: Number.parseInt(e.target.value) || 50 }))
                }
                className="bg-input border-border text-foreground"
              />
              <p className="text-xs text-muted-foreground">Number of emails to display per page</p>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-card-foreground">Enable Analytics</Label>
                <p className="text-sm text-muted-foreground">Collect usage analytics and performance metrics</p>
              </div>
              <Switch
                checked={systemConfig.enableAnalytics}
                onCheckedChange={(checked) => setSystemConfig((prev) => ({ ...prev, enableAnalytics: checked }))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-card-foreground">Enable Audit Log</Label>
                <p className="text-sm text-muted-foreground">Track all user actions and system changes</p>
              </div>
              <Switch
                checked={systemConfig.enableAuditLog}
                onCheckedChange={(checked) => setSystemConfig((prev) => ({ ...prev, enableAuditLog: checked }))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-card-foreground">Auto-Archive Old Data</Label>
                <p className="text-sm text-muted-foreground">Automatically archive data older than retention period</p>
              </div>
              <Switch
                checked={systemConfig.autoArchive}
                onCheckedChange={(checked) => setSystemConfig((prev) => ({ ...prev, autoArchive: checked }))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-card-foreground">Debug Mode</Label>
                <p className="text-sm text-muted-foreground">Enable detailed logging for troubleshooting</p>
              </div>
              <Switch
                checked={systemConfig.debugMode}
                onCheckedChange={(checked) => setSystemConfig((prev) => ({ ...prev, debugMode: checked }))}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Backup & Recovery */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground flex items-center">
            <Database className="h-5 w-5 mr-2 text-primary" />
            Backup & Recovery
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-card-foreground">Automatic Backups</Label>
              <p className="text-sm text-muted-foreground">Enable scheduled system backups</p>
            </div>
            <Switch
              checked={backupSettings.autoBackup}
              onCheckedChange={(checked) => setBackupSettings((prev) => ({ ...prev, autoBackup: checked }))}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-card-foreground">Backup Frequency</Label>
              <select
                value={backupSettings.backupFrequency}
                onChange={(e) => setBackupSettings((prev) => ({ ...prev, backupFrequency: e.target.value }))}
                disabled={!backupSettings.autoBackup}
                className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground"
              >
                <option value="hourly">Hourly</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label className="text-card-foreground">Retention Period (days)</Label>
              <Input
                type="number"
                value={backupSettings.retentionPeriod}
                onChange={(e) =>
                  setBackupSettings((prev) => ({ ...prev, retentionPeriod: Number.parseInt(e.target.value) || 30 }))
                }
                disabled={!backupSettings.autoBackup}
                className="bg-input border-border text-foreground"
              />
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
            <div>
              <p className="text-sm font-medium text-card-foreground">Last Backup</p>
              <p className="text-xs text-muted-foreground">{new Date(backupSettings.lastBackup).toLocaleString()}</p>
            </div>
            <Button
              onClick={handleBackupNow}
              variant="outline"
              size="sm"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              <Database className="h-4 w-4 mr-2" />
              Backup Now
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* System Status */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground flex items-center">
            <Activity className="h-5 w-5 mr-2 text-primary" />
            System Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-chart-1">99.9%</div>
              <div className="text-sm text-muted-foreground">Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-chart-2">2.1GB</div>
              <div className="text-sm text-muted-foreground">Storage Used</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-chart-3">847</div>
              <div className="text-sm text-muted-foreground">Active Sessions</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-chart-4">v2.1.0</div>
              <div className="text-sm text-muted-foreground">Version</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Configuration Management */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground flex items-center">
            <Shield className="h-5 w-5 mr-2 text-primary" />
            Configuration Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-card-foreground">Import/Export Configuration</p>
              <p className="text-xs text-muted-foreground">Backup or restore system configuration settings</p>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                onClick={handleImportConfig}
                variant="outline"
                size="sm"
                className="border-border text-foreground bg-transparent"
              >
                <Upload className="h-4 w-4 mr-2" />
                Import
              </Button>
              <Button
                onClick={handleExportConfig}
                variant="outline"
                size="sm"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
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
