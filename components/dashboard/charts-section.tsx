"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"
import { useDashboardOverview, useEmailVolumeAnalytics, useResponseTimeAnalytics } from "@/hooks/use-api"
import { Skeleton } from "@/components/ui/skeleton"

export function ChartsSection() {
  const { data: overview, loading: overviewLoading } = useDashboardOverview()
  const { data: volumeData, loading: volumeLoading } = useEmailVolumeAnalytics("7d", "daily")
  const { data: responseData, loading: responseLoading } = useResponseTimeAnalytics("7d")

  const isLoading = overviewLoading || volumeLoading || responseLoading

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i} className="bg-card border-border">
            <CardHeader>
              <Skeleton className="h-6 w-32" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-[250px] w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  const priorityData = overview
    ? [
        { name: "High Priority", value: overview.priority_distribution.high, color: "#ff4081" },
        { name: "Medium Priority", value: overview.priority_distribution.medium, color: "#00ffcc" },
        { name: "Low Priority", value: overview.priority_distribution.low, color: "#ffffff" },
      ]
    : []

  const responseTimeData =
    responseData?.trend_data?.map((item) => ({
      time: new Date(item.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      avgTime: item.avg_response_time,
    })) || []

  const qualityData = responseData
    ? [
        { metric: "SLA Compliance", score: responseData.sla_compliance_rate, fullMark: 100 },
        { metric: "High Priority", score: responseData.by_priority?.high?.compliance_rate || 0, fullMark: 100 },
        { metric: "Medium Priority", score: responseData.by_priority?.medium?.compliance_rate || 0, fullMark: 100 },
        { metric: "Low Priority", score: responseData.by_priority?.low?.compliance_rate || 0, fullMark: 100 },
        {
          metric: "Overall Performance",
          score: (responseData.sla_compliance_rate + (responseData.by_priority?.high?.compliance_rate || 0)) / 2,
          fullMark: 100,
        },
      ]
    : []

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      {/* Priority Breakdown Pie Chart */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Priority Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={priorityData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {priorityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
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
            {priorityData.map((item) => (
              <div key={item.name} className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-muted-foreground">{item.name}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Response Time Trend */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Response Time Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={responseTimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#282c34" />
              <XAxis dataKey="time" stroke="#ffffff" fontSize={12} />
              <YAxis stroke="#ffffff" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e1e2f",
                  border: "1px solid #282c34",
                  borderRadius: "8px",
                  color: "#ffffff",
                }}
              />
              <Line
                type="monotone"
                dataKey="avgTime"
                stroke="#00ffcc"
                strokeWidth={3}
                dot={{ fill: "#00ffcc", strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: "#00ffcc", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Quality Radar Chart */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">SLA Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart data={qualityData}>
              <PolarGrid stroke="#282c34" />
              <PolarAngleAxis dataKey="metric" tick={{ fontSize: 12, fill: "#ffffff" }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10, fill: "#ffffff" }} tickCount={5} />
              <Radar name="Score" dataKey="score" stroke="#00ffcc" fill="#00ffcc" fillOpacity={0.3} strokeWidth={2} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e1e2f",
                  border: "1px solid #282c34",
                  borderRadius: "8px",
                  color: "#ffffff",
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
