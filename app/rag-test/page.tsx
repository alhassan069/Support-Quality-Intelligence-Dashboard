"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { RAGVerification } from "@/components/ui/rag-verification"

export default function RAGTestPage() {
  return (
    <DashboardLayout>
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">RAG Verification Test</h1>
          <p className="text-muted-foreground">
            Test the Support Quality Intelligence API's RAG verification capabilities
          </p>
        </div>
        <RAGVerification />
      </div>
    </DashboardLayout>
  )
}
