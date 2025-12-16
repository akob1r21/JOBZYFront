/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/rules-of-hooks */
'use client'

import React, { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getBookingsProfessionalByIdQueryOptions } from '@/features/bookings/api/booking-api'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'
import { Badge } from '@/shared/ui/badge'
import { Separator } from '@/shared/ui/separator'
import { Calendar, Clock, User, FileText } from 'lucide-react'
import ReviewStars from '@/features/reviews/ui/reviews-component'
import { Textarea } from '@/shared/ui/textarea'
import { Button } from '@/shared/ui/button'
import { postReviews } from '@/features/reviews/api/reviews-api'
import toast from 'react-hot-toast'
import ReviewsList from '@/features/reviews/ui/reviews-list'
import PaymentsComponent from '@/entities/payments/ui/payments-component'
import { isPaymentAtom } from '@/store/store'
import { useAtom } from 'jotai'
import { isPaymenttrue } from '@/entities/payments/model/payment-function'
import { getPaymentsQueryOptions } from '@/entities/payments/api/payments-api'

export default function BookingUserDetailPage() {
	const [rating, setRating] = useState<number>(0)
	const [reviewText, setReviewText] = useState<string>('')
	const [reviewActive, setReviewActive] = useState<boolean>(false)
	const [paymentsActive, setPaymentsActive] = useState<boolean>(false)
	const [isPayment, setIsPayment] = useAtom(isPaymentAtom)

	const params = useParams()
	const id =
		typeof params.id === 'string'
			? params.id
			: Array.isArray(params.id)
			? params.id[0]
			: undefined

	const {
		data: booking,
		isLoading,
		error,
	} = useQuery(getBookingsProfessionalByIdQueryOptions(Number(id)))

	const formatDateTime = (iso: string) =>
		new Date(iso).toLocaleString('ru-RU', {
			day: '2-digit',
			month: 'long',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
		})

	const { data: paymentsData } = useQuery(getPaymentsQueryOptions())

	const queryClient = useQueryClient()
	const addReviewsMutation = useMutation({
		mutationFn: postReviews,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['reviews'] })
			toast.success('Вы успешно оставили отзыв!')
		},
	})

	const handleSubmitReview = () => {
		console.log('Рейтинг:', rating)
		console.log('Текст отзыва:', reviewText)
		addReviewsMutation.mutate({
			booking: Number(id!),
			rating: rating,
			comment: reviewText,
			response: '',
		})
	}

	useEffect(() => {
		const isActive = isPaymenttrue(paymentsData, Number(id))
		if (isActive) setIsPayment(true)
	}, [paymentsData])
	

	if (!id) return <p className='p-4 text-red-500'>ID не указан</p>
	if (isLoading) return <p className='p-4 text-muted-foreground'>Загрузка...</p>
	if (error || !booking) {
		return <p className='p-4 text-red-500'>Ошибка загрузки</p>
	}
	return (
		<div className='lg:w-[75vw] w-[90vw] m-auto'>
			<h1 className='text-2xl font-bold mb-4'>Детали Бронирования</h1>

			<Card>
				<CardHeader>
					<CardTitle className='flex justify-between items-center flex-col lg:flex-row'>
						<div className='flex items-center gap-2 text-muted-foreground'>
							<Calendar className='w-5 h-5' />
							<span>Дата: {formatDateTime(booking.start_time)}</span>
						</div>
						<Badge
							variant={booking.status === 'PENDING' ? 'default' : 'secondary'}
						>
							{booking.status === 'PENDING'
								? 'Ожидает подтверждения'
								: booking.status === 'CANCELLED'
								? 'Отменено'
								: booking.status === 'COMPLETED'
								? 'Завершено'
								: 'Подтверждено'}
						</Badge>
					</CardTitle>
				</CardHeader>

				<Separator />

				<CardContent className='space-y-3 text-sm'>
					<div className='flex items-center gap-2 text-muted-foreground'>
						<User className='w-4 h-4' />
						<span>Клиент ID: {booking.client}</span>
					</div>

					<div className='flex items-center gap-2 text-muted-foreground'>
						<FileText className='w-4 h-4' />
						<span>Услуга ID: {booking.service}</span>
					</div>

					{booking.notes && (
						<div>
							<p className='font-medium'>Заметки:</p>
							<p>{booking.notes}</p>
						</div>
					)}

					{booking.cancellation_reason && (
						<div className='text-red-500'>
							<p className='font-medium'>Причина отмены:</p>
							<p>{booking.cancellation_reason}</p>
						</div>
					)}

					<div className='flex items-center gap-2 text-muted-foreground'>
						<Clock className='w-4 h-4' />
						<span>Создано: {formatDateTime(booking.created_at)}</span>
					</div>

					{booking?.status == 'COMPLETED' && (
						<div className='w-full justify-between items-center flex'>
							<Button
								disabled={isPayment}
								onClick={() => setPaymentsActive(!paymentsActive)}
								className=''
							>
								{isPayment ? 'Оплачено $' : 'Оплатить $'}
							</Button>
							<Button
								onClick={() => setReviewActive(!reviewActive)}
								className=''
							>
								Оставить отзыв
							</Button>
						</div>
					)}

					{reviewActive && (
						<Card className='mt-4'>
							<CardHeader className='py-[20px] text-center'>
								<CardTitle>Оцените специолиста за его услугу</CardTitle>
							</CardHeader>
							<CardContent className='space-y-4'>
								<div className='flex justify-center'>
									<ReviewStars value={rating} onChange={setRating} />
								</div>
								<div>
									<p className='mb-2'>Комментарий:</p>
									<Textarea
										value={reviewText}
										onChange={e => setReviewText(e.target.value)}
										placeholder='Ваш отзыв...'
										className='min-h-[100px]'
									/>
								</div>
								<div className='text-center'>
									<Button onClick={handleSubmitReview}>Отправить отзыв</Button>
								</div>
							</CardContent>
						</Card>
					)}
					{paymentsActive && (
						<PaymentsComponent
							bookingId={Number(id)}
							paymentsActive={paymentsActive}
							setPaymentsActive={setPaymentsActive}
						/>
					)}
				</CardContent>
			</Card>
			<ReviewsList bookingId={Number(id)} />
		</div>
	)
}
