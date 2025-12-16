'use client'
import { getCartegoriesQueryOptions } from '@/features/categories/api/categoriesApi'
import CategoriesComponent from '@/features/categories/ui/categories'
import { useQuery } from '@tanstack/react-query'

export default function CategoriesPage() {
	const { data, isLoading, error } = useQuery(getCartegoriesQueryOptions())
	return (
		<div className='w-[75vw] m-auto'>
			<CategoriesComponent
				data={data}
				error={error}
				isLoading={isLoading}
			/>
		</div>
	)
}
