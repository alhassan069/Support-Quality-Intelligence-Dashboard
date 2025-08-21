"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { FileText, Plus, ExternalLink, Trash2, RefreshCw, CheckCircle, XCircle } from "lucide-react"
import { useState } from "react"

interface DocumentSource {
  id: string
  name: string
  type: "google_drive" | "sharepoint" | "confluence" | "notion"
  url: string
  status: "connected" | "error" | "syncing"
  lastSync: string
  documentCount: number
}

export function DocumentSources() {
  const [sources, setSources] = useState<DocumentSource[]>([
    {
      id: "1",
      name: "Support Knowledge Base",
      type: "google_drive",
      url: "https://drive.google.com/drive/folders/1abc123",
      status: "connected",
      lastSync: "2024-01-15T10:30:00Z",
      documentCount: 47,
    },
    {
      id: "2",
      name: "Policy Documents",
      type: "sharepoint",
      url: "https://university.sharepoint.com/sites/policies",
      status: "connected",
      lastSync: "2024-01-15T09:15:00Z",
      documentCount: 23,
    },
    {
      id: "3",
      name: "FAQ Database",
      type: "confluence",
      url: "https://university.atlassian.net/wiki/spaces/FAQ",
      status: "error",
      lastSync: "2024-01-14T16:20:00Z",
      documentCount: 0,
    },
  ])

  const [newSource, setNewSource] = useState({
    name: "",
    type: "google_drive",
    url: "",
  })

  const [showAddForm, setShowAddForm] = useState(false)

  const handleAddSource = () => {
    if (newSource.name && newSource.url) {
      const source: DocumentSource = {
        id: Date.now().toString(),
        name: newSource.name,
        type: newSource.type as DocumentSource["type"],
        url: newSource.url,
        status: "syncing",
        lastSync: new Date().toISOString(),
        documentCount: 0,
      }
      setSources((prev) => [...prev, source])
      setNewSource({ name: "", type: "google_drive", url: "" })
      setShowAddForm(false)
      alert("Document source added successfully!")
    }
  }

  const handleRemoveSource = (id: string) => {
    setSources((prev) => prev.filter((source) => source.id !== id))
    alert("Document source removed")
  }

  const handleSyncSource = (id: string) => {
    setSources((prev) =>
      prev.map((source) =>
        source.id === id ? { ...source, status: "syncing" as const, lastSync: new Date().toISOString() } : source,
      ),
    )
    // Simulate sync completion
    setTimeout(() => {
      setSources((prev) =>
        prev.map((source) =>
          source.id === id
            ? {
                ...source,
                status: "connected" as const,
                documentCount: Math.floor(Math.random() * 50) + 10,
              }
            : source,
        ),
      )
    }, 2000)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "connected":
        return <CheckCircle className="h-4 w-4 text-chart-1" />
      case "error":
        return <XCircle className="h-4 w-4 text-destructive" />
      case "syncing":
        return <RefreshCw className="h-4 w-4 text-chart-4 animate-spin" />
      default:
        return <XCircle className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected":
        return "bg-chart-1 text-foreground"
      case "error":
        return "bg-destructive text-destructive-foreground"
      case "syncing":
        return "bg-chart-4 text-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getTypeIcon = (type: string) => {
    return <FileText className="h-4 w-4 text-primary" />
  }

  return (
    <div className="space-y-6">
      {/* Connected Sources */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-card-foreground flex items-center">
              <FileText className="h-5 w-5 mr-2 text-primary" />
              Document Sources ({sources.length})
            </CardTitle>
            <Button
              onClick={() => setShowAddForm(!showAddForm)}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Source
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Add New Source Form */}
          {showAddForm && (
            <div className="p-4 border border-border rounded-lg bg-muted/20 space-y-4">
              <h4 className="text-sm font-medium text-card-foreground">Add New Document Source</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-card-foreground">Source Name</Label>
                  <Input
                    value={newSource.name}
                    onChange={(e) => setNewSource((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g., Support Knowledge Base"
                    className="bg-input border-border text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-card-foreground">Source Type</Label>
                  <select
                    value={newSource.type}
                    onChange={(e) => setNewSource((prev) => ({ ...prev, type: e.target.value }))}
                    className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground"
                  >
                    <option value="google_drive">Google Drive</option>
                    <option value="sharepoint">SharePoint</option>
                    <option value="confluence">Confluence</option>
                    <option value="notion">Notion</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-card-foreground">URL</Label>
                <Input
                  value={newSource.url}
                  onChange={(e) => setNewSource((prev) => ({ ...prev, url: e.target.value }))}
                  placeholder="https://drive.google.com/drive/folders/..."
                  className="bg-input border-border text-foreground"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Button onClick={handleAddSource} size="sm" className="bg-primary text-primary-foreground">
                  Add Source
                </Button>
                <Button
                  onClick={() => setShowAddForm(false)}
                  variant="outline"
                  size="sm"
                  className="border-border text-foreground"
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}

          {/* Existing Sources */}
          {sources.map((source) => (
            <div key={source.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center space-x-4">
                {getTypeIcon(source.type)}
                <div>
                  <h4 className="text-sm font-medium text-card-foreground">{source.name}</h4>
                  <div className="flex items-center space-x-2 mt-1">
                    <Badge variant="outline" className="text-xs capitalize">
                      {source.type.replace("_", " ")}
                    </Badge>
                    <Badge className={getStatusColor(source.status)}>{source.status}</Badge>
                    <span className="text-xs text-muted-foreground">{source.documentCount} documents</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Last sync: {new Date(source.lastSync).toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                {getStatusIcon(source.status)}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.open(source.url, "_blank")}
                  className="border-border text-foreground"
                >
                  <ExternalLink className="h-3 w-3" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleSyncSource(source.id)}
                  disabled={source.status === "syncing"}
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <RefreshCw className={`h-3 w-3 ${source.status === "syncing" ? "animate-spin" : ""}`} />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleRemoveSource(source.id)}
                  className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Sync Settings */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Synchronization Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-card-foreground">Auto-sync Interval</Label>
              <select className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground">
                <option value="15">Every 15 minutes</option>
                <option value="30">Every 30 minutes</option>
                <option value="60">Every hour</option>
                <option value="240">Every 4 hours</option>
                <option value="1440">Daily</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label className="text-card-foreground">Sync Timeout</Label>
              <select className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground">
                <option value="30">30 seconds</option>
                <option value="60">1 minute</option>
                <option value="300">5 minutes</option>
                <option value="600">10 minutes</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
