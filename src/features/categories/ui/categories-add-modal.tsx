import { Button } from '@/shared/ui/button'
import { DialogFooter, DialogHeader } from '@/shared/ui/dialog'
import {
	Dialog,
	DialogContent,
	DialogTitle,
	DialogTrigger,
} from '@/shared/ui/dialog'
import { Input } from '@/shared/ui/input'
import React, { useState } from 'react'
import { CategoryPost, ICategory } from '../model/types'
import { useForm } from 'react-hook-form'
import { QueryClient, useMutation } from '@tanstack/react-query'
import { postCategory } from '../api/categoriesApi'
import toast from 'react-hot-toast'

export default function CategoriesAddModal({
	data,
	queryClient,
}: {
	data: ICategory[]
	queryClient: QueryClient
}) {
	const [open, setOpen] = useState<boolean>(false)
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<CategoryPost>()
	console.log('====================================')
	console.log(errors)
	console.log('====================================')
	const MutationPostCategory = useMutation({
		mutationFn: postCategory,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['categories'] })
			toast.success('Succesfully added Category!')
			setOpen(false)
			reset()
		},
	})

	const addCategory = async (data: CategoryPost) => {
		console.log("add");
		console.log(data);
		MutationPostCategory.mutate(data)
	}
	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger asChild>
				<Button>Add Category</Button>
			</DialogTrigger>
			<DialogContent className='sm:max-w-[450px]'>
				<DialogHeader>
					<DialogTitle>Add Category Modal</DialogTitle>
				</DialogHeader>
				<form onSubmit={handleSubmit(addCategory)}>
					<div className='flex gap-[20px] flex-col'>
						<div>
							<Input
								{...register('icon', { required: 'Icon is required!' })}
								placeholder='Icon'
							/>
							{errors.icon && (
								<p className='text-red-500 absolute top-10'>
									{errors.icon.message}
								</p>
							)}
						</div>

						<div>
							<Input
								{...register('name', { required: 'Name is required!' })}
								placeholder='Name'
							/>
							{errors.name && (
								<p className='text-red-500 absolute top-22'>
									{errors.name.message}
								</p>
							)}
						</div>

						<div>
							<Input
								{...register('description', {
									required: 'Description is required!',
								})}
								placeholder='Description'
							/>
							{errors.description && (
								<p className='text-red-500 absolute top-36'>
									{errors.description.message}
								</p>
							)}
						</div>

						<div>
							<select
								{...register('parent', {
									setValueAs: v => (v === '' ? null : +v),
								})}
								className='border-2 p-1.5 cursor-pointer rounded-md border-primary-foreground bg-background text-primary dark:text-white'
							>
								<option value=''>Select Parent Category</option>
								{data?.map((category: ICategory) => (
									<option value={category.id} key={category.id}>
										{category.name}
									</option>
								))}
							</select>
						</div>
					</div>

					<DialogFooter className='mt-[20px]'>
						<Button type='submit'>Add Category</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	)
}
