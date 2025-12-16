/* eslint-disable @next/next/no-img-element */
'use client'

import { useTranslations } from 'next-intl'
import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import { getProfessionalClietnByIdQueryOptions } from '@/features/professional-profile/api/profile-professional-api'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'
import { MapPin, Star, Phone, CheckCircle, XCircle } from 'lucide-react'
import { Image_url } from '@/features/professional-profile/ui/avatar-profile'
import { ProfessionalSkeleton } from './professional-skeleton'

export default function DetaileProfessionalPage() {
	const t = useTranslations('professionalDetail')
	const { id } = useParams()
	const { data, isLoading, error } = useQuery(
		getProfessionalClietnByIdQueryOptions(Number(id))
	)

	if (isLoading) return <ProfessionalSkeleton />
	if (error || !data)
		return <div className='p-6 text-red-500'>{t('error')}</div>

	const {
		user,
		bio,
		hourly_rate,
		years_of_experience,
		is_available,
		address,
		average_rating,
		total_reviews,
		total_completed_jobs,
	} = data

	return (
		<div className='w-[95%] m-auto'>
			<Card className='rounded-2xl shadow-lg'>
				<CardHeader className='flex flex-col items-center text-center'>
					<img
						src={`${Image_url}${user.avatar}`}
						alt={user.username}
						loading='lazy'
						className='rounded-full object-cover border shadow w-[200px] h-[200px]'
					/>
					<CardTitle className='text-2xl mt-4'>
						{user.first_name} {user.last_name}
					</CardTitle>
					<p className='text-muted-foreground'>@{user.username}</p>
				</CardHeader>
				<CardContent className='space-y-4'>
					<p className='whitespace-pre-line'>{bio}</p>

					<div className='grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm'>
						<InfoRow
							icon={<MapPin size={16} />}
							label={t('address')}
							value={address}
						/>
						<InfoRow
							icon={<Phone size={16} />}
							label={t('phone')}
							value={user.phone}
						/>
						<InfoRow
							icon={<Star size={16} />}
							label={t('rating')}
							value={`${average_rating} ⭐ (${total_reviews})`}
						/>
						<InfoRow
							icon={<CheckCircle size={16} />}
							label={t('completed')}
							value={total_completed_jobs}
						/>
						<InfoRow
							icon={<ClockIcon />}
							label={t('experience')}
							value={`${years_of_experience} ${t('years') || ''}`}
						/>
						<InfoRow
							icon={<DollarIcon />}
							label={t('price')}
							value={`${hourly_rate} сомони`}
						/>
						<InfoRow
							icon={
								is_available ? (
									<CheckCircle size={16} className='text-green-500' />
								) : (
									<XCircle size={16} className='text-red-500' />
								)
							}
							label={t('availability')}
							value={is_available ? t('available') : t('unavailable')}
						/>
					</div>
				</CardContent>
			</Card>
		</div>
	)
}

function InfoRow({
	icon,
	label,
	value,
}: {
	icon: React.ReactNode
	label: string
	value: string | number
}) {
	return (
		<div className='flex items-start gap-2'>
			<div className='text-muted-foreground mt-1'>{icon}</div>
			<div>
				<p className='font-medium'>{label}</p>
				<p className='text-muted-foreground'>{value}</p>
			</div>
		</div>
	)
}

function ClockIcon() {
	return (
		<svg
			className='w-4 h-4 text-muted-foreground'
			fill='none'
			stroke='currentColor'
			strokeWidth='1.5'
			viewBox='0 0 24 24'
		>
			<path
				strokeLinecap='round'
				strokeLinejoin='round'
				d='M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z'
			/>
		</svg>
	)
}

function DollarIcon() {
	return (
		<svg
			className='w-4 h-4 text-muted-foreground'
			fill='none'
			stroke='currentColor'
			strokeWidth='1.5'
			viewBox='0 0 24 24'
		>
			<path
				strokeLinecap='round'
				strokeLinejoin='round'
				d='M12 8c-2.21 0-4 .9-4 2s1.79 2 4 2 4 .9 4 2-1.79 2-4 2m0-10v10'
			/>
		</svg>
	)
}
