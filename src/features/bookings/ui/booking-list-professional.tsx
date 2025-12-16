'use client'

import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { getBookingsProfessionalQueryOptions } from '../api/booking-api'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'
import { Badge } from '@/shared/ui/badge'
import { Separator } from '@/shared/ui/separator'
import { Calendar, User } from 'lucide-react'
import { IBookingProfessional } from '../model/booking-types'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'

export default function BookingsListProfessional({
	isClient,
}: {
	isClient: boolean
}) {
	const t = useTranslations('BookingsList')
	const { data: bookings, isLoading } = useQuery(
		getBookingsProfessionalQueryOptions()
	)

	const formatDateTime = (iso: string) =>
		new Date(iso).toLocaleString('ru-RU', {
			day: '2-digit',
			month: 'long',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
		})

	return (
		<div className='w-full px-4 py-6 space-y-4'>
			<h1 className='text-2xl font-bold'>{t('title')}</h1>

			{isLoading && <p className='text-muted-foreground'>{t('loading')}</p>}

			{bookings?.length === 0 && (
				<p className='text-muted-foreground'>{t('noBookings')}</p>
			)}

			{bookings?.map((booking: IBookingProfessional) => (
				<Card key={booking.id} className='w-full transition-all'>
					<Link
						href={
							isClient
								? `/bookings/${booking?.id}`
								: `/professional/bookings/${booking?.id}`
						}
					>
						<CardHeader>
							<CardTitle className='flex justify-between items-center text-lg'>
								<div className='flex items-center gap-2'>
									<Calendar className='w-5 h-5' />
									<span>{formatDateTime(booking.start_time)}</span>
								</div>
								<Badge
									variant={
										booking.status === 'PENDING' ? 'default' : 'secondary'
									}
								>
									{booking.status === 'PENDING'
										? t('pending')
										: booking.status === 'CANCELLED'
										? t('cancelled')
										: t('confirmed')}
								</Badge>
							</CardTitle>
						</CardHeader>
						<Separator />
						<CardContent className='space-y-2 text-sm'>
							<div className='flex items-center gap-2 text-muted-foreground'>
								<User className='w-4 h-4' />
								<span>{t('clientId')}: {booking.client}</span>
							</div>

							{booking.notes && (
								<div className='text-foreground'>
									<p className='font-medium'>{t('notes')}:</p>
									<p>{booking.notes}</p>
								</div>
							)}

							{booking.cancellation_reason && (
								<div className='text-red-500'>
									<p className='font-medium'>{t('cancellationReason')}:</p>
									<p>{booking.cancellation_reason}</p>
								</div>
							)}
						</CardContent>
					</Link>
				</Card>
			))}
		</div>
	)
}
