/* eslint-disable @next/next/no-img-element */
import React, { useState } from 'react'
import { Card } from '@/shared/ui/card'
import { Star, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react'

interface UserCardProps {
	imageUrl: string
	name: string
	category: string
	rating: number
	description: string
}

const UserCard: React.FC<UserCardProps> = ({
	imageUrl,
	name,
	category,
	rating,
	description,
}) => {
	const [currentRating, setCurrentRating] = useState(rating)
	const [hoverRating, setHoverRating] = useState(0)
	return (
		<div className='flex items-center justify-center'>
			<Card className='relative cursor-pointer lg:h-[500px] w-[95%] lg:w-[350px]  rounded-2xl border border-white/20 bg-white/10 shadow-2xl backdrop-blur-3xl'>
				<div className='absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_0%,transparent_70%)]' />

				<div className='flex h-full flex-col items-center p-8 text-center text-white'>
					{/* User Image */}
					<div className='group relative mb-6'>
						<img
							src={imageUrl}
							alt='User'
							className='h-[150px] w-[150px] rounded-full border-[5px] border-white/30 object-cover shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:border-white/50 group-hover:shadow-xl'
						/>
						<div className='absolute inset-0 rounded-full bg-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100' />
					</div>

					{/* User Info */}
					<h2 className='mb-2 text-2xl font-semibold text-primary dark:text-white drop-shadow-md'>
						{name}
					</h2>
					<span className='mb-6 inline-block rounded-full bg-black/30 px-4 py-1 text-sm text-white dark:text-gray-200'>
						{category}
					</span>

					{/* Rating */}
					<div className='mb-6 flex'>
						{[1, 2, 3, 4, 5].map(star => (
							<button
								key={star}
								className='mx-1 transition-all duration-200 hover:scale-125'
								onClick={() => setCurrentRating(star)}
								onMouseEnter={() => setHoverRating(star)}
								onMouseLeave={() => setHoverRating(0)}
							>
								<Star
									className={`h-6 w-6 ${
										star <= (hoverRating || currentRating)
											? 'fill-primary stroke-primary'
											: 'stroke-primary'
									}`}
								/>
							</button>
						))}
					</div>

					{/* Description */}
					<p className='mb-6 text-sm leading-relaxed dark:text-gray-200 text-black'>
						{description}
					</p>

					{/* Social Links */}
					<div className='mt-auto flex gap-4'>
						<a
							href='#'
							className='flex h-10 w-10 items-center justify-center rounded-full bg-primary cursor-pointer dark:bg-white/20 transition-all duration-300 hover:bg-white/30 hover:-translate-y-1'
						>
							<Instagram className='h-5 w-5' />
						</a>
						<a
							href='#'
							className='flex h-10 w-10 items-center justify-center rounded-full bg-primary cursor-pointer dark:bg-white/20 transition-all duration-300 hover:bg-white/30 hover:-translate-y-1'
						>
							<Facebook className='h-5 w-5' />
						</a>
						<a
							href='#'
							className='flex h-10 w-10 items-center justify-center rounded-full bg-primary cursor-pointer dark:bg-white/20 transition-all duration-300 hover:bg-white/30 hover:-translate-y-1'
						>
							<Twitter className='h-5 w-5' />
						</a>
						<a
							href='#'
							className='flex h-10 w-10 items-center justify-center rounded-full bg-primary cursor-pointer dark:bg-white/20 transition-all duration-300 hover:bg-white/30 hover:-translate-y-1'
						>
							<Linkedin className='h-5 w-5' />
						</a>
					</div>
				</div>
			</Card>
		</div>
	)
}

export default UserCard
