"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Trophy, Medal, Award, ArrowUpDown, TrendingUp, TrendingDown } from "lucide-react"
import { useState } from "react"
import type { Agent } from "@/app/agents/page"

// Mock data (same as agent-cards.tsx)
const mockAgents: Agent[] = [
  {
    id: "1",
    name: "Sarah Mitchell",
    email: "sarah.mitchell@university.edu",
    avatar: "/professional-woman-diverse.png",
    department: "general",
    joinDate: "2023-01-15",
    responseRates: { high: 95, medium: 88, low: 92, overall: 91 },
    avgResponseTime: 1.2,
    accuracy: 96,
    toneScore: 94,
    compliance: 98,
    totalEmails: 342,
    resolvedEmails: 331,
    status: "active",
  },
  {
    id: "2",
    name: "Michael Chen",
    email: "michael.chen@university.edu",
    avatar: "/professional-man.png",
    department: "technical",
    joinDate: "2022-08-20",
    responseRates: { high: 92, medium: 85, low: 89, overall: 88 },
    avgResponseTime: 2.1,
    accuracy: 94,
    toneScore: 87,
    compliance: 95,
    totalEmails: 298,
    resolvedEmails: 285,
    status: "active",
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    email: "emily.rodriguez@university.edu",
    avatar: "/hispanic-professional-woman.png",
    department: "billing",
    joinDate: "2023-03-10",
    responseRates: { high: 89, medium: 91, low: 94, overall: 92 },
    avgResponseTime: 1.8,
    accuracy: 92,
    toneScore: 96,
    compliance: 97,
    totalEmails: 267,
    resolvedEmails: 258,
    status: "active",
  },
  {
    id: "4",
    name: "David Thompson",
    email: "david.thompson@university.edu",
    avatar: "/professional-man-beard.png",
    department: "academic",
    joinDate: "2021-11-05",
    responseRates: { high: 87, medium: 83, low: 86, overall: 85 },
    avgResponseTime: 2.8,
    accuracy: 89,
    toneScore: 82,
    compliance: 91,
    totalEmails: 189,
    resolvedEmails: 175,
    status: "away",
  },
  {
    id: "5",
    name: "Lisa Park",
    email: "lisa.park@university.edu",
    avatar: "/professional-asian-woman.png",
    department: "general",
    joinDate: "2023-06-01",
    responseRates: { high: 93, medium: 90, low: 88, overall: 90 },
    avgResponseTime: 1.5,
    accuracy: 95,
    toneScore: 91,
    compliance: 96,
    totalEmails: 156,
    resolvedEmails: 148,
    status: "active",
  },
  {
    id: "6",
    name: "James Wilson",
    email: "james.wilson@university.edu",
    avatar: "/professional-man-glasses.png",
    department: "technical",
    joinDate: "2022-02-14",
    responseRates: { high: 84, medium: 79, low: 82, overall: 81 },
    avgResponseTime: 3.2,
    accuracy: 87,
    toneScore: 79,
    compliance: 88,
    totalEmails: 134,
    resolvedEmails: 121,
    status: "offline",
  },
]

interface AgentLeaderboardProps {
  sortBy: string
  filterDepartment: string
}

