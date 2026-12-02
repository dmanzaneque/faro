import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import {
  IconMessageChatbot,
  IconMoodSmile,
  IconSend,
  IconSparkles,
  IconTrash,
} from '@tabler/icons-react'
import { Badge, Button, Card, Input } from '../components'

/** Nombre de la pantalla en el menú. */
export const title = 'Asistente (antes)'

type Message = {
  id: number
  author: 'user' | 'assistant'
  text: string
}

const suggestions = [
  'Hoy me siento cansado',
  'He dormido mal esta semana',
  '¿Cuándo me toca la revisión de la vista?',
]

// Todavía no hay un asistente de verdad conectado: esta respuesta es de ejemplo.
const demoReply =
  'Gracias por contármelo. Esta pantalla es de prueba y todavía no tiene un asistente conectado, así que esta respuesta es siempre la misma.'

function MessageBubble({ message }: { message: Message }) {
  const fromUser = message.author === 'user'
  return (
    <li className={['flex', fromUser ? 'justify-end' : 'justify-start'].join(' ')}>
      <div
        className={[
          'max-w-[80%] rounded-2xl px-4 py-2.5 text-sm',
          fromUser ? 'rounded-br-sm bg-blue-600 text-white' : 'rounded-bl-sm bg-gray-100 text-gray-900',
        ].join(' ')}
      >
        <span className="sr-only">{fromUser ? 'Tú:' : 'Asistente:'}</span>
        {message.text}
      </div>
    </li>
  )
}

function EmptyState({ onPick }: { onPick: (text: string) => void }) {
  return (
    <div className="flex h-full items-center justify-center p-6">
      <Card
        className="max-w-md text-center"
        icon={IconMoodSmile}
        title="¿Cómo te sientes hoy?"
        description="Cuéntale al asistente cómo estás o pregúntale por tus citas, tu medicación o tus revisiones."
      >
        <div className="flex flex-wrap gap-2">
          {suggestions.map((text) => (
            <Badge key={text} variant="info" icon={IconSparkles} onClick={() => onPick(text)}>
              {text}
            </Badge>
          ))}
        </div>
      </Card>
    </div>
  )
}

function AssistantScreen() {
  const [messages, setMessages] = useState<Message[]>([])
  const [draft, setDraft] = useState('')
  const nextId = useRef(1)
  const historyEnd = useRef<HTMLLIElement>(null)

  // Al llegar un mensaje nuevo, baja hasta el final del historial.
  useEffect(() => {
    historyEnd.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  function send(text: string) {
    const clean = text.trim()
    if (!clean) return
    setMessages((current) => [
      ...current,
      { id: nextId.current++, author: 'user', text: clean },
      { id: nextId.current++, author: 'assistant', text: demoReply },
    ])
    setDraft('')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    send(draft)
  }

  return (
    <div className="mx-auto flex h-full max-w-3xl flex-col">
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-gray-200 px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <IconMessageChatbot size={22} aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-lg font-semibold">Asistente</h1>
            <p className="text-sm text-gray-500">Habla sobre cómo te sientes</p>
          </div>
        </div>
        {messages.length > 0 && (
          <Button variant="ghost" size="sm" iconLeft={IconTrash} onClick={() => setMessages([])}>
            Vaciar
          </Button>
        )}
      </header>

      <section aria-label="Historial de mensajes" className="min-h-0 flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <EmptyState onPick={send} />
        ) : (
          <ol className="flex flex-col gap-3 p-4">
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            <li ref={historyEnd} aria-hidden="true" />
          </ol>
        )}
      </section>

      <form
        onSubmit={handleSubmit}
        className="flex shrink-0 items-end gap-2 border-t border-gray-200 bg-white px-4 py-3"
      >
        <Input
          className="flex-1"
          aria-label="Mensaje para el asistente"
          placeholder="Escribe un mensaje…"
          autoComplete="off"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <Button type="submit" iconRight={IconSend} disabled={!draft.trim()}>
          Enviar
        </Button>
      </form>
    </div>
  )
}

export default AssistantScreen
