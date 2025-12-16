import { Button } from '@/shared/ui/button'
import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/shared/ui/dialog'
import React, { useState } from 'react'
import InputListServices from './input-list-services'
import { useForm } from 'react-hook-form'
import { IServicesPost } from '../model/types'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { PostServices } from '../api/services-api'
import toast from 'react-hot-toast'

export default function ServicesAddModal() {
	const [open, setOpen] = useState<boolean>(false)
	const queryClient = useQueryClient()
	const PostServicesMutaion = useMutation({
		mutationFn: PostServices,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['services'] })
			setOpen(false)
			toast.success('SuccessFully added Service!')
			reset()
		},
	})
	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm<IServicesPost>()
	const AddServices = (data: IServicesPost) => {
		PostServicesMutaion.mutate(data)
	}
	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger asChild>
				<Button className=''>+ Add New Services</Button>
			</DialogTrigger>
			<DialogContent className='sm:max-w-[65vw]'>
				<DialogHeader>
					<DialogTitle>Add Services Modal</DialogTitle>
				</DialogHeader>
				<form action='' onSubmit={handleSubmit(AddServices)} className=''>
					<InputListServices register={register} errors={errors} />
					<DialogFooter className='pt-[50px]'>
						<Button className=''>+ Add</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	)
}
