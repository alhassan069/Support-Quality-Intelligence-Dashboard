"use client"

import { useState } from "react"
import { useRAGVerification } from "@/hooks/use-api"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"
import { CheckCircle, XCircle, AlertCircle, Brain, Zap } from "lucide-react"

export function RAGVerification() {
  const { data, loading, error, verifyResponse } = useRAGVerification()
  const [customerQuery, setCustomerQuery] = useState("")
  const [supportResponse, setSupportResponse] = useState("")
  const [contextDocuments, setContextDocuments] = useState("")
  const [guidelines, setGuidelines] = useState("")

  const handleVerification = async () => {
    if (!customerQuery.trim() || !supportResponse.trim()) {
      return
    }

    const verificationData = {
      support_response: supportResponse,
      customer_query: customerQuery,
      context_documents: contextDocuments ? contextDocuments.split('\n').filter(doc => doc.trim()) : undefined,
      guidelines: guidelines ? guidelines.split('\n').filter(guideline => guideline.trim()) : undefined,
    }

    await verifyResponse(verificationData)
  }

  const getScoreColor = (score: number) => {
    if (score >= 0.8) return "text-green-600"
    if (score >= 0.6) return "text-yellow-600"
    return "text-red-600"
  }

  const getScoreBadgeVariant = (score: number) => {
    if (score >= 0.8) return "default"
    if (score >= 0.6) return "secondary"
    return "destructive"
  }

  return (
    <div className="space-y-6">
      {/* Input Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            RAG Response Verification
          </CardTitle>
          <CardDescription>
            Verify the quality and accuracy of support responses using our advanced RAG pipeline
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="customer-query">Customer Query</Label>
            <Textarea
              id="customer-query"
              placeholder="Enter the customer's original question or issue..."
              value={customerQuery}
              onChange={(e) => setCustomerQuery(e.target.value)}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="support-response">Support Response</Label>
            <Textarea
              id="support-response"
              placeholder="Enter the support response to verify..."
              value={supportResponse}
              onChange={(e) => setSupportResponse(e.target.value)}
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="context-documents">Context Documents (Optional)</Label>
            <Textarea
              id="context-documents"
              placeholder="Enter relevant context documents, one per line..."
              value={contextDocuments}
              onChange={(e) => setContextDocuments(e.target.value)}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="guidelines">Guidelines (Optional)</Label>
            <Textarea
              id="guidelines"
              placeholder="Enter response guidelines, one per line..."
              value={guidelines}
              onChange={(e) => setGuidelines(e.target.value)}
              rows={3}
            />
          </div>

          <Button 
            onClick={handleVerification} 
            disabled={loading || !customerQuery.trim() || !supportResponse.trim()}
            className="w-full"
          >
            {loading ? (
              <>
                <Zap className="h-4 w-4 mr-2 animate-spin" />
                Verifying Response...
              </>
            ) : (
              <>
                <Brain className="h-4 w-4 mr-2" />
                Verify Response
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Error Display */}
      {error && (
        <Alert variant="destructive">
          <XCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Results Display */}
      {loading && (
        <Card>
          <CardHeader>
            <CardTitle>Verification Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </CardContent>
        </Card>
      )}

      {data && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              Verification Results
            </CardTitle>
            <CardDescription>
              Analysis completed in {data.processing_time_ms}ms
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Quality Scores */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Factual Accuracy</Label>
                  <Badge variant={getScoreBadgeVariant(data.factual_accuracy)}>
                    {Math.round(data.factual_accuracy * 100)}%
                  </Badge>
                </div>
                <Progress value={data.factual_accuracy * 100} className="h-2" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Guideline Compliance</Label>
                  <Badge variant={getScoreBadgeVariant(data.guideline_compliance)}>
                    {Math.round(data.guideline_compliance * 100)}%
                  </Badge>
                </div>
                <Progress value={data.guideline_compliance * 100} className="h-2" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Completeness</Label>
                  <Badge variant={getScoreBadgeVariant(data.completeness)}>
                    {Math.round(data.completeness * 100)}%
                  </Badge>
                </div>
                <Progress value={data.completeness * 100} className="h-2" />
              </div>
            </div>

            {/* Tone Analysis */}
            <div className="space-y-2">
              <Label>Tone Analysis</Label>
              <Badge variant="outline" className="text-sm">
                {data.tone_analysis}
              </Badge>
            </div>

            {/* Confidence Score */}
            <div className="space-y-2">
              <Label>Confidence Score</Label>
              <div className="flex items-center gap-2">
                <Progress value={data.confidence_score * 100} className="h-2 flex-1" />
                <span className="text-sm font-medium">
                  {Math.round(data.confidence_score * 100)}%
                </span>
              </div>
            </div>

            {/* Suggestions */}
            {data.suggestions && data.suggestions.length > 0 && (
              <div className="space-y-2">
                <Label>Improvement Suggestions</Label>
                <div className="space-y-2">
                  {data.suggestions.map((suggestion, index) => (
                    <div key={index} className="flex items-start gap-2 p-3 bg-muted rounded-lg">
                      <AlertCircle className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{suggestion}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* RAG Results */}
            {data.rag_results && (
              <div className="space-y-4">
                <Label>RAG Analysis Results</Label>
                
                {/* Relevant Documents */}
                {data.rag_results.relevant_documents && data.rag_results.relevant_documents.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Relevant Documents</h4>
                    <div className="space-y-2">
                      {data.rag_results.relevant_documents.map((doc, index) => (
                        <div key={index} className="p-3 border rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">{doc.title}</span>
                            <Badge variant="secondary" className="text-xs">
                              {Math.round(doc.relevance_score * 100)}% relevant
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{doc.content}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Knowledge Gaps */}
                {data.rag_results.knowledge_gaps && data.rag_results.knowledge_gaps.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Knowledge Gaps</h4>
                    <div className="space-y-1">
                      {data.rag_results.knowledge_gaps.map((gap, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-yellow-50 border border-yellow-200 rounded">
                          <AlertCircle className="h-4 w-4 text-yellow-600" />
                          <span className="text-sm">{gap}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
