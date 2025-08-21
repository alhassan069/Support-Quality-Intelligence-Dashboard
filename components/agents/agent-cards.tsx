"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Mail, Target, Smile, CheckCircle, TrendingUp, TrendingDown } from "lucide-react"
import type { Agent } from "@/app/agents/page"

// Mock data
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

interface AgentCardsProps {
  sortBy: string
  filterDepartment: string
}

export function AgentCards({ sortBy, filterDepartment }: AgentCardsProps) {
  // Filter and sort agents
  const filteredAgents = mockAgents
    .filter((agent) => filterDepartment === "all" || agent.department === filterDepartment)
    .sort((a, b) => {
      switch (sortBy) {
        case "accuracy":
          return b.accuracy - a.accuracy
        case "tone":
          return b.toneScore - a.toneScore
        case "compliance":
          return b.compliance - a.compliance
        case "responseTime":
          return a.avgResponseTime - b.avgResponseTime
        case "totalEmails":
          return b.totalEmails - a.totalEmails
        default:
          return b.responseRates.overall - a.responseRates.overall
      }
    })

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
        return "General Support"
      case "technical":
        return "Technical Support"
      case "billing":
        return "Billing Support"
      case "academic":
        return "Academic Support"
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredAgents.map((agent, index) => (
        <Card key={agent.id} className="bg-card border-border hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={agent.avatar || "/placeholder.svg"} alt={agent.name} />
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {agent.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-lg text-card-foreground">{agent.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{getDepartmentName(agent.department)}</p>
                </div>
              </div>
              <div className="flex flex-col items-end space-y-1">
                <Badge className={getStatusColor(agent.status)}>{agent.status}</Badge>
                {index < 3 && (
                  <Badge variant="outline" className="text-xs text-primary border-primary">
                    Top Performer
                  </Badge>
                )}
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Overall Rate</span>
                  {getPerformanceIndicator(agent.responseRates.overall)}
                </div>
                <div className="text-2xl font-bold text-card-foreground">{agent.responseRates.overall}%</div>
                <Progress value={agent.responseRates.overall} className="h-2" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Avg Response</span>
                  {getPerformanceIndicator(agent.avgResponseTime, true)}
                </div>
                <div className="text-2xl font-bold text-card-foreground">{agent.avgResponseTime}h</div>
                <Progress value={Math.max(0, 100 - (agent.avgResponseTime / 4) * 100)} className="h-2" />
              </div>
            </div>

            {/* Priority Response Rates */}
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-card-foreground">Response Rates by Priority</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-destructive">High Priority</span>
                  <span className="text-card-foreground">{agent.responseRates.high}%</span>
                </div>
                <Progress value={agent.responseRates.high} className="h-1" />

                <div className="flex items-center justify-between text-sm">
                  <span className="text-secondary">Medium Priority</span>
                  <span className="text-card-foreground">{agent.responseRates.medium}%</span>
                </div>
                <Progress value={agent.responseRates.medium} className="h-1" />

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Low Priority</span>
                  <span className="text-card-foreground">{agent.responseRates.low}%</span>
                </div>
                <Progress value={agent.responseRates.low} className="h-1" />
              </div>
            </div>

            {/* Quality Scores */}
            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-border">
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <Target className="h-4 w-4 text-chart-1 mr-1" />
                </div>
                <div className="text-lg font-bold text-chart-1">{agent.accuracy}%</div>
                <div className="text-xs text-muted-foreground">Accuracy</div>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <Smile className="h-4 w-4 text-chart-2 mr-1" />
                </div>
                <div className="text-lg font-bold text-chart-2">{agent.toneScore}%</div>
                <div className="text-xs text-muted-foreground">Tone</div>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <CheckCircle className="h-4 w-4 text-chart-3 mr-1" />
                </div>
                <div className="text-lg font-bold text-chart-3">{agent.compliance}%</div>
                <div className="text-xs text-muted-foreground">Compliance</div>
              </div>
            </div>

            {/* Email Stats */}
            <div className="flex items-center justify-between pt-2 border-t border-border text-sm">
              <div className="flex items-center space-x-1">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">Total:</span>
                <span className="text-card-foreground font-medium">{agent.totalEmails}</span>
              </div>
              <div className="flex items-center space-x-1">
                <CheckCircle className="h-4 w-4 text-chart-1" />
                <span className="text-muted-foreground">Resolved:</span>
                <span className="text-card-foreground font-medium">{agent.resolvedEmails}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
