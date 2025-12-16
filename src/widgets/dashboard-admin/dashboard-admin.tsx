/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useTranslations } from 'next-intl'
import { getNotificationsQueryOptions } from '@/entities/notifications/api/notifications-api'
import { getPaymentsQueryOptions } from '@/entities/payments/api/payments-api'
import { getSlotsQueryOptions } from '@/entities/slots/api/slots-api'
import { getBookingsProfessionalQueryOptions } from '@/features/bookings/api/booking-api'
import { getMyProfileProfessionalQueryOptions } from '@/features/professional-profile/api/profile-professional-api'
import { getServicesQueryOption } from '@/features/services/api/services-api'
import { useQuery } from '@tanstack/react-query'
import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'
import { User, DollarSign, Calendar, Bell, Package, Clock } from 'lucide-react'

export default function DashboardProfessional() {
	const t = useTranslations('DashboardProfessional')

	const { data: PaymentsData } = useQuery(getPaymentsQueryOptions())
	const { data: profileData } = useQuery(getMyProfileProfessionalQueryOptions())
	const { data: BookingData } = useQuery(getBookingsProfessionalQueryOptions())
	const { data: ServicesData } = useQuery(getServicesQueryOption())
	const { data: notifications } = useQuery(getNotificationsQueryOptions())
	const { data: slotsData } = useQuery(getSlotsQueryOptions())

	const totalAmount = PaymentsData?.reduce((sum: number, item: any) => {
		return sum + parseFloat(item.amount || 0)
	}, 0)

	return (
		<div className='p-6 space-y-6 max-w-6xl mx-auto'>
			{/* Profile Header */}
			<Card>
				<CardHeader>
					<CardTitle className='text-xl flex items-center gap-2'>
						<User className='w-5 h-5' />
						{t('profile')}
					</CardTitle>
				</CardHeader>
				<CardContent className='space-y-2 text-muted-foreground text-sm'>
					<p>
						<strong>{t('name')}:</strong> {profileData?.full_name}
					</p>
					<p>
						<strong>Email:</strong> {profileData?.email}
					</p>
					<p>
						<strong>{t('specialization')}:</strong>{' '}
						{profileData?.specialization || '—'}
					</p>
				</CardContent>
			</Card>

			{/* Statistics Grid */}
			<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
				<StatCard
					title={t('payments')}
					value={`$${totalAmount?.toFixed(2) || '0.00'}`}
					icon={<DollarSign className='w-5 h-5 text-green-600' />}
				/>
				<StatCard
					title={t('bookings')}
					value={BookingData?.length || 0}
					icon={<Calendar className='w-5 h-5 text-blue-600' />}
				/>
				<StatCard
					title={t('services')}
					value={ServicesData?.length || 0}
					icon={<Package className='w-5 h-5 text-purple-600' />}
				/>
				<StatCard
					title={t('slots')}
					value={slotsData?.length || 0}
					icon={<Clock className='w-5 h-5 text-yellow-600' />}
				/>
				<StatCard
					title={t('notifications')}
					value={notifications?.length || 0}
					icon={<Bell className='w-5 h-5 text-red-600' />}
				/>
			</div>
		</div>
	)
}

function StatCard({
	title,
	value,
	icon,
}: {
	title: string
	value: string | number
	icon: React.ReactNode
}) {
	return (
		<Card className='shadow-sm hover:shadow-md transition'>
			<CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
				<CardTitle className='text-sm font-medium'>{title}</CardTitle>
				{icon}
			</CardHeader>
			<CardContent>
				<div className='text-2xl font-bold'>{value}</div>
			</CardContent>
		</Card>
	)
}
