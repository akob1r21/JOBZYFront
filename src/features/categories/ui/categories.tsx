/* eslint-disable react-hooks/rules-of-hooks */
'use client'
import CategoriesSkeleton from './categories-skeleton'
import { CategoryComponentProps, ICategory } from '../model/types'
import { Edit2, Trash2 } from 'lucide-react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteCategory } from '../api/categoriesApi'
import CategoriesAddModal from './categories-add-modal'
import CategoriesEditModal from './categories-edit-modal'
import { useState } from 'react'
import { Button } from '@/shared/ui/button'

export default function CategoriesComponent({
	data,
	isLoading,
	error,
}: CategoryComponentProps) {
	const [selectEdit, setSelectEdit] = useState<null | ICategory>(null)
	const [open, setOpen] = useState<boolean>(false)
	if (error) {
		return (
			<div className='w-[75vw] m-auto text-center mt-10'>
				<h2 className='text-xl font-bold text-red-500'>
					Ошибка при загрузке категорий
				</h2>
				<p className='text-sm mt-2 text-muted-foreground'>
					Попробуйте перезагрузить страницу или проверьте подключение к серверу.
				</p>
			</div>
		)
	}
	const queryClient = useQueryClient()
	const MutationDeleteCategory = useMutation({
		mutationFn: deleteCategory,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['categories'] })
		},
	})
	const deleteCategoryById = (id: number) => {
		MutationDeleteCategory.mutate(id)
	}
	return (
		<>
			<div className='flex justify-between items-center py-[20px]'>
				<h1 className='text-2xl'>Categories</h1>
				<CategoriesAddModal data={data} queryClient={queryClient} />
			</div>
			<table className='w-[90%] m-auto text-center'>
				<thead className=''>
					<tr className='border-b-2 border-primary'>
						<th className='py-[10px]'>Icon</th>
						<th className=''>Name</th>
						<th className=''>Slug</th>
						<th className=''>Description</th>
						<th className=''>#</th>
					</tr>
				</thead>
				<tbody>
					{isLoading ? (
						<CategoriesSkeleton />
					) : (
						data?.map((category: ICategory) => (
							<tr className='border-b border-primary' key={category?.id}>
								<td className='py-[10px]'>{category?.icon}</td>
								<td className='py-[10px]'>{category?.name}</td>
								<td className='py-[10px]'>{category?.slug?.slice(0, 10)}...</td>
								<td className='py-[10px]'>
									{category?.description?.slice(0, 10)}
								</td>
								<td className='w-[20px]'>
									<div className='flex gap-[20px] items-center'>
										<Trash2
											onClick={() => deleteCategoryById(category?.id)}
											fill='red'
											color='red'
											className='cursor-pointer'
										/>
										<Button
											onClick={() => {
												setSelectEdit(category)
												setOpen(true)
											}}
											size={'icon'}
											className='bg-primary'
										>
											<Edit2 />
										</Button>
									</div>
								</td>
							</tr>
						))
					)}
				</tbody>
				{selectEdit && (
					<CategoriesEditModal
						edit={selectEdit}
						open={open}
						setOpen={setOpen}
						queryClient={queryClient}
						data={data}
					/>
				)}
			</table>
		</>
	)
}
