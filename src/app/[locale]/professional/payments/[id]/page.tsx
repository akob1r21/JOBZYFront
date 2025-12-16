'use client'

import React from 'react'
import { useParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'
import { Separator } from '@/shared/ui/separator'
import { Badge } from '@/shared/ui/badge'
import {
	Calendar,
	CreditCard,
	DollarSign,
	CheckCircle,
	Clock,
} from 'lucide-react'
import {
	confirmPayment,
	getPaymentsByIdQueryOptions,
} from '@/entities/payments/api/payments-api'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Button } from '@/shared/ui/button'
import toast from 'react-hot-toast'
import { useTranslations } from 'next-intl'

export default function PaymentsDetailPage() {
	const t = useTranslations('PaymentsPage')
	const params = useParams()
	const id =
		typeof params.id === 'string'
			? params.id
			: Array.isArray(params.id)
			? params.id[0]
			: undefined

	const { data } = useQuery(getPaymentsByIdQueryOptions(Number(id)))
	const queryClient = useQueryClient()

	const getStatusBadge = (status: string) => {
		switch (status) {
			case 'PENDING':
				return (
					<Badge
						variant='outline'
						className='text-yellow-600 border-yellow-600'
					>
						{t('status.pending')}
					</Badge>
				)
			case 'COMPLETED':
				return (
					<Badge variant='outline' className='text-green-600 border-green-600'>
						{t('status.completed')}
					</Badge>
				)
			case 'FAILED':
				return (
					<Badge variant='outline' className='text-red-600 border-red-600'>
						{t('status.failed')}
					</Badge>
				)
			default:
				return <Badge variant='secondary'>{status}</Badge>
		}
	}

	const confirmPaymentMutation = useMutation({
		mutationFn: confirmPayment,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['payment'] })
			toast.success(t('toast.success'))
		},
	})

	function confirmPaymentById(id: number | string) {
		confirmPaymentMutation.mutate(id)
	}

	return (
		<div className='lg:w-[75vw] w-[90vw]'>
			<Card className='shadow-xl dark:shadow'>
				<CardHeader>
					<CardTitle className='text-xl flex justify-between items-center'>
						{t('title')} #{id}
						{getStatusBadge(data?.status)}
					</CardTitle>
				</CardHeader>
				<CardContent className='space-y-4 text-sm text-muted-foreground'>
					<Separator />
					<div className='flex justify-between items-center'>
						<span className='flex items-center gap-2'>
							<DollarSign size={16} /> {t('amount')}:
						</span>
						<span className='text-black font-medium'>${data?.amount}</span>
					</div>
					<div className='flex justify-between items-center'>
						<span className='flex items-center gap-2'>
							<CreditCard size={16} /> {t('method')}:
						</span>
						<span className='uppercase'>{data?.payment_method}</span>
					</div>
					<div className='flex justify-between items-center'>
						<span className='flex items-center gap-2'>
							<Calendar size={16} /> {t('createdAt')}:
						</span>
						<span>{new Date(data?.created_at).toLocaleString()}</span>
					</div>
					<div className='flex justify-between items-center'>
						<span className='flex items-center gap-2'>
							{data?.processed_at ? (
								<CheckCircle size={16} />
							) : (
								<Clock size={16} />
							)}{' '}
							{t('processedAt')}:
						</span>
						<span>
							{data?.processed_at
								? new Date(data?.processed_at).toLocaleString()
								: '—'}
						</span>
					</div>
					<div className='flex justify-between items-center'>
						<span className='flex items-center gap-2'>{t('bookingId')}:</span>
						<span>#{data?.booking}</span>
					</div>
					<div className='flex justify-between items-center'>
						<span className='flex items-center gap-2'>
							{t('transactionId')}:
						</span>
						<span className='font-mono text-xs'>{data?.transaction_id}</span>
					</div>
					<div className='w-full flex items-center justify-end'>
						{data?.status == 'PENDING' ? (
							<Button onClick={() => confirmPaymentById(data?.id)} className=''>
								{t('confirmBtn')}
							</Button>
						) : (
							<p className=''>{getStatusBadge(data?.status)}</p>
						)}
					</div>
				</CardContent>
			</Card>
		</div>
	)
}
