import { config } from "./config"

const API_BASE_URL = config.api.baseUrl

export interface ApiResponse<T> {
  data?: T
  error?: string
  message?: string
}

class ApiClient {
  private baseURL: string
  private token: string | null = null

  constructor(baseURL: string) {
    this.baseURL = baseURL
  }

  setToken(token: string) {
    this.token = token
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    try {
      const url = `${this.baseURL}${endpoint}`
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
        "Accept": "application/json",
        ...(options.headers as Record<string, string> || {}),
      }

      if (this.token) {
        headers.Authorization = `Bearer ${this.token}`
      }

      const response = await fetch(url, {
        ...options,
        headers,
        mode: 'cors',
        credentials: 'omit',
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        return {
          error: errorData.message || `HTTP ${response.status}: ${response.statusText}`,
        }
      }

      const data = await response.json()
      return { data }
    } catch (error) {
      return {
        error: error instanceof Error ? error.message : "Network error occurred",
      }
    }
  }

  // Health check and API info
  async getApiInfo() {
    return this.request<ApiInfo>("/")
  }

  async healthCheck() {
    return this.request<HealthStatus>("/health")
  }

  async detailedHealthCheck() {
    return this.request<DetailedHealthStatus>("/health/")
  }

  // RAG Verification APIs
  async verifySupportResponse(data: RAGVerificationRequest) {
    return this.request<RAGVerificationResponse>("/api/v1/verify-support-response", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  // Classification APIs
  async classifyEmail(data: ClassificationRequest) {
    return this.request<ClassificationResponse>("/classification", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  // Email Processing APIs
  async processEmail(data: EmailProcessingRequest) {
    return this.request<EmailProcessingResponse>("/email", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  // Webhook APIs
  async registerWebhook(data: WebhookRegistrationRequest) {
    return this.request<WebhookRegistrationResponse>("/webhook", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async getWebhooks() {
    return this.request<WebhookListResponse>("/webhook")
  }

  async deleteWebhook(webhookId: string) {
    return this.request(`/webhook/${webhookId}`, {
      method: "DELETE",
    })
  }

  // Reports APIs
  async getReports(params: ReportParams = {}) {
    const queryString = new URLSearchParams(
      Object.entries(params).reduce(
        (acc, [key, value]) => {
          if (value !== undefined && value !== null) {
            acc[key] = String(value)
          }
          return acc
        },
        {} as Record<string, string>,
      ),
    ).toString()

    return this.request<ReportListResponse>(`/reports?${queryString}`)
  }

  async generateReport(data: ReportGenerationRequest) {
    return this.request<ReportGenerationResponse>("/reports", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async getReportById(reportId: string) {
    return this.request<ReportDetailsResponse>(`/reports/${reportId}`)
  }

  // Dashboard & Analytics APIs (updated for backend compatibility)
  async getDashboardOverview() {
    return this.request<DashboardOverview>("/dashboard/overview")
  }

  async getEmailVolumeAnalytics(period = "7d", granularity = "daily") {
    return this.request<EmailVolumeData>(`/analytics/email-volume?period=${period}&granularity=${granularity}`)
  }

  async getResponseTimeAnalytics(period = "30d") {
    return this.request<ResponseTimeData>(`/analytics/response-times?period=${period}`)
  }

  // Email Management APIs
  async getInboundEmails(params: EmailListParams = {}) {
    const queryString = new URLSearchParams(
      Object.entries(params).reduce(
        (acc, [key, value]) => {
          if (value !== undefined && value !== null) {
            acc[key] = String(value)
          }
          return acc
        },
        {} as Record<string, string>,
      ),
    ).toString()

    return this.request<EmailListResponse>(`/emails/inbound?${queryString}`)
  }

  async getOutboundEmails(params: EmailListParams = {}) {
    const queryString = new URLSearchParams(
      Object.entries(params).reduce(
        (acc, [key, value]) => {
          if (value !== undefined && value !== null) {
            acc[key] = String(value)
          }
          return acc
        },
        {} as Record<string, string>,
      ),
    ).toString()

    return this.request<EmailListResponse>(`/emails/outbound?${queryString}`)
  }

  async getEmailDetails(emailId: string) {
    return this.request<EmailDetailsResponse>(`/emails/${emailId}`)
  }

  async updateEmailStatus(emailId: string, data: { responded?: boolean; notes?: string }) {
    return this.request(`/emails/${emailId}/status`, {
      method: "PATCH",
      body: JSON.stringify(data),
    })
  }

  // Alerts & Monitoring APIs
  async getActiveAlerts(params: AlertListParams = {}) {
    const queryString = new URLSearchParams(
      Object.entries(params).reduce(
        (acc, [key, value]) => {
          if (value !== undefined && value !== null) {
            acc[key] = String(value)
          }
          return acc
        },
        {} as Record<string, string>,
      ),
    ).toString()

    return this.request<AlertListResponse>(`/alerts?${queryString}`)
  }

  async resolveAlert(alertId: string, notes?: string) {
    return this.request(`/alerts/${alertId}/resolve`, {
      method: "POST",
      body: JSON.stringify({ resolution_notes: notes }),
    })
  }

  async getAlertStats(period = "7d") {
    return this.request<AlertStatsResponse>(`/alerts/stats?period=${period}`)
  }

  // Search & Filtering APIs
  async globalSearch(query: string, type = "emails", page = 1) {
    return this.request<SearchResponse>(`/search?q=${encodeURIComponent(query)}&type=${type}&page=${page}`)
  }

  async getFilterOptions() {
    return this.request<FilterOptionsResponse>("/filters/options")
  }

  // Reporting APIs
  async getPerformanceReport(period = "30d", format = "json") {
    return this.request<PerformanceReportResponse>(`/reports/performance?period=${period}&format=${format}`)
  }

  async exportEmails(filters: any, format = "csv") {
    return this.request<ExportResponse>("/export/emails", {
      method: "POST",
      body: JSON.stringify({ filters, format }),
    })
  }

  async getExportStatus(exportId: string) {
    return this.request<ExportStatusResponse>(`/export/${exportId}/status`)
  }

  // Configuration APIs
  async getSettings() {
    return this.request<SettingsResponse>("/settings")
  }

  async updateSettings(settings: Partial<SettingsData>) {
    return this.request("/settings", {
      method: "PUT",
      body: JSON.stringify(settings),
    })
  }

  // Mobile APIs
  async getMobileDashboard() {
    return this.request<MobileDashboardResponse>("/mobile/dashboard")
  }
}

// Type definitions based on API specification
export interface DashboardOverview {
  total_emails: number
  inbound_emails: number
  outbound_emails: number
  today_emails: number
  pending_responses: number
  high_priority_pending: number
  avg_response_time_hours: number
  sla_breach_count: number
  spam_filtered: number
  categories: Record<string, number>
  priority_distribution: {
    high: number
    medium: number
    low: number
  }
}

export interface EmailVolumeData {
  period: string
  granularity: string
  data: Array<{
    date: string
    inbound: number
    outbound: number
    total: number
  }>
}

export interface ResponseTimeData {
  avg_response_time_hours: number
  median_response_time_hours: number
  sla_compliance_rate: number
  by_priority: Record<
    string,
    {
      avg_hours: number
      sla_target_hours: number
      compliance_rate: number
    }
  >
  trend_data: Array<{
    date: string
    avg_response_time: number
  }>
}

export interface EmailListParams {
  page?: number
  limit?: number
  priority?: string
  category?: string
  responded?: boolean
  search?: string
  date_from?: string
  date_to?: string
  status?: string
  factual_accuracy_min?: number
  compliance_min?: number
}

export interface Email {
  id: string
  from_email?: string
  to_email?: string
  subject: string
  body: string
  priority: string
  category?: string
  type?: string
  responded?: boolean
  created_at: string
  thread_id: string
  is_inbound: boolean
  age_hours?: number
  sla_status?: string
  sla_remaining_hours?: number
  factual_accuracy?: number
  guideline_compliance?: number
  completeness?: number
  tone?: string
  status?: string
  rag_feedback?: any
}

export interface EmailListResponse {
  total: number
  page: number
  limit: number
  total_pages: number
  emails: Email[]
}

export interface EmailDetailsResponse {
  email: Email
  thread_context: Array<{
    id: string
    from: string
    subject: string
    body: string
    timestamp: string
    is_inbound: boolean
  }>
  analysis: {
    inbound?: {
      priority: string
      category: string
      sentiment: string
      urgency_indicators: string[]
    }
    outbound?: {
      factual_accuracy: number
      guideline_compliance: number
      completeness: number
      tone: string
      rag_results: any
    }
  }
}

export interface AlertListParams {
  status?: string
  type?: string
  priority?: string
  page?: number
  limit?: number
}

export interface Alert {
  id: string
  type: string
  priority: string
  title: string
  message: string
  email_id?: string
  created_at: string
  status: string
  metadata?: any
}

export interface AlertListResponse {
  total: number
  page: number
  limit: number
  alerts: Alert[]
}

export interface AlertStatsResponse {
  total_alerts: number
  active_alerts: number
  resolved_alerts: number
  by_type: Record<string, number>
  resolution_time_avg_minutes: number
  trend_data: Array<{
    date: string
    alerts_created: number
    alerts_resolved: number
  }>
}

export interface SearchResponse {
  query: string
  total: number
  results: Array<{
    type: string
    id: string
    subject: string
    snippet: string
    from_email?: string
    created_at: string
    relevance_score: number
  }>
}

export interface FilterOptionsResponse {
  categories: Array<{ value: string; label: string; count: number }>
  priorities: Array<{ value: string; label: string; count: number }>
  email_types: Array<{ value: string; label: string; count: number }>
  date_ranges: Array<{ value: string; label: string }>
}

export interface PerformanceReportResponse {
  period: string
  generated_at: string
  metrics: {
    total_emails_processed: number
    avg_response_time_hours: number
    sla_compliance_rate: number
    customer_satisfaction_score: number
    top_categories: Array<{
      category: string
      count: number
      avg_resolution_hours: number
    }>
    agent_performance: Array<{
      agent: string
      emails_processed: number
      avg_quality_score: number
    }>
  }
}

export interface ExportResponse {
  export_id: string
  status: string
  estimated_completion: string
  download_url?: string
}

export interface ExportStatusResponse {
  export_id: string
  status: string
  download_url?: string
  file_size_bytes?: number
  record_count?: number
  expires_at?: string
}

export interface SettingsData {
  sla_thresholds: {
    high_priority_hours: number
    medium_priority_hours: number
    low_priority_hours: number
  }
  alert_settings: {
    email_notifications: boolean
    slack_notifications: boolean
    notification_frequency_minutes: number
  }
  rag_settings: {
    factual_accuracy_threshold: number
    compliance_threshold: number
    auto_approve_threshold: number
  }
}

export interface SettingsResponse {
  sla_thresholds: SettingsData["sla_thresholds"]
  alert_settings: SettingsData["alert_settings"]
  rag_settings: SettingsData["rag_settings"]
}

export interface MobileDashboardResponse {
  summary: {
    pending_high_priority: number
    pending_total: number
    alerts_active: number
    response_time_status: string
  }
  recent_emails: Email[]
  urgent_alerts: Alert[]
}

// New type definitions for backend API
export interface ApiInfo {
  name: string
  version: string
  description: string
  docs_url: string
  health_check: string
  detailed_health: string
  connections: {
    database: string
    vector_store: string
    status: string
  }
  endpoints: {
    rag_verification: string
    classification: string
    email: string
    webhooks: string
    reports: string
  }
}

export interface HealthStatus {
  ok: boolean
}

export interface DetailedHealthStatus {
  status: string
  timestamp: string
  version: string
  uptime_seconds: number
  system_info: {
    cpu_percent: number
    memory_percent: number
    memory_available_gb: number
    disk_percent: number
    disk_free_gb: number
  }
  services: {
    api: string
    database: string
    vector_store: string
    openai: string
    google_drive: string
  }
}

export interface RAGVerificationRequest {
  support_response: string
  customer_query: string
  context_documents?: string[]
  guidelines?: string[]
  expected_format?: string
}

export interface RAGVerificationResponse {
  verification_id: string
  factual_accuracy: number
  guideline_compliance: number
  completeness: number
  tone_analysis: string
  suggestions: string[]
  confidence_score: number
  processing_time_ms: number
  rag_results: {
    relevant_documents: Array<{
      id: string
      title: string
      content: string
      relevance_score: number
    }>
    knowledge_gaps: string[]
  }
}

export interface ClassificationRequest {
  email_content: string
  subject?: string
  sender_info?: {
    email: string
    name?: string
  }
  metadata?: Record<string, any>
}

export interface ClassificationResponse {
  classification_id: string
  category: string
  priority: string
  sentiment: string
  urgency_score: number
  tags: string[]
  confidence: number
  processing_time_ms: number
}

export interface EmailProcessingRequest {
  email_data: {
    from: string
    to: string
    subject: string
    body: string
    headers?: Record<string, string>
  }
  processing_options?: {
    classify?: boolean
    verify_response?: boolean
    extract_entities?: boolean
  }
}

export interface EmailProcessingResponse {
  processing_id: string
  classification?: ClassificationResponse
  verification?: RAGVerificationResponse
  entities?: Array<{
    type: string
    value: string
    confidence: number
  }>
  processing_time_ms: number
}

export interface WebhookRegistrationRequest {
  url: string
  events: string[]
  secret?: string
  description?: string
}

export interface WebhookRegistrationResponse {
  webhook_id: string
  url: string
  events: string[]
  status: string
  created_at: string
}

export interface WebhookListResponse {
  webhooks: Array<{
    id: string
    url: string
    events: string[]
    status: string
    created_at: string
    last_triggered?: string
  }>
}

export interface ReportParams {
  type?: string
  date_from?: string
  date_to?: string
  format?: string
  page?: number
  limit?: number
}

export interface ReportListResponse {
  reports: Array<{
    id: string
    type: string
    title: string
    created_at: string
    status: string
    download_url?: string
  }>
  total: number
  page: number
  limit: number
}

export interface ReportGenerationRequest {
  type: string
  title: string
  parameters: {
    date_from?: string
    date_to?: string
    filters?: Record<string, any>
  }
  format?: string
}

export interface ReportGenerationResponse {
  report_id: string
  status: string
  estimated_completion: string
  download_url?: string
}

export interface ReportDetailsResponse {
  id: string
  type: string
  title: string
  created_at: string
  status: string
  parameters: Record<string, any>
  download_url?: string
  file_size_bytes?: number
  expires_at?: string
}

// Create singleton instance
export const apiClient = new ApiClient(API_BASE_URL)
