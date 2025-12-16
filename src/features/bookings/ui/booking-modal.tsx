'use client'

import { Button } from '@/shared/ui/button'
import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
} from '@/shared/ui/dialog'
import { Input } from '@/shared/ui/input'
import {
	BookingModalOpenAtom,
	professionalIdAtom,
	serviceIdAtom,
} from '@/store/store'
import { useAtom } from 'jotai'
import React from 'react'
import { useForm } from 'react-hook-form'
import { Textarea } from '@/shared/ui/textarea' // если у тебя нет своего, можно заменить на обычный <textarea>
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { postBooking } from '../api/booking-api'
import { Ibooking } from '../model/booking-types'
import { DialogTitle } from '@radix-ui/react-dialog'
import { getSlotsQueryOptions } from '@/entities/slots/api/slots-api'

export default function BookingModal() {
	const [open, setOpen] = useAtom(BookingModalOpenAtom)
	const [professionalId] = useAtom(professionalIdAtom)
	const [servicesId] = useAtom(serviceIdAtom)
	const queryClient = useQueryClient()

	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm<Ibooking>()
	const { data } = useQuery(getSlotsQueryOptions())
	console.log('====================================')
	console.log(data)
	console.log('====================================')

	const PostBookingMutation = useMutation({
		mutationFn: postBooking,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['bookings'] })
		},
	})

	const onSubmit = (data: Ibooking) => {
		const { notes, start_time } = data
		const isoStartTime = new Date(start_time).toISOString()
		const startTime = String(isoStartTime)
		PostBookingMutation.mutate({
			notes: notes,
			start_time: startTime,
			professional: professionalId,
			service: servicesId,
		})
		reset()
		setOpen(false)
	}

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogContent className='sm:min-w-[350px]'>
				<DialogHeader>
					<DialogTitle>Booking</DialogTitle>
				</DialogHeader>
				<form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
					<div className='flex flex-col gap-[10px]'>
						<label className='text-sm font-medium'>Дата начала</label>
						<Input
							type='datetime-local'
							{...register('start_time', { required: 'Укажите дату начала' })}
						/>
						{errors.start_time && (
							<span className='text-red-500 text-sm'>
								{errors.start_time.message}
							</span>
						)}
					</div>

					<div className='flex flex-col gap-[10px]'>
						<label className='text-sm font-medium'>Заметки</label>
						<Textarea
							rows={4}
							placeholder='Введите заметки...'
							{...register('notes', { required: 'Поле обязательно' })}
						/>
						{errors.notes && (
							<span className='text-red-500 text-sm'>
								{errors.notes.message}
							</span>
						)}
					</div>

					<DialogFooter className='mt-[20px]'>
						<Button type='submit'>Отправить</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	)
}
