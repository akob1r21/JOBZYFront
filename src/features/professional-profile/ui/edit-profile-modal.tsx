/* eslint-disable react-hooks/exhaustive-deps */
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
import {
	MotionDivListChildren,
	MotionDivListContainer,
} from '@/shared/ui/motion-componets'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { PenBox } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { myProfilePut } from '../api/profile-professional-api'
import { myProfile } from '../model/types'
import toast from 'react-hot-toast'

export default function EditProfileModal({ edit }: { edit: myProfile }) {
	const [open, setOpen] = useState<boolean>(false)
	const queryClient = useQueryClient()
	const myProfilePutMutation = useMutation({
		mutationFn: myProfilePut,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['my-profile'] })
			toast.success('Succesfull edit Profile!')
			setOpen(false)
		},
	})

	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm<myProfile>()

	const onSubmit = (data: myProfile) => {
		delete data.previous_login
		console.log('Submitted Data:', data)
		myProfilePutMutation.mutate(data)
	}

	useEffect(() => {
		reset(edit)
	}, [edit])
	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger asChild>
				<Button size='icon'>
					<PenBox />
				</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Edit Profile</DialogTitle>
				</DialogHeader>
				<form onSubmit={handleSubmit(onSubmit)}>
					<MotionDivListContainer className='flex flex-col items-center'>
						<MotionDivListChildren className='w-full'>
							<Label className='py-[5px]'>Username</Label>
							<Input
								placeholder='username...'
								{...register('username', { required: 'Username is required' })}
							/>
							{errors.username && (
								<span className='text-sm text-red-500'>
									{errors.username.message}
								</span>
							)}
						</MotionDivListChildren>

						<MotionDivListChildren className='w-full'>
							<Label className='py-[5px]'>First Name</Label>
							<Input
								placeholder='first_name...'
								{...register('first_name', {
									required: 'First name is required',
								})}
							/>
							{errors.first_name && (
								<span className='text-sm text-red-500'>
									{errors.first_name.message}
								</span>
							)}
						</MotionDivListChildren>

						<MotionDivListChildren className='w-full'>
							<Label className='py-[5px]'>Last Name</Label>
							<Input
								placeholder='last_name...'
								{...register('last_name', {
									required: 'Last name is required',
								})}
							/>
							{errors.last_name && (
								<span className='text-sm text-red-500'>
									{errors.last_name.message}
								</span>
							)}
						</MotionDivListChildren>

						<MotionDivListChildren className='w-full'>
							<Label className='py-[5px]'>Phone Number</Label>
							<Input
								placeholder='phone_number...'
								{...register('phone', { required: 'Phone number is required' })}
							/>
							{errors.phone && (
								<span className='text-sm text-red-500'>
									{errors.phone.message}
								</span>
							)}
						</MotionDivListChildren>
					</MotionDivListContainer>

					<DialogFooter className='py-[10px]'>
						<Button type='submit'>Save</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	)
}
