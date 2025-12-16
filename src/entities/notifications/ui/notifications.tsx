'use client'

import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { getNotificationsQueryOptions } from '../api/notifications-api'
import { Card, CardContent } from '@/shared/ui/card'
import { Badge } from '@/shared/ui/badge'
import { Separator } from '@/shared/ui/separator'
import { Clock } from 'lucide-react'
import { INotifications } from '../model/notifications-types'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'

export default function NotificationsList({ isClient }: { isClient: boolean }) {
	const { data: notifications } = useQuery(getNotificationsQueryOptions())
	const t = useTranslations('Notifications')

	const formatDate = (iso: string) =>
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

			{notifications?.length === 0 && (
				<p className='text-gray-500'>{t('noNotifications')}</p>
			)}

			{notifications?.map((notification: INotifications) => (
				<Card key={notification.id} className='border transition-all w-full'>
					<CardContent className='py-4 space-y-2'>
						<Link
							href={
								isClient
									? notification.link
									: notification.link.startsWith('/professional')
									? notification.link
									: `/professional${notification.link}`
							}
						>
							<div className='flex items-center justify-between'>
								<p className='font-medium'>{notification.message}</p>
								<Badge variant={notification.is_read ? 'secondary' : 'default'}>
									{notification.is_read ? t('read') : t('new')}
								</Badge>
							</div>
							<Separator />
							<div className='flex items-center gap-2 text-sm text-muted-foreground'>
								<Clock className='w-4 h-4' />
								<span>{formatDate(notification.created_at)}</span>
							</div>
						</Link>
					</CardContent>
				</Card>
			))}
		</div>
	)
}
