'use client'

import { useEffect, useRef, useState } from 'react'
import { MessageCircle, X, Send } from 'lucide-react'

const STARTERS = [
  'What services do you offer?',
  'Can you build an ecommerce store?',
  'How do I start a project?',
]

function MessageBody({ text }) {
  const parts = text.split(/(https?:\/\/[^\s]+)/g)
  return parts.map((part, index) => {
    if (!part.startsWith('http')) return <span key={index}>{part}</span>
    const href = part.replace(/[),.]+$/, '')
    const trailing = part.slice(href.length)
    return (
      <span key={index}>
        <a href={href} target="_blank" rel="noopener noreferrer" className="underline break-all">
          {href}
        </a>
        {trailing}
      </span>
    )
  })
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const listRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    inputRef.current?.focus()
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages, loading, open])

  async function send(text) {
    const content = (text ?? input).trim()
    if (!content || loading) return

    const next = [...messages, { role: 'user', content }]
    setMessages(next)
    setInput('')
    setError('')
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok || !data.reply) {
        throw new Error(data.message || 'Something went wrong. Please try again.')
      }
      setMessages((current) => [...current, { role: 'assistant', content: data.reply }])
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col items-end">
      {open && (
        <section
          role="dialog"
          aria-label="Chat with Crescentic Digital"
          className="mb-3 flex h-[min(70vh,560px)] w-[min(100vw-2rem,380px)] flex-col overflow-hidden rounded-2xl bg-white text-black shadow-2xl"
        >
          <header className="flex items-center justify-between bg-black px-4 py-3 text-white">
            <div>
              <p className="text-sm font-bold">Crescentic Digital</p>
              <p className="text-xs text-white/70">Ask about our services</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-full p-1 hover:bg-white/10"
            >
              <X size={18} />
            </button>
          </header>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-neutral-50 px-4 py-4">
            {messages.length === 0 && (
              <div className="space-y-3">
                <p className="text-sm leading-6 text-neutral-700">
                  Hi, I can help you find the right service or point you to the team. What are you looking for?
                </p>
                <div className="flex flex-col gap-2">
                  {STARTERS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => send(prompt)}
                      className="rounded-full border border-neutral-200 bg-white px-3 py-2 text-left text-sm hover:border-orange-500 hover:text-orange-600"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm leading-6 ${
                  message.role === 'user'
                    ? 'ml-auto bg-black text-white'
                    : 'bg-white text-neutral-800 shadow-sm'
                }`}
              >
                <MessageBody text={message.content} />
              </div>
            ))}

            {loading && <p className="text-sm text-neutral-500">Typing…</p>}
            {error && <p className="text-sm text-red-600">{error}</p>}
          </div>

          <form
            className="flex items-center gap-2 border-t border-neutral-200 bg-white p-3"
            onSubmit={(event) => {
              event.preventDefault()
              send()
            }}
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Type a message"
              maxLength={1500}
              aria-label="Message"
              className="h-11 flex-1 rounded-full border border-neutral-200 px-4 text-sm outline-none focus:border-orange-500"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-neutral-300"
            >
              <Send size={18} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-600 text-white shadow-lg transition hover:bg-orange-500"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </div>
  )
}
