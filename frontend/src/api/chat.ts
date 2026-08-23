import axios from 'axios'

// Separate service from the main Django API — the Node/Express chat backend in /backend.
const cleanChatUrl = (import.meta.env.VITE_CHAT_API_URL || 'http://localhost:4000').replace(/\/+$/, '')

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface ChatResponse {
  reply: string
}

export async function sendChatMessage(
  messages: ChatMessage[],
  signal?: AbortSignal,
): Promise<string> {
  const { data } = await axios.post<ChatResponse>(
    `${cleanChatUrl}/api/chat`,
    { messages },
    { signal },
  )
  return data.reply
}
