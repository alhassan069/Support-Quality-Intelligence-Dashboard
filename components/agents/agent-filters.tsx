"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LayoutGrid, Table, Users, TrendingUp } from "lucide-react"

interface AgentFiltersProps {
  viewMode: "cards" | "table"
  onViewModeChange: (mode: "cards" | "table") => void
  sortBy: string
  onSortByChange: (sortBy: string) => void
  filterDepartment: string
  onFilterDepartmentChange: (department: string) => void
}

export function AgentFilters({
  viewMode,
  onViewModeChange,
  sortBy,
  onSortByChange,
  filterDepartment,
  onFilterDepartmentChange,
}: AgentFiltersProps) {
  return (
    <Card className="bg-card border-border">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold text-card-foreground">Performance Overview</h3>
            </div>

            {/* Department Filter */}
            <Select value={filterDepartment} onValueChange={onFilterDepartmentChange}>
              <SelectTrigger className="w-48 bg-input border-border text-foreground">
                <SelectValue placeholder="All departments" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="general">General Support</SelectItem>
                <SelectItem value="technical">Technical Support</SelectItem>
                <SelectItem value="billing">Billing Support</SelectItem>
                <SelectItem value="academic">Academic Support</SelectItem>
              </SelectContent>
            </Select>

            {/* Sort By */}
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
              <Select value={sortBy} onValueChange={onSortByChange}>
                <SelectTrigger className="w-48 bg-input border-border text-foreground">
                  <SelectValue placeholder="Sort by..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="overall">Overall Performance</SelectItem>
                  <SelectItem value="accuracy">Accuracy Score</SelectItem>
                  <SelectItem value="tone">Tone Score</SelectItem>
                  <SelectItem value="compliance">Compliance Rate</SelectItem>
                  <SelectItem value="responseTime">Response Time</SelectItem>
                  <SelectItem value="totalEmails">Total Emails</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center space-x-2 bg-muted rounded-lg p-1">
            <Button
              variant={viewMode === "cards" ? "default" : "ghost"}
              size="sm"
              onClick={() => onViewModeChange("cards")}
              className={viewMode === "cards" ? "bg-primary text-primary-foreground" : ""}
            >
              <LayoutGrid className="h-4 w-4 mr-2" />
              Cards
            </Button>
            <Button
              variant={viewMode === "table" ? "default" : "ghost"}
              size="sm"
              onClick={() => onViewModeChange("table")}
              className={viewMode === "table" ? "bg-primary text-primary-foreground" : ""}
            >
              <Table className="h-4 w-4 mr-2" />
              Table
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
