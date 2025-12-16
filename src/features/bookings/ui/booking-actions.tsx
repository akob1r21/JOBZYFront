import { Button } from '@/shared/ui/button'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import React, { useState } from 'react'
import { cancelBooking, confirmBooking } from '../api/booking-api'
import { Textarea } from '@/shared/ui/textarea'
import { Label } from '@/shared/ui/label'
import toast from 'react-hot-toast'

export default function BookingActions({ id }: { id: number }) {
	const queryClient = useQueryClient()
	const [active, setActive] = useState<boolean>(false)
	const [cancel, setCancel] = useState<string>('')
	const [error, setError] = useState<string>('')
	const ConfirmBookingMutation = useMutation({
		mutationFn: confirmBooking,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['bookings'] })
			toast.success('Вы приняли этот заказ!')
		},
	})
	const CancelBookingMutation = useMutation({
		mutationFn: cancelBooking,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['bookings'] })
			setActive(false)
			setCancel('')
			setError('')
		},
	})
	const confirmBookingById = () => {
		ConfirmBookingMutation.mutate(id)
	}
	const cancelBookingById = async (event: { preventDefault: () => void }) => {
		event.preventDefault()
		if (cancel) {
			CancelBookingMutation.mutate({ id: id, cancellation_reason: cancel })
		} else {
			setError('cancellation_reason is Required!')
			return null
		}
	}
	return (
		<div className='w-full flex flex-col'>
			<div className='flex items- justify-between w-full'>
				<Button
					onClick={confirmBookingById}
					className='bg-green-700 hover:bg-green-400'
				>
					принять
				</Button>
				<Button
					onClick={() => setActive(true)}
					className='bg-red-500 hover:bg-red-600'
				>
					отклонить
				</Button>
			</div>
			{active ? (
				<form onSubmit={cancelBookingById} action=''>
					<div className=''>
						<Label className='py-[10px]'>Напишите причину отказа</Label>
						<Textarea
							value={cancel}
							onChange={e => setCancel(e.target.value)}
							placeholder='cancel...'
							className='h-[100px] dark:border border-2'
						/>
						<p className='text-red-500'>{error}</p>
					</div>
					<div className='flex justify-end py-[20px]'>
						<Button type='submit'>Отправить</Button>
					</div>
				</form>
			) : (
				<div></div>
			)}
		</div>
	)
}
