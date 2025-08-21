"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Clock, Target } from "lucide-react"
import { format, subDays } from "date-fns"
import type { ReportData } from "@/app/reports/page"

// Mock data generator
const generateMockData = (date: Date, days = 1): ReportData[] => {
  const data: ReportData[] = []
  for (let i = 0; i < days; i++) {
    const currentDate = subDays(date, days - 1 - i)
    data.push({
      date: format(currentDate, "yyyy-MM-dd"),
      emailVolume: {
        high: Math.floor(Math.random() * 30) + 15,
        medium: Math.floor(Math.random() * 80) + 120,
        low: Math.floor(Math.random() * 40) + 50,
        total: 0, // Will be calculated
      },
      responseMetrics: {
        responseRate: Math.floor(Math.random() * 15) + 85,
        slaBreaches: Math.floor(Math.random() * 8) + 2,
        avgResponseTime: Math.random() * 2 + 1.5,
      },
      qualityMetrics: {
        accuracy: Math.floor(Math.random() * 10) + 90,
        tone: Math.floor(Math.random() * 15) + 85,
        compliance: Math.floor(Math.random() * 8) + 92,
      },
    })
  }

  // Calculate totals
  data.forEach((item) => {
    item.emailVolume.total = item.emailVolume.high + item.emailVolume.medium + item.emailVolume.low
  })

  return data
}

interface ReportViewerProps {
  selectedDate: Date
  reportType: string
  dateRange: { from: Date | undefined; to: Date | undefined }
}

export function ReportViewer({ selectedDate, reportType, dateRange }: ReportViewerProps) {
  // Generate mock data based on report type
  const reportData =
    reportType === "daily" ? generateMockData(selectedDate, 1) : generateMockData(dateRange?.to || new Date(), 7)

  const currentData = reportData[reportData.length - 1]
  const previousData = reportData.length > 1 ? reportData[reportData.length - 2] : null

  // Prepare chart data
  const volumeChartData = reportData.map((item) => ({
    date: format(new Date(item.date), "MMM dd"),
    high: item.emailVolume.high,
    medium: item.emailVolume.medium,
    low: item.emailVolume.low,
    total: item.emailVolume.total,
  }))

  const qualityTrendData = reportData.map((item) => ({
    date: format(new Date(item.date), "MMM dd"),
    accuracy: item.qualityMetrics.accuracy,
    tone: item.qualityMetrics.tone,
    compliance: item.qualityMetrics.compliance,
  }))

  const slaBreachData = [
    { name: "On Time", value: currentData.emailVolume.total - currentData.responseMetrics.slaBreaches },
    { name: "SLA Breached", value: currentData.responseMetrics.slaBreaches },
  ]

  const getChangeIndicator = (current: number, previous: number | undefined, isInverse = false) => {
    if (!previous) return null
    const change = current - previous
    const isPositive = isInverse ? change < 0 : change > 0
    return (
      <div className={`flex items-center space-x-1 ${isPositive ? "text-chart-1" : "text-destructive"}`}>
        {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
        <span className="text-xs">{Math.abs(change).toFixed(1)}</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-card-foreground">Total Emails</CardTitle>
            <Target className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-card-foreground">{currentData.emailVolume.total}</div>
            <div className="flex items-center justify-between mt-1">
              <p className="text-xs text-muted-foreground">
                H:{currentData.emailVolume.high} M:{currentData.emailVolume.medium} L:{currentData.emailVolume.low}
              </p>
              {getChangeIndicator(currentData.emailVolume.total, previousData?.emailVolume.total)}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-card-foreground">Response Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-chart-1" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-card-foreground">{currentData.responseMetrics.responseRate}%</div>
            <div className="flex items-center justify-between mt-1">
              <p className="text-xs text-muted-foreground">Target: 95%</p>
              {getChangeIndicator(currentData.responseMetrics.responseRate, previousData?.responseMetrics.responseRate)}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-card-foreground">SLA Breaches</CardTitle>
            <AlertTriangle className="h-4 w-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-card-foreground">{currentData.responseMetrics.slaBreaches}</div>
            <div className="flex items-center justify-between mt-1">
              <p className="text-xs text-muted-foreground">
                {((currentData.responseMetrics.slaBreaches / currentData.emailVolume.total) * 100).toFixed(1)}% of total
              </p>
              {getChangeIndicator(
                currentData.responseMetrics.slaBreaches,
                previousData?.responseMetrics.slaBreaches,
                true,
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-card-foreground">Avg Response Time</CardTitle>
            <Clock className="h-4 w-4 text-chart-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-card-foreground">
              {currentData.responseMetrics.avgResponseTime.toFixed(1)}h
            </div>
            <div className="flex items-center justify-between mt-1">
              <p className="text-xs text-muted-foreground">Target: 2.0h</p>
              {getChangeIndicator(
                currentData.responseMetrics.avgResponseTime,
                previousData?.responseMetrics.avgResponseTime,
                true,
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Email Volume by Priority */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-card-foreground">Email Volume by Priority</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={volumeChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#282c34" />
                <XAxis dataKey="date" stroke="#ffffff" fontSize={12} />
                <YAxis stroke="#ffffff" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e1e2f",
                    border: "1px solid #282c34",
                    borderRadius: "8px",
                    color: "#ffffff",
                  }}
                />
                <Bar dataKey="high" stackId="a" fill="#ff4081" name="High Priority" />
                <Bar dataKey="medium" stackId="a" fill="#00ffcc" name="Medium Priority" />
                <Bar dataKey="low" stackId="a" fill="#ffffff" name="Low Priority" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* SLA Performance */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-card-foreground">SLA Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={slaBreachData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  <Cell fill="#00ffcc" />
                  <Cell fill="#ff4081" />
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e1e2f",
                    border: "1px solid #282c34",
                    borderRadius: "8px",
                    color: "#ffffff",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center space-x-4 mt-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-xs text-muted-foreground">On Time</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-secondary" />
                <span className="text-xs text-muted-foreground">SLA Breached</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quality Trends */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-card-foreground">Quality Metrics Trend</CardTitle>
            <div className="flex space-x-4">
              <Badge variant="outline" className="text-chart-1 border-chart-1">
                Accuracy: {currentData.qualityMetrics.accuracy}%
              </Badge>
              <Badge variant="outline" className="text-chart-2 border-chart-2">
                Tone: {currentData.qualityMetrics.tone}%
              </Badge>
              <Badge variant="outline" className="text-chart-3 border-chart-3">
                Compliance: {currentData.qualityMetrics.compliance}%
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={qualityTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#282c34" />
              <XAxis dataKey="date" stroke="#ffffff" fontSize={12} />
              <YAxis domain={[70, 100]} stroke="#ffffff" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e1e2f",
                  border: "1px solid #282c34",
                  borderRadius: "8px",
                  color: "#ffffff",
                }}
              />
              <Area
                type="monotone"
                dataKey="accuracy"
                stackId="1"
                stroke="#00ffcc"
                fill="#00ffcc"
                fillOpacity={0.3}
                name="Accuracy"
              />
              <Area
                type="monotone"
                dataKey="tone"
                stackId="2"
                stroke="#ff4081"
                fill="#ff4081"
                fillOpacity={0.3}
                name="Tone"
              />
              <Area
                type="monotone"
                dataKey="compliance"
                stackId="3"
                stroke="#ffffff"
                fill="#ffffff"
                fillOpacity={0.3}
                name="Compliance"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
