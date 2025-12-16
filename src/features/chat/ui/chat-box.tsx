// components/ChatBox.tsx
'use client'

import { useEffect, useRef, useState } from 'react'

type Message = {
  content: string
  senderId: number
  is_read: boolean
}

const ChatBox = ({ roomId }: { roomId: string }) => {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const socketRef = useRef<WebSocket | null>(null)

  // Предполагаем, что senderId известен (например, из контекста авторизации)
  // Замените это на реальный способ получения senderId
  const senderId = 3 // Пример: замените на ваш способ получения senderId (например, useAuth)

  useEffect(() => {
    let reconnectAttempts = 0
    const maxReconnectAttempts = 5
    const reconnectInterval = 3000

    const connect = () => {
      console.log('Попытка подключения к WebSocket с roomId:', roomId)
      const socket = new WebSocket(`ws://147.45.146.15:9000/ws/chat/${roomId}/`)
      socketRef.current = socket

      socket.onopen = () => {
        console.log('WebSocket успешно подключён')
        reconnectAttempts = 0
      }

      socket.onmessage = event => {
        try {
          const data = JSON.parse(event.data)
          console.log('Получено сообщение:', data)
          setMessages(prev => [...prev, data])
        } catch (error) {
          console.error('Ошибка парсинга сообщения:', error)
        }
      }

      socket.onerror = error => {
        console.error('WebSocket ошибка:', error)
        console.dir(error, { depth: null })
      }

      socket.onclose = event => {
        console.log('WebSocket закрыт. Код:', event.code, 'Причина:', event.reason || 'Не указана')
        if (reconnectAttempts < maxReconnectAttempts) {
          reconnectAttempts++
          console.log(`Попытка переподключения ${reconnectAttempts}/${maxReconnectAttempts}...`)
          setTimeout(connect, reconnectInterval)
        } else {
          console.error('Достигнуто максимальное количество попыток переподключения')
        }
      }
    }

    connect()

    return () => {
      socketRef.current?.close()
    }
  }, [roomId])

  const sendMessage = () => {
    if (socketRef.current && input.trim() !== '') {
      // Извлекаем IDs из roomId (формат: chat_<меньший ID>_<больший ID>)
      const roomIdParts = roomId.split('_')
      if (roomIdParts.length !== 3 || roomIdParts[0] !== 'chat') {
        console.error('Некорректный формат roomId:', roomId)
        return
      }

      const smallerId = parseInt(roomIdParts[1], 10)
      const largerId = parseInt(roomIdParts[2], 10)
      if (isNaN(smallerId) || isNaN(largerId)) {
        console.error('Невозможно извлечь IDs из roomId:', roomId)
        return
      }

      // Определяем recipientId: если senderId — меньший ID, то recipientId — больший ID, и наоборот
      const recipientId = senderId === smallerId ? largerId : smallerId

      const message = {
        content: input,
        recipient: recipientId,
      }

      console.log('Отправляем сообщение:', message)
      socketRef.current.send(JSON.stringify(message))
      setInput('')
    }
  }

  return (
    <div className='border rounded p-4 max-w-xl mx-auto'>
      <div className='h-64 overflow-y-auto border-b mb-2'>
        {messages.map((msg, idx) => (
          <div key={idx} className='p-1'>
            {msg.content}
          </div>
        ))}
      </div>
      <div className='flex gap-2'>
        <input
          type='text'
          value={input}
          onChange={e => setInput(e.target.value)}
          className='border flex-1 px-2 py-1'
          placeholder='Введите сообщение'
        />
        <button
          onClick={sendMessage}
          className='bg-blue-500 text-white px-4 py-1 rounded'
        >
          Отправить
        </button>
      </div>
    </div>
  )
}

export default ChatBox