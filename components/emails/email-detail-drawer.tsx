"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { X, Clock, User, Mail, AlertTriangle, CheckCircle, XCircle, Lightbulb } from "lucide-react"
import { format } from "date-fns"
import type { Email } from "@/app/emails/page"

interface EmailDetailDrawerProps {
  email: Email
  open: boolean
  onClose: () => void
}

export function EmailDetailDrawer({ email, open, onClose }: EmailDetailDrawerProps) {
  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "text-chart-1"
      case "neutral":
        return "text-chart-4"
      case "negative":
        return "text-destructive"
      default:
        return "text-muted-foreground"
    }
  }

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return CheckCircle
      case "neutral":
        return AlertTriangle
      case "negative":
        return XCircle
      default:
        return AlertTriangle
    }
  }

  const getFactualCorrectnessColor = (correctness: string) => {
    switch (correctness) {
      case "correct":
        return "text-chart-1"
      case "incorrect":
        return "text-destructive"
      case "unverified":
        return "text-chart-5"
      default:
        return "text-muted-foreground"
    }
  }

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-2xl bg-card border-border">
        <SheetHeader>
          <div className="flex items-center justify-between">
            <SheetTitle className="text-card-foreground">Email Analysis</SheetTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </SheetHeader>

        <ScrollArea className="h-full pr-4">
          <div className="space-y-6 py-4">
            {/* Email Header Info */}
            <Card className="bg-muted/20 border-border">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg text-card-foreground">{email.subject}</CardTitle>
                  <div className="flex space-x-2">
                    <Badge
                      className={
                        email.priority === "high"
                          ? "bg-destructive text-destructive-foreground"
                          : email.priority === "medium"
                            ? "bg-secondary text-secondary-foreground"
                            : "bg-muted text-muted-foreground"
                      }
                    >
                      {email.priority} priority
                    </Badge>
                    <Badge
                      className={
                        email.status === "responded"
                          ? "bg-primary text-primary-foreground"
                          : email.status === "overdue"
                            ? "bg-destructive text-destructive-foreground"
                            : "bg-chart-5 text-foreground"
                      }
                    >
                      {email.status}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <User className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">Student:</span>
                    <span className="text-card-foreground">{email.studentName}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">Email:</span>
                    <span className="text-card-foreground">{email.studentEmail}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">Received:</span>
                    <span className="text-card-foreground">
                      {format(new Date(email.receivedAt), "MMM dd, yyyy HH:mm")}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">Response Time:</span>
                    <span className="text-card-foreground">{email.firstResponseTime || "No response"}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quality Scores */}
            {email.status === "responded" && (
              <Card className="bg-muted/20 border-border">
                <CardHeader>
                  <CardTitle className="text-card-foreground">Quality Scores</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-chart-1">{email.accuracy}%</div>
                      <div className="text-sm text-muted-foreground">Accuracy</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-chart-2">{email.tone}%</div>
                      <div className="text-sm text-muted-foreground">Tone</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-chart-3">{email.compliance}%</div>
                      <div className="text-sm text-muted-foreground">Compliance</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Conversation Thread */}
            <Card className="bg-muted/20 border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Conversation Thread</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {email.thread.map((message, index) => (
                  <div key={message.id}>
                    <div
                      className={`p-4 rounded-lg ${
                        message.type === "incoming"
                          ? "bg-card border-l-4 border-l-primary"
                          : "bg-primary/10 border-l-4 border-l-secondary"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium text-card-foreground">
                            {message.type === "incoming" ? "Student" : "Support Agent"}
                          </span>
                          <span className="text-xs text-muted-foreground">{message.from}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {format(new Date(message.timestamp), "MMM dd, HH:mm")}
                        </span>
                      </div>
                      <p className="text-sm text-card-foreground">{message.content}</p>
                    </div>
                    {index < email.thread.length - 1 && <Separator className="my-2" />}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* AI Insights */}
            <Card className="bg-muted/20 border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground flex items-center">
                  <Lightbulb className="h-5 w-5 mr-2 text-primary" />
                  AI Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Sentiment Analysis */}
                <div>
                  <h4 className="text-sm font-medium text-card-foreground mb-2">Sentiment Analysis</h4>
                  <div className="flex items-center space-x-2">
                    {(() => {
                      const SentimentIcon = getSentimentIcon(email.insights.sentiment)
                      return <SentimentIcon className={`h-4 w-4 ${getSentimentColor(email.insights.sentiment)}`} />
                    })()}
                    <span className={`capitalize ${getSentimentColor(email.insights.sentiment)}`}>
                      {email.insights.sentiment}
                    </span>
                    <span className="text-muted-foreground">
                      (Score: {(email.insights.sentimentScore * 100).toFixed(1)}%)
                    </span>
                  </div>
                </div>

                {/* Factual Correctness */}
                <div>
                  <h4 className="text-sm font-medium text-card-foreground mb-2">Factual Correctness</h4>
                  <span className={`capitalize ${getFactualCorrectnessColor(email.insights.factualCorrectness)}`}>
                    {email.insights.factualCorrectness}
                  </span>
                </div>

                {/* Compliance Notes */}
                {email.insights.complianceNotes.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-card-foreground mb-2">Compliance Notes</h4>
                    <ul className="space-y-1">
                      {email.insights.complianceNotes.map((note, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-start">
                          <span className="mr-2">•</span>
                          {note}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Suggested Actions */}
                {email.insights.suggestedActions.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-card-foreground mb-2">Suggested Actions</h4>
                    <ul className="space-y-1">
                      {email.insights.suggestedActions.map((action, index) => (
                        <li key={index} className="text-sm text-primary flex items-start">
                          <span className="mr-2">→</span>
                          {action}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  )
}