export function AgentLeaderboard({ sortBy, filterDepartment }: AgentLeaderboardProps) {
  const [sortColumn, setSortColumn] = useState(sortBy)
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc")

  // Filter and sort agents
  const filteredAgents = mockAgents
    .filter((agent) => filterDepartment === "all" || agent.department === filterDepartment)
    .sort((a, b) => {
      let aValue: number, bValue: number

      switch (sortColumn) {
        case "accuracy":
          aValue = a.accuracy
          bValue = b.accuracy
          break
        case "tone":
          aValue = a.toneScore
          bValue = b.toneScore
          break
        case "compliance":
          aValue = a.compliance
          bValue = b.compliance
          break
        case "responseTime":
          aValue = a.avgResponseTime
          bValue = b.avgResponseTime
          break
        case "totalEmails":
          aValue = a.totalEmails
          bValue = b.totalEmails
          break
        default:
          aValue = a.responseRates.overall
          bValue = b.responseRates.overall
      }

      if (sortDirection === "asc") {
        return aValue - bValue
      } else {
        return bValue - aValue
      }
    })

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortColumn(column)
      setSortDirection("desc")
    }
  }

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Trophy className="h-5 w-5 text-chart-5" />
      case 1:
        return <Medal className="h-5 w-5 text-muted-foreground" />
      case 2:
        return <Award className="h-5 w-5 text-chart-4" />
      default:
        return <span className="text-muted-foreground font-medium">#{index + 1}</span>
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-primary text-primary-foreground"
      case "away":
        return "bg-secondary text-secondary-foreground"
      case "offline":
        return "bg-muted text-muted-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getDepartmentName = (dept: string) => {
    switch (dept) {
      case "general":
        return "General"
      case "technical":
        return "Technical"
      case "billing":
        return "Billing"
      case "academic":
        return "Academic"
      default:
        return dept
    }
  }

  const getPerformanceIndicator = (score: number, isResponseTime = false) => {
    const threshold = isResponseTime ? 2.0 : 90
    const isGood = isResponseTime ? score <= threshold : score >= threshold

    return isGood ? (
      <TrendingUp className="h-4 w-4 text-chart-1" />
    ) : (
      <TrendingDown className="h-4 w-4 text-destructive" />
    )
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground flex items-center">
          <Trophy className="h-5 w-5 mr-2 text-primary" />
          Agent Leaderboard ({filteredAgents.length} agents)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border border-border">
          <Table>
            <TableHeader>
              <TableRow className="border-border">
                <TableHead className="text-card-foreground">Rank</TableHead>
                <TableHead className="text-card-foreground">Agent</TableHead>
                <TableHead className="text-card-foreground">Department</TableHead>
                <TableHead className="text-card-foreground">Status</TableHead>
                <TableHead className="text-card-foreground">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSort("overall")}
                    className="text-card-foreground hover:text-primary"
                  >
                    Overall Rate
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead className="text-card-foreground">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSort("responseTime")}
                    className="text-card-foreground hover:text-primary"
                  >
                    Avg Response
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead className="text-card-foreground">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSort("accuracy")}
                    className="text-card-foreground hover:text-primary"
                  >
                    Accuracy
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead className="text-card-foreground">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSort("tone")}
                    className="text-card-foreground hover:text-primary"
                  >
                    Tone
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead className="text-card-foreground">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSort("compliance")}
                    className="text-card-foreground hover:text-primary"
                  >
                    Compliance
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead className="text-card-foreground">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSort("totalEmails")}
                    className="text-card-foreground hover:text-primary"
                  >
                    Total Emails
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAgents.map((agent, index) => (
                <TableRow key={agent.id} className="border-border hover:bg-muted/50">
                  <TableCell>
                    <div className="flex items-center justify-center w-8">{getRankIcon(index)}</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={agent.avatar || "/placeholder.svg"} alt={agent.name} />
                        <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                          {agent.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-card-foreground">{agent.name}</div>
                        <div className="text-xs text-muted-foreground">{agent.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-card-foreground">{getDepartmentName(agent.department)}</span>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(agent.status)}>{agent.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-card-foreground">{agent.responseRates.overall}%</span>
                      {getPerformanceIndicator(agent.responseRates.overall)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-card-foreground">{agent.avgResponseTime}h</span>
                      {getPerformanceIndicator(agent.avgResponseTime, true)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-medium text-chart-1">{agent.accuracy}%</span>
                  </TableCell>
                  <TableCell>
                    <span className="font-medium text-chart-2">{agent.toneScore}%</span>
                  </TableCell>
                  <TableCell>
                    <span className="font-medium text-chart-3">{agent.compliance}%</span>
                  </TableCell>
                  <TableCell>
                    <div className="text-center">
                      <div className="font-medium text-card-foreground">{agent.totalEmails}</div>
                      <div className="text-xs text-muted-foreground">({agent.resolvedEmails} resolved)</div>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
