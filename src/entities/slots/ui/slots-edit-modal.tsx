'use client'

import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
} from '@/shared/ui/dialog'
import { Label } from '@/shared/ui/label'
import { Input } from '@/shared/ui/input'
import { Button } from '@/shared/ui/button'
import { useForm } from 'react-hook-form'
import { useEffect } from 'react'
import { EditModalProps, ISlotsPost } from '../model/slots-types'
import { formatDateTimeLocal } from '../model/format-date'

export default function SlotEditModal({ open, setOpen, edit }: EditModalProps) {
	console.log('Modal====================================')
	console.log(edit)
	console.log('====================================')
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<ISlotsPost>()

	useEffect(() => {
		reset({
			...edit,
			start_time: formatDateTimeLocal(edit.start_time),
			end_time: formatDateTimeLocal(edit.end_time),
		})
	}, [edit, reset])

	const handleFormSubmit = (data: ISlotsPost) => {
		console.log('====================================')
		console.log(data)
		console.log('====================================')
	}

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Редактировать слот</DialogTitle>
				</DialogHeader>

				<form onSubmit={handleSubmit(handleFormSubmit)} className='space-y-4'>
					<div>
						<Label>Время начала</Label>
						<Input
							type='datetime-local'
							{...register('start_time', { required: true })}
						/>
						{errors.start_time && (
							<p className='text-sm text-red-500'>Укажите время начала</p>
						)}
					</div>

					<div>
						<Label>Время окончания</Label>
						<Input
							type='datetime-local'
							{...register('end_time', { required: true })}
						/>
						{errors.end_time && (
							<p className='text-sm text-red-500'>Укажите время окончания</p>
						)}
					</div>

					<div>
						<Label>Правило повторения (необязательно)</Label>
						<Input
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
