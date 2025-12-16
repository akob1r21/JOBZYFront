'use client'

import React, { useState } from 'react'
import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ReviewStarsProps {
	value?: number // значение по умолчанию
	onChange?: (rating: number) => void
	readOnly?: boolean
}

export default function ReviewStars({
	value = 0,
	onChange,
	readOnly = false,
}: ReviewStarsProps) {
	const [hovered, setHovered] = useState<number | null>(null)
	const [selected, setSelected] = useState<number>(value)

	const handleClick = (rating: number) => {
		if (readOnly) return
		setSelected(rating)
		onChange?.(rating)
	}

	const handleMouseEnter = (rating: number) => {
		if (readOnly) return
		setHovered(rating)
	}

	const handleMouseLeave = () => {
		if (readOnly) return
		setHovered(null)
	}

	return (
		<div className='flex items-center gap-1'>
			{[1, 2, 3, 4, 5].map((star) => (
				<Star
					key={star}
					size={40}
					className={cn(
						'w-6 h-6 cursor-pointer transition-colors',
						hovered !== null
							? star <= hovered
								? 'fill-yellow-400 text-yellow-400'
								: 'text-muted-foreground'
							: star <= selected
							? 'fill-yellow-400 text-yellow-400'
							: 'text-muted-foreground',
						readOnly && 'cursor-default'
					)}
					onClick={() => handleClick(star)}
					onMouseEnter={() => handleMouseEnter(star)}
					onMouseLeave={handleMouseLeave}
				/>
			))}
		</div>
	)
}
