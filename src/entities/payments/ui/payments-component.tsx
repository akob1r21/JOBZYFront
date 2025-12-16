/* eslint-disable @typescript-eslint/no-unused-vars */
'use client'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import React from 'react'
import { addPayments, getPaymentsQueryOptions } from '../api/payments-api'
import toast from 'react-hot-toast'
import { useAtom } from 'jotai'
import { isPaymentAtom } from '@/store/store'
import { useForm } from 'react-hook-form'
import { Input } from '@/shared/ui/input'
import { Button } from '@/shared/ui/button'
import { Label } from '@/shared/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'
import { IPayments, IPaymentsPost } from '../model/payments-types'

export default function PaymentsComponent({
	bookingId,
	paymentsActive,
	setPaymentsActive,
}: {
	bookingId: number
	paymentsActive: boolean
	setPaymentsActive: (paymentsActive: boolean) => void
}) {
	const [isPayment, setIsPayment] = useAtom(isPaymentAtom)
	const { data: paymentsData } = useQuery(getPaymentsQueryOptions())
	const queryClient = useQueryClient()
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<IPaymentsPost>()

	const paymentsMutation = useMutation({
		mutationFn: addPayments,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['payment'] })
			toast.success('Вы успешно оплатили услугу')
			isPaymenttrue(paymentsData)
		},
	})

	const onSubmit = (data: IPaymentsPost) => {
		const formattedAmount = parseFloat(data.amount).toFixed(2)
		paymentsMutation.mutate({
			...data,
			amount: formattedAmount,
			booking: bookingId,
		})
	}

	function isPaymenttrue(data: IPayments[]) {
		const current_payment = data?.filter(
			(payment: IPayments) => payment?.id == bookingId
		)
		if (current_payment) {
			setIsPayment(true)
			setPaymentsActive(false)
		}
	}

	return (
		<Card className='max-w-md mx-auto p-4'>
			<CardHeader>
				<CardTitle>Оплата услуги</CardTitle>
			</CardHeader>
			<CardContent>
				<form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
					<div>
						<Label htmlFor='amount'>Сумма</Label>
						<Input
							id='amount'
							type='text'
							{...register('amount', { required: 'Введите сумму' })}
						/>
						{errors.amount && (
							<p className='text-sm text-red-500'>{errors.amount.message}</p>
						)}
					</div>

					<div>
						<Label htmlFor='payment_method'>Метод оплаты</Label>
						<select
							id='payment_method'
							className='w-full border rounded p-2 text-primary dark:text-white bg-background'
							{...register('payment_method', {
								required: 'Выберите метод оплаты',
							})}
						>
							<option value=''>Выберите метод</option>
							<option value='CARD'>Карта</option>
							<option value='CASH'>Наличные</option>
							<option value='OTHER'>Перевод</option>
						</select>
						{errors.payment_method && (
							<p className='text-sm text-red-500'>
								{errors.payment_method.message}
							</p>
						)}
					</div>

					<Button type='submit' disabled={paymentsMutation.isPending}>
						{paymentsMutation.isPending ? 'Отправка...' : 'Оплатить'}
					</Button>
				</form>
			</CardContent>
		</Card>
	)
}
