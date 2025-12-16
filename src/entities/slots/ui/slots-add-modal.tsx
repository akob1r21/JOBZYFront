'use client'

import { Button } from '@/shared/ui/button'
import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/shared/ui/dialog'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { useForm } from 'react-hook-form'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { ISlotsPost } from '../model/slots-types'
import { postSlot } from '../api/slots-api'

export default function CreateSlotModal() {
	const [open, setOpen] = useState(false)
	const queryClient = useQueryClient()

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<ISlotsPost>()
	const PostSlotsMutation = useMutation({
		mutationFn: postSlot,
		onSuccess: () => {
			toast.success('Слот успешно создан!')
			reset()
			setOpen(false)
			queryClient.invalidateQueries({ queryKey: ['slots'] })
		},
	})

	const onSubmit = async (data: ISlotsPost) => {
		try {
			PostSlotsMutation.mutate(data)
		} catch (error) {
			console.error(error)
			toast.error('Ошибка при создании слота')
		}
	}

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger asChild>
				<Button>Создать слот</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Создание слота доступности</DialogTitle>
				</DialogHeader>
				<form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
					<div>
						<Label htmlFor='start_time'>Начало</Label>
						<Input
							id='start_time'
							type='datetime-local'
							{...register('start_time', { required: 'Укажите начало' })}
						/>
						{errors.start_time && (
							<p className='text-sm text-red-500'>
								{errors.start_time.message}
							</p>
						)}
					</div>

					<div>
						<Label htmlFor='end_time'>Конец</Label>
						<Input
							id='end_time'
							type='datetime-local'
							{...register('end_time', { required: 'Укажите конец' })}
						/>
						{errors.end_time && (
							<p className='text-sm text-red-500'>{errors.end_time.message}</p>
						)}
					</div>

					<div>
						<Label htmlFor='recurrence_rule'>
							Правило повторения (необязательно)
						</Label>
						<Input
							id='recurrence_rule'
							placeholder='Например: FREQ=WEEKLY'
							{...register('recurrence_rule')}
						/>
					</div>

					<DialogFooter>
						<Button type='submit'>Сохранить</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	)
}
