"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { SlaSettings } from "@/components/settings/sla-settings"
import { NotificationSettings } from "@/components/settings/notification-settings"
import { DocumentSources } from "@/components/settings/document-sources"
import { SystemSettings } from "@/components/settings/system-settings"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Clock, Bell, FileText, Cog } from "lucide-react"

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Settings</h1>
            <p className="text-muted-foreground">Configure system preferences and thresholds</p>
          </div>
        </div>

        <Tabs defaultValue="sla" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-muted">
            <TabsTrigger value="sla" className="flex items-center space-x-2">
              <Clock className="h-4 w-4" />
              <span>SLA Thresholds</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center space-x-2">
              <Bell className="h-4 w-4" />
              <span>Notifications</span>
            </TabsTrigger>
            <TabsTrigger value="documents" className="flex items-center space-x-2">
              <FileText className="h-4 w-4" />
              <span>Documents</span>
            </TabsTrigger>
            <TabsTrigger value="system" className="flex items-center space-x-2">
              <Cog className="h-4 w-4" />
              <span>System</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="sla">
            <SlaSettings />
          </TabsContent>

          <TabsContent value="notifications">
            <NotificationSettings />
          </TabsContent>

          <TabsContent value="documents">
            <DocumentSources />
          </TabsContent>

          <TabsContent value="system">
            <SystemSettings />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
