export const config = {
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || "https://afcbde6a8d8a.ngrok-free.app",
    timeout: 30000, // 30 seconds
    retries: 3,
  },
  app: {
    name: "Support Quality Intelligence",
    version: "1.0.0",
  },
  features: {
    ragVerification: true,
    emailClassification: true,
    webhooks: true,
    reports: true,
  },
} as const

export type Config = typeof config
