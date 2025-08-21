"use client"

import { useEffect, useRef, useState, useCallback } from "react"

interface WebSocketMessage {
  type: "new_email" | "alert_created" | "stats_update"
  data: any
}

export function useWebSocket(url: string) {
  const ws = useRef<WebSocket | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [lastMessage, setLastMessage] = useState<WebSocketMessage | null>(null)
  const [error, setError] = useState<string | null>(null)

  const connect = useCallback(() => {
    try {
      const wsUrl = url.startsWith("ws") ? url : `ws://localhost:5000${url}`
      ws.current = new WebSocket(wsUrl)

      ws.current.onopen = () => {
        console.log("[v0] WebSocket connected")
        setIsConnected(true)
        setError(null)
      }

      ws.current.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data)
          console.log("[v0] WebSocket message received:", message)
          setLastMessage(message)
        } catch (err) {
          console.error("[v0] Failed to parse WebSocket message:", err)
        }
      }

      ws.current.onclose = () => {
        console.log("[v0] WebSocket disconnected")
        setIsConnected(false)
        // Auto-reconnect after 3 seconds
        setTimeout(connect, 3000)
      }

      ws.current.onerror = (error) => {
        console.error("[v0] WebSocket error:", error)
        setError("WebSocket connection failed")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to connect")
    }
  }, [url])

  useEffect(() => {
    connect()

    return () => {
      if (ws.current) {
        ws.current.close()
      }
    }
  }, [connect])

  const sendMessage = useCallback((message: any) => {
    if (ws.current && ws.current.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify(message))
    }
  }, [])

  return {
    isConnected,
    lastMessage,
    error,
    sendMessage,
    reconnect: connect,
  }
}
