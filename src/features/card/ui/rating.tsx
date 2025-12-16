'use client'

import { Star } from 'lucide-react'
import { useState } from 'react'

export default function StarRating() {
	const [rating, setRating] = useState(0) // текущий рейтинг
	const [hover, setHover] = useState<number | null>(null) // для эффекта наведения

	return (
		<div className='flex gap-2'>
			{[1, 2, 3, 4, 5].map(star => (
				<Star
					key={star}
					onClick={() => setRating(star)} // установить рейтинг
					onMouseEnter={() => setHover(star)} // при наведении
					onMouseLeave={() => setHover(null)} // при уходе курсора
					className={`w-6 h-6 cursor-pointer transition-colors ${
						(hover || rating) >= star
							? 'fill-yellow-400 text-yellow-400'
							: 'text-gray-400'
					}`}
				/>
			))}
		</div>
	)
}
