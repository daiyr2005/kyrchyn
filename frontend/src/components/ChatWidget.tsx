import { useEffect, useRef, useState, FormEvent } from 'react'
import { sendChatMessage, ChatMessage } from '../api/chat'

const GREETING: ChatMessage = {
  role: 'assistant',
  content: 'Ассалому алейкум! Я ИИ-помощник Kochmon. Спросите про жильё, бронирование или район — помогу подобрать.',
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([GREETING])
  const [input, setInput] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, isOpen])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const text = input.trim()
    if (!text || isSending) return

    const nextMessages: ChatMessage[] = [...messages, { role: 'user', content: text }]
    setMessages(nextMessages)
    setInput('')
    setError(null)
    setIsSending(true)

    try {
      const reply = await sendChatMessage(nextMessages)
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }])
    } catch {
      setError('Не удалось получить ответ. Попробуйте ещё раз.')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className="chat-widget">
      {isOpen && (
        <div className="chat-widget__panel" role="dialog" aria-label="Чат с ИИ-агентом Kochmon">
          <div className="chat-widget__header">
            <img src="/yurt-emblem.svg" alt="" className="chat-widget__header-icon" aria-hidden="true" />
            <div>
              <p className="chat-widget__header-title">Kochmon AI</p>
              <p className="chat-widget__header-subtitle">на связи</p>
            </div>
            <button
              type="button"
              className="chat-widget__close"
              onClick={() => setIsOpen(false)}
              aria-label="Закрыть чат"
            >
              ×
            </button>
          </div>

          <div className="chat-widget__messages" ref={scrollRef}>
            {messages.map((m, i) => (
              <div key={i} className={`chat-widget__bubble chat-widget__bubble--${m.role}`}>
                {m.content}
              </div>
            ))}
            {isSending && (
              <div className="chat-widget__bubble chat-widget__bubble--assistant chat-widget__bubble--typing">
                <span />
                <span />
                <span />
              </div>
            )}
          </div>

          {error && <p className="chat-widget__error">{error}</p>}

          <form className="chat-widget__form" onSubmit={handleSubmit}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Напишите сообщение…"
              aria-label="Сообщение"
              disabled={isSending}
            />
            <button type="submit" className="btn btn--primary" disabled={isSending || !input.trim()}>
              Отправить
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="chat-widget__toggle"
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? 'Закрыть чат' : 'Открыть чат с ИИ-агентом'}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <span className="chat-widget__toggle-close" aria-hidden="true">×</span>
        ) : (
          <img src="/yurt-emblem.svg" alt="" aria-hidden="true" />
        )}
      </button>
    </div>
  )
}
