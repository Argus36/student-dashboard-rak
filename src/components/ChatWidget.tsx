import { Bot, Eraser, MessageCircle, Send, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { getDemoAssistantReply } from '../services/assistant'

type Message = { id: number; text: string; from: 'student' | 'assistant' }
const historyKey = 'rak-chat-history'
const greeting: Message = { id: 1, text: 'Здравствуйте! Я демонстрационный помощник кабинета. Чем могу помочь?', from: 'assistant' }

const loadHistory = (): Message[] => {
  const saved = localStorage.getItem(historyKey)
  if (!saved) return [greeting]
  try {
    const parsed: unknown = JSON.parse(saved)
    return Array.isArray(parsed) && parsed.length ? parsed as Message[] : [greeting]
  } catch {
    return [greeting]
  }
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState<Message[]>(loadHistory)
  const [error, setError] = useState('')
  const messagesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    localStorage.setItem(historyKey, JSON.stringify(messages))
    messagesRef.current?.scrollTo({ top: messagesRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, loading])

  const send = () => {
    const question = text.trim()
    if (!question || loading) return
    setMessages((current) => [...current, { id: Date.now(), text: question, from: 'student' }])
    setText('')
    setError('')
    setLoading(true)
    window.setTimeout(() => {
      try {
        const reply = getDemoAssistantReply(question)
        setMessages((current) => [...current, { id: Date.now() + 1, text: reply, from: 'assistant' }])
      } catch {
        setError('Не удалось подготовить ответ. Попробуйте ещё раз.')
      } finally {
        setLoading(false)
      }
    }, 500)
  }

  const clearHistory = () => {
    setMessages([greeting])
    setError('')
  }

  return (
    <>
      {open && (
        <section className="chat-panel" aria-label="Демонстрационный помощник">
          <header className="chat-header">
            <div><span className="support-avatar"><Bot size={19} /></span><span><strong>Помощник кабинета</strong><small>Демо-режим · не ИИ-сервис</small></span></div>
            <div className="chat-header-actions">
              <button className="icon-button" aria-label="Очистить историю" onClick={clearHistory}><Eraser size={17} /></button>
              <button className="icon-button" aria-label="Закрыть чат" onClick={() => setOpen(false)}><X size={19} /></button>
            </div>
          </header>
          <div className="chat-messages" ref={messagesRef} aria-live="polite">
            {messages.map((message) => <div className={`chat-message ${message.from}`} key={message.id}>{message.text}</div>)}
            {loading && <div className="chat-message assistant typing-indicator">Подбираю ответ…</div>}
            {error && <p className="chat-error" role="alert">{error}</p>}
          </div>
          <form className="chat-form" onSubmit={(event) => { event.preventDefault(); send() }}>
            <input value={text} onChange={(event) => setText(event.target.value)} placeholder="Напишите сообщение..." aria-label="Сообщение" />
            <button type="submit" aria-label="Отправить" disabled={loading || !text.trim()}><Send size={18} /></button>
          </form>
        </section>
      )}
      <button className="chat-fab" aria-label={open ? 'Закрыть чат помощника' : 'Открыть чат помощника'} onClick={() => setOpen((value) => !value)}>
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </>
  )
}
