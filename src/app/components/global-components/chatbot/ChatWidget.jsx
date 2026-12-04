'use client'
import { trackLead } from '@/app/utils/analytics'

import { useEffect, useRef, useState } from 'react'
import { MessageCircle, X, Send } from 'lucide-react'

const AUDIT_PROMPT = 'Can I get a free website audit?'

const STARTERS = [
  'What services do you offer?',
  'Can you build an ecommerce store?',
  'How do I start a project?',
  AUDIT_PROMPT,
]

const CONCERNS = ['Slow speed', 'Low sales', 'Customers abandoning checkout']

const AUDIT_QUESTIONS = {
  url: 'Sure! Please share your website URL so our team can review it.',
  concern:
    'What’s your biggest concern: slow speed, low sales, or customers abandoning checkout?',
  contact:
    'What’s your name and email address? Our team will send you the findings and recommended next steps.',
}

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

function websiteUrl(value) {
  const trimmed = value.trim()
  if (!trimmed) return null
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
  try {
    const url = new URL(withProtocol)
    if (!url.hostname.includes('.')) return null
    return url.href
  } catch {
    return null
  }
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [auditStep, setAuditStep] = useState(null)
  const [audit, setAudit] = useState({ url: '', concern: '' })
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
  }, [messages, loading, open, auditStep])

  function startAudit() {
    setMessages([
      { role: 'user', content: AUDIT_PROMPT },
      { role: 'assistant', content: AUDIT_QUESTIONS.url },
    ])
    setAudit({ url: '', concern: '' })
    setAuditStep('url')
    setName('')
    setEmail('')
    setInput('')
    setError('')
  }

  function answerUrl(text) {
    const typed = (text ?? input).trim()
    const url = websiteUrl(typed)
    if (!url) {
      setError('Please enter a valid website URL.')
      return
    }
    setAudit((current) => ({ ...current, url }))
    setMessages((current) => [
      ...current,
      { role: 'user', content: typed },
      { role: 'assistant', content: AUDIT_QUESTIONS.concern },
    ])
    setAuditStep('concern')
    setInput('')
    setError('')
  }

  function answerConcern(text) {
    const typed = (text ?? input).trim().toLowerCase()
    const concern = CONCERNS.find((item) => item.toLowerCase() === typed)
    if (!concern) {
      setError('Please choose slow speed, low sales, or customers abandoning checkout.')
      return
    }
    setAudit((current) => ({ ...current, concern }))
    setMessages((current) => [
      ...current,
      { role: 'user', content: concern },
      { role: 'assistant', content: AUDIT_QUESTIONS.contact },
    ])
    setAuditStep('contact')
    setInput('')
    setError('')
  }

  async function answerContact(event) {
    event.preventDefault()
    const person = name.trim()
    const address = email.trim()
    if (person.length < 2) {
      setError('Please enter your name.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
      setError('Please enter a valid email address.')
      return
    }

    setLoading(true)
    setError('')
    try {
      const response = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: audit.url,
          concern: audit.concern,
          name: person,
          email: address,
        }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        throw new Error(data.message || 'We could not send your request. Please try again.')
      }
      // Count the lead only after the server confirmed the request was sent.
      trackLead('chat_audit_request')
      setMessages((current) => [
        ...current,
        { role: 'user', content: `${person}, ${address}` },
        {
          role: 'assistant',
          content:
            'Thanks. Our team will review your website and email you the findings and recommended next steps.',
        },
      ])
      setAuditStep(null)
      setName('')
      setEmail('')
    } catch (err) {
      setError(err.message || 'We could not send your request. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  async function send(text) {
    if (auditStep === 'url') {
      answerUrl(text)
      return
    }
    if (auditStep === 'concern') {
      answerConcern(text)
      return
    }

    const content = (text ?? input).trim()
    if (!content || loading || auditStep) return

    if (content.toLowerCase() === AUDIT_PROMPT.toLowerCase()) {
      startAudit()
      return
    }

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
    <div className="relative flex flex-col items-end">
      {open && (
        <section
          role="dialog"
          aria-label="Chat with Crescentic Digital"
          className="absolute bottom-full right-0 mb-3 flex h-[min(70vh,560px)] w-[min(100vw-2rem,380px)] flex-col overflow-hidden rounded-2xl bg-white text-black shadow-2xl"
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
                      onClick={() => (prompt === AUDIT_PROMPT ? startAudit() : send(prompt))}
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

            {auditStep === 'concern' && (
              <div className="flex flex-col gap-2">
                {CONCERNS.map((concern) => (
                  <button
                    key={concern}
                    type="button"
                    onClick={() => answerConcern(concern)}
                    className="rounded-full border border-neutral-200 bg-white px-3 py-2 text-left text-sm hover:border-orange-500 hover:text-orange-600"
                  >
                    {concern}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <p className="text-sm text-neutral-500">{auditStep === 'contact' ? 'Sending…' : 'Typing…'}</p>
            )}
            {error && <p className="text-sm text-red-600">{error}</p>}
          </div>

          {auditStep === 'contact' ? (
            <form className="space-y-2 border-t border-neutral-200 bg-white p-3" onSubmit={answerContact}>
              <input
                ref={inputRef}
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
                maxLength={120}
                aria-label="Your name"
                className="h-11 w-full rounded-full border border-neutral-200 px-4 text-sm outline-none focus:border-orange-500"
              />
              <div className="flex items-center gap-2">
                <input
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Email address"
                  type="email"
                  maxLength={200}
                  aria-label="Email address"
                  className="h-11 flex-1 rounded-full border border-neutral-200 px-4 text-sm outline-none focus:border-orange-500"
                />
                <button
                  type="submit"
                  disabled={loading || !name.trim() || !email.trim()}
                  aria-label="Send audit request"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-neutral-300"
                >
                  <Send size={18} />
                </button>
              </div>
            </form>
          ) : (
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
                placeholder={auditStep === 'url' ? 'Your website URL' : 'Type a message'}
                maxLength={1500}
                aria-label={auditStep === 'url' ? 'Website URL' : 'Message'}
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
          )}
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
