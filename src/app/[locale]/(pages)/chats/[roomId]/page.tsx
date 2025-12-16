// app/chat/[roomId]/page.tsx
'use client'

import ChatBox from '@/features/chat/ui/chat-box'
import { useParams } from 'next/navigation'

export default function ChatRoomPage() {
	const { roomId } = useParams()

	// Проверяем, что roomId — строка
	if (typeof roomId !== 'string') {
		return <div>Ошибка: Неверный формат roomId</div>
	}

	return (
		<div className='p-4'>
			{roomId}
			<ChatBox roomId={roomId} />
		</div>
	)
}
