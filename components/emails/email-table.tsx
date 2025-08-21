"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ChevronLeft, ChevronRight, Mail } from "lucide-react"
import type { Email } from "@/app/emails/page"

// Mock data
const mockEmails: Email[] = [
  {
    id: "1",
    studentEmail: "sarah.johnson@university.edu",
    studentName: "Sarah Johnson",
    subject: "Billing Issue - Incorrect Charges",
    priority: "high",
    status: "overdue",
    firstResponseTime: null,
    accuracy: 0,
    tone: 0,
    compliance: 0,
    receivedAt: "2024-01-15T10:30:00Z",
    lastUpdated: "2024-01-15T10:30:00Z",
    thread: [
      {
        id: "1",
        from: "sarah.johnson@university.edu",
        to: "support@university.edu",
        content:
          "I've been charged twice for my tuition this semester. This is causing financial hardship and I need this resolved immediately.",
        timestamp: "2024-01-15T10:30:00Z",
        type: "incoming",
      },
    ],
    insights: {
      sentiment: "negative",
      sentimentScore: 0.2,
      factualCorrectness: "unverified",
      complianceNotes: ["Requires immediate attention due to financial impact"],
      suggestedActions: ["Escalate to billing department", "Provide temporary payment plan options"],
    },
  },
  {
    id: "2",
    studentEmail: "mike.chen@university.edu",
    studentName: "Mike Chen",
    subject: "Course Registration Question",
    priority: "medium",
    status: "responded",
    firstResponseTime: "1.2h",
    accuracy: 94,
    tone: 88,
    compliance: 96,
    receivedAt: "2024-01-15T09:15:00Z",
    lastUpdated: "2024-01-15T11:30:00Z",
    thread: [
      {
        id: "1",
        from: "mike.chen@university.edu",
        to: "support@university.edu",
        content:
          "Hi, I'm trying to register for CS 301 but it shows as full. Are there any waitlist options available?",
        timestamp: "2024-01-15T09:15:00Z",
        type: "incoming",
      },
      {
        id: "2",
        from: "support@university.edu",
        to: "mike.chen@university.edu",
        content:
          "Hello Mike, thank you for contacting us. CS 301 does have a waitlist option. You can join it through the student portal under 'Course Registration' > 'Waitlist'. You'll be notified if a spot opens up.",
        timestamp: "2024-01-15T11:30:00Z",
        type: "outgoing",
      },
    ],
    insights: {
      sentiment: "neutral",
      sentimentScore: 0.7,
      factualCorrectness: "correct",
      complianceNotes: ["Response followed standard procedure"],
      suggestedActions: [],
    },
  },
  {
    id: "3",
    studentEmail: "emma.davis@university.edu",
    studentName: "Emma Davis",
    subject: "Library Access Issues",
    priority: "low",
    status: "responded",
    firstResponseTime: "45m",
    accuracy: 92,
    tone: 91,
    compliance: 98,
    receivedAt: "2024-01-15T08:00:00Z",
    lastUpdated: "2024-01-15T08:45:00Z",
    thread: [
      {
        id: "1",
        from: "emma.davis@university.edu",
        to: "support@university.edu",
        content: "My student ID card isn't working to access the library. Can you help?",
        timestamp: "2024-01-15T08:00:00Z",
        type: "incoming",
      },
      {
        id: "2",
        from: "support@university.edu",
        to: "emma.davis@university.edu",
        content:
          "Hi Emma, I can help with that. Please visit the Student Services office in the main building to get your card reactivated. They're open Monday-Friday 9 AM to 5 PM.",
        timestamp: "2024-01-15T08:45:00Z",
        type: "outgoing",
      },
    ],
    insights: {
      sentiment: "neutral",
      sentimentScore: 0.8,
      factualCorrectness: "correct",
      complianceNotes: ["Standard procedure followed"],
      suggestedActions: [],
    },
  },
]

interface EmailTableProps {
  filters: any
  onEmailSelect: (email: Email) => void
}

export function EmailTable({ filters, onEmailSelect }: EmailTableProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  // Filter emails based on current filters
  const filteredEmails = mockEmails.filter((email) => {
    if (filters.priority !== "all" && email.priority !== filters.priority) return false
    if (filters.status !== "all" && email.status !== filters.status) return false
    if (
      filters.search &&
      !email.studentName.toLowerCase().includes(filters.search.toLowerCase()) &&
      !email.studentEmail.toLowerCase().includes(filters.search.toLowerCase()) &&
      !email.subject.toLowerCase().includes(filters.search.toLowerCase())
    )
      return false
    return true
  })

  const totalPages = Math.ceil(filteredEmails.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedEmails = filteredEmails.slice(startIndex, startIndex + itemsPerPage)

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "responded":
        return "bg-primary text-primary-foreground"
      case "unresponded":
        return "bg-chart-5 text-foreground"
      case "overdue":
        return "bg-destructive text-destructive-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground flex items-center">
          <Mail className="h-5 w-5 mr-2 text-primary" />
          Email Analysis ({filteredEmails.length} emails)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border border-border">
          <Table>
            <TableHeader>
              <TableRow className="border-border">
                <TableHead className="text-card-foreground">Student</TableHead>
                <TableHead className="text-card-foreground">Subject</TableHead>
                <TableHead className="text-card-foreground">Priority</TableHead>
                <TableHead className="text-card-foreground">Status</TableHead>
                <TableHead className="text-card-foreground">Response Time</TableHead>
                <TableHead className="text-card-foreground">Quality Scores</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedEmails.map((email) => (
                <TableRow
                  key={email.id}
                  className="border-border hover:bg-muted/50 cursor-pointer"
                  onClick={() => onEmailSelect(email)}
                >
                  <TableCell>
                    <div>
                      <div className="font-medium text-card-foreground">{email.studentName}</div>
                      <div className="text-sm text-muted-foreground">{email.studentEmail}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="max-w-xs truncate text-card-foreground">{email.subject}</div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getPriorityColor(email.priority)}>{email.priority}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(email.status)}>{email.status}</Badge>
                  </TableCell>
                  <TableCell className="text-card-foreground">{email.firstResponseTime || "No response"}</TableCell>
                  <TableCell>
                    {email.status === "responded" ? (
                      <div className="flex space-x-2 text-xs">
                        <span className="text-chart-1">A: {email.accuracy}%</span>
                        <span className="text-chart-2">T: {email.tone}%</span>
                        <span className="text-chart-3">C: {email.compliance}%</span>
                      </div>
                    ) : (
                      <span className="text-muted-foreground text-xs">Pending</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-4">
          <div className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredEmails.length)} of{" "}
            {filteredEmails.length} emails
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="border-border"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <span className="text-sm text-card-foreground">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="border-border"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
