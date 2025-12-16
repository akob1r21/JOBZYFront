/* eslint-disable react-hooks/exhaustive-deps */
import { IProfessionalRegister, years } from '@/entities/register-professional/model/types'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { Textarea } from '@/shared/ui/textarea'
import { QueryClient, useMutation } from '@tanstack/react-query'
import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { PutProfileAvailable } from '../api/profile-professional-api'
import { Calendar } from 'lucide-react'
import toast from 'react-hot-toast'

export default function EditProfileForm({
	profile,
	queryClient,
}: {
	profile: IProfessionalRegister
	queryClient: QueryClient
}) {
	const PutMutation = useMutation({
		mutationFn: PutProfileAvailable,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['myProfile'] })
			toast.success("SuccesFulley Edited Profile!")
		},
	})
	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm<IProfessionalRegister>()

	const onSubmit = (data: IProfessionalRegister) => {
		PutMutation.mutate(data)
	}
	useEffect(() => {
		if (profile) {
			reset(profile)
		}
	}, [profile])
	return (
		<form
			onSubmit={handleSubmit(onSubmit)}
			className='flex gap-[20px] flex-col items-center w-full'
		>
			<div className='w-full'>
				<Label htmlFor='hourly' className='text-start'>
					Hourly_rate
				</Label>
				<Input
					type='number'
					id='hourly'
					placeholder='hourly_rate'
					{...register('hourly_rate', { required: 'Hourly rate is required' })}
				/>
				{errors.hourly_rate && (
					<p className='text-red-500 text-sm'>{errors.hourly_rate.message}</p>
				)}
			</div>

			<div className='w-full'>
				<Label htmlFor='address' className='text-start'>
					Address
				</Label>
				<Input
					id='address'
					placeholder='Address...'
					{...register('address', { required: 'Address is required' })}
				/>
				{errors.address && (
					<p className='text-red-500 text-sm'>{errors.address.message}</p>
				)}
			</div>

			<div className='w-full'>
				<Label htmlFor='years' className='text-start'>
					Years Experience
				</Label>
				<div className='flex justify-between items-center border border-primary-foreground rounded-md'>

				<select
					id='years'
					{...register('years_of_experience', {
						required: "years_of_experience required!",
						min: { value: 1, message: 'Минимум 1 год' },
						max: { value: 50, message: 'Максимум 50 лет' },
					})}
					className='p-2 outline-none dark:bg-background text-primary dark:text-white rounded-md cursor-pointer'
				>
					<option value=''>Select your years_of_experience</option>
					{years?.map((year) => (
						<option value={year?.id} key={year?.id}>{year.year}</option>
					))}	
				</select>
				<Calendar size={20} className='' />
				</div>
				{errors.years_of_experience && (
					<p className='text-red-500 text-sm'>
						{errors.years_of_experience.message}
					</p>
				)}
			</div>

			<div className='w-full'>
				<Label htmlFor='bio' className='text-start'>
					Bio
				</Label>
				<Textarea
					id='bio'
					placeholder='bio...'
					className='border-2 border-primary-foreground'
					{...register('bio', { required: 'Bio is required' })}
				/>
				{errors.bio && (
					<p className='text-red-500 text-sm'>{errors.bio.message}</p>
				)}
			</div>

			<Button type='submit' className='self-start'>
				Save
			</Button>
		</form>
	)
}
