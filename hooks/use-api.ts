"use client"

import { useState, useEffect, useCallback } from "react"
import { apiClient, type ApiResponse } from "@/lib/api-client"

export function useApiData<T>(apiCall: () => Promise<ApiResponse<T>>, dependencies: any[] = []) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await apiCall()
      if (response.error) {
        setError(response.error)
      } else {
        setData(response.data || null)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }, dependencies)

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return { data, loading, error, refetch: fetchData }
}

// Backend API Health and Info hooks
export function useApiInfo() {
  return useApiData(() => apiClient.getApiInfo())
}

export function useHealthCheck() {
  return useApiData(() => apiClient.healthCheck())
}

export function useDetailedHealthCheck() {
  return useApiData(() => apiClient.detailedHealthCheck())
}

// RAG Verification hooks
export function useRAGVerification() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [data, setData] = useState<any>(null)

  const verifyResponse = useCallback(async (verificationData: any) => {
    setLoading(true)
    setError(null)
    try {
      const response = await apiClient.verifySupportResponse(verificationData)
      if (response.error) {
        setError(response.error)
      } else {
        setData(response.data)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Verification failed")
    } finally {
      setLoading(false)
    }
  }, [])

  return { data, loading, error, verifyResponse }
}

// Classification hooks
export function useEmailClassification() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [data, setData] = useState<any>(null)

  const classifyEmail = useCallback(async (classificationData: any) => {
    setLoading(true)
    setError(null)
    try {
      const response = await apiClient.classifyEmail(classificationData)
      if (response.error) {
        setError(response.error)
      } else {
        setData(response.data)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Classification failed")
    } finally {
      setLoading(false)
    }
  }, [])

  return { data, loading, error, classifyEmail }
}

// Email Processing hooks
export function useEmailProcessing() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [data, setData] = useState<any>(null)

  const processEmail = useCallback(async (emailData: any) => {
    setLoading(true)
    setError(null)
    try {
      const response = await apiClient.processEmail(emailData)
      if (response.error) {
        setError(response.error)
      } else {
        setData(response.data)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Email processing failed")
    } finally {
      setLoading(false)
    }
  }, [])

  return { data, loading, error, processEmail }
}

// Webhook hooks
export function useWebhooks() {
  return useApiData(() => apiClient.getWebhooks())
}

export function useWebhookManagement() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const registerWebhook = useCallback(async (webhookData: any) => {
    setLoading(true)
    setError(null)
    try {
      const response = await apiClient.registerWebhook(webhookData)
      if (response.error) {
        setError(response.error)
      }
      return response
    } catch (err) {
      setError(err instanceof Error ? err.message : "Webhook registration failed")
      return { error: err instanceof Error ? err.message : "Webhook registration failed" }
    } finally {
      setLoading(false)
    }
  }, [])

  const deleteWebhook = useCallback(async (webhookId: string) => {
    setLoading(true)
    setError(null)
    try {
      const response = await apiClient.deleteWebhook(webhookId)
      if (response.error) {
        setError(response.error)
      }
      return response
    } catch (err) {
      setError(err instanceof Error ? err.message : "Webhook deletion failed")
      return { error: err instanceof Error ? err.message : "Webhook deletion failed" }
    } finally {
      setLoading(false)
    }
  }, [])

  return { loading, error, registerWebhook, deleteWebhook }
}

// Reports hooks
export function useReports(params: any = {}) {
  return useApiData(() => apiClient.getReports(params), [JSON.stringify(params)])
}

export function useReportGeneration() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [data, setData] = useState<any>(null)

  const generateReport = useCallback(async (reportData: any) => {
    setLoading(true)
    setError(null)
    try {
      const response = await apiClient.generateReport(reportData)
      if (response.error) {
        setError(response.error)
      } else {
        setData(response.data)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Report generation failed")
    } finally {
      setLoading(false)
    }
  }, [])

  return { data, loading, error, generateReport }
}

export function useReportDetails(reportId: string) {
  return useApiData(() => apiClient.getReportById(reportId), [reportId])
}

// Existing hooks (updated for backend compatibility)
export function useDashboardOverview() {
  return useApiData(() => apiClient.getDashboardOverview())
}

export function useEmailVolumeAnalytics(period = "7d", granularity = "daily") {
  return useApiData(() => apiClient.getEmailVolumeAnalytics(period, granularity), [period, granularity])
}

export function useResponseTimeAnalytics(period = "30d") {
  return useApiData(() => apiClient.getResponseTimeAnalytics(period), [period])
}

export function useInboundEmails(params: any = {}) {
  return useApiData(() => apiClient.getInboundEmails(params), [JSON.stringify(params)])
}

export function useOutboundEmails(params: any = {}) {
  return useApiData(() => apiClient.getOutboundEmails(params), [JSON.stringify(params)])
}

export function useActiveAlerts(params: any = {}) {
  return useApiData(() => apiClient.getActiveAlerts(params), [JSON.stringify(params)])
}

export function useAlertStats(period = "7d") {
  return useApiData(() => apiClient.getAlertStats(period), [period])
}

export function useFilterOptions() {
  return useApiData(() => apiClient.getFilterOptions())
}

export function useSettings() {
  return useApiData(() => apiClient.getSettings())
}
