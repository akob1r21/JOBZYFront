/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button } from '@/shared/ui/button'
import { DialogFooter, DialogHeader } from '@/shared/ui/dialog'
import { Dialog, DialogContent, DialogTitle } from '@/shared/ui/dialog'
import { Input } from '@/shared/ui/input'
import { ICategory } from '../model/types'
import { useForm } from 'react-hook-form'
import { DialogPropsOpen } from '@/shared/model/global-types'
import { useEffect } from 'react'
import { useMutation } from '@tanstack/react-query'
import { putCategory } from '../api/categoriesApi'
import toast from 'react-hot-toast'

export default function CategoriesEditModal({
	data,
	queryClient,
	open,
	setOpen,
	edit,
}: DialogPropsOpen) {
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<ICategory>()

	const MutationEditCategory = useMutation({
		mutationFn: putCategory,
		onSuccess: () => {
			queryClient?.invalidateQueries({ queryKey: ['categories'] })
			toast.success('SuccesFully edited Category!')
			setOpen(false)
		},
	})

	const editCategory = async (data: ICategory | any) => {
		console.log('edit')
		console.log(data)
		const editCategoryobj = { ...edit, ...data }
		delete editCategoryobj.parent
		MutationEditCategory.mutate(editCategoryobj)
	}
	useEffect(() => {
		if (edit) {
			reset(edit)
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [edit])
	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogContent className='sm:max-w-[450px]'>
				<DialogHeader>
					<DialogTitle>Edit Category Modal</DialogTitle>
				</DialogHeader>
				<form onSubmit={handleSubmit(editCategory)}>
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
								className='border-2 p-1.5 cursor-pointer rounded-md border-primary-foreground'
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
						<Button type='submit'>Edit Category</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	)
}
