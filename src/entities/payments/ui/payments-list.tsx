'use client'

import { useQuery } from '@tanstack/react-query'
import React from 'react'
import { getPaymentsQueryOptions } from '../api/payments-api'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'
import { Badge } from '@/shared/ui/badge'
import { format } from 'date-fns'
import { IPayments } from '../model/payments-types'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'

export default function PaymentsList({ isClient }: { isClient: boolean }) {
	const t = useTranslations('PaymentsList')
	const { data, isLoading } = useQuery(getPaymentsQueryOptions())

	if (isLoading) return <p>{t('loading')}</p>
	if (!data || data.length === 0) return <p>{t('notFound')}</p>

	return (
		<div className='grid gap-4'>
			{data.map((payment: IPayments) => (
				<Card key={payment.id} className='w-full shadow-2xl dark:shadow'>
					<Link
						href={
							isClient
								? `/payments/${payment?.id}`
								: `/professional/payments/${payment?.id}`
						}
					>
						<CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
							<CardTitle className='text-lg font-medium'>
								{t('transaction')} #{payment.transaction_id}
							</CardTitle>
							<Badge variant='outline'>{payment.payment_method}</Badge>
						</CardHeader>
						<CardContent className='space-y-2'>
							<div className='text-muted-foreground text-sm'>
								{t('amount')}: <strong>{payment.amount} сомонӣ</strong>
							</div>
							<div className='text-muted-foreground text-sm'>
								{t('status')}: <Badge>{payment.status}</Badge>
							</div>
							<div className='text-muted-foreground text-sm'>
								{t('created')}:{' '}
								{format(new Date(payment.created_at), 'dd.MM.yyyy HH:mm')}
							</div>
							{payment.processed_at && (
								<div className='text-muted-foreground text-sm'>
									{t('processed')}:{' '}
									{format(new Date(payment.processed_at), 'dd.MM.yyyy HH:mm')}
								</div>
							)}
						</CardContent>
					</Link>
				</Card>
			))}
		</div>
	)
}
