'use client'

import { useQuery } from '@tanstack/react-query'
import React from 'react'
import { getReviewsQueryOptions } from '../api/reviews-api'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'
import ReviewStars from './reviews-component'
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'
import { IReviewsGet } from '../model/reviews-types'

export default function ReviewsList({
	bookingId,
}: {
	bookingId: number | string
}) {
	const { data: reviews, isLoading, error } = useQuery(getReviewsQueryOptions())

	if (isLoading)
		return <p className='text-muted-foreground p-4'>Загрузка отзывов...</p>
	if (error) return <p className='text-red-500 p-4'>Ошибка загрузки отзывов</p>
	if (!reviews || reviews.length === 0)
		return <p className='p-4'>Отзывов пока нет.</p>

	return (
		<div className='grid gap-4 p-4 lg:grid-cols-2'>
			{reviews
				?.filter(
					(review: IReviewsGet) => Number(review.booking) === Number(bookingId)
				)
				?.map((review: IReviewsGet) => (
					<Card key={review.id} className='shadow-md'>
						<CardHeader>
							<CardTitle className='text-base flex justify-between items-start'>
								<span>Бронирование #{review.booking}</span>
								<small className='text-sm text-muted-foreground'>
									{format(new Date(review.created_at), 'dd MMM yyyy, HH:mm', {
										locale: ru,
									})}
								</small>
							</CardTitle>
						</CardHeader>
						<CardContent className='space-y-3'>
							<ReviewStars value={review.rating} readOnly />
							<p className='text-gray-700'>{review.comment}</p>

							{review.response && (
								<div className='bg-gray-100 dark:bg-gray-800 p-3 rounded-lg border mt-2'>
									<p className='text-sm font-semibold'>Ответ профессионала:</p>
									<p className='text-sm text-muted-foreground'>
										{review.response}
									</p>
								</div>
							)}
						</CardContent>
					</Card>
				))}
		</div>
	)
}
