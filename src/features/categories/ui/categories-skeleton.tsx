import { Skeleton } from '@/shared/ui/skeleton'
import React from 'react'

export default function CategoriesSkeleton() {
	return (
		<>
			{[...Array(8)].map((_, idx) => (
				<tr className='border-b border-muted' key={idx}>
					<td className='py-3 px-4'>
						<Skeleton className='h-7 w-45 rounded-md bg-gray-900 animate-pulse' />
					</td>
					<td className='py-3 px-4'>
						<Skeleton className='h-7 w-45 rounded-md bg-gray-900 animate-pulse' />
					</td>
					<td className='py-3 px-4'>
						<Skeleton className='h-7 w-45 rounded-md bg-gray-900 animate-pulse' />
					</td>
					<td className='py-3 px-4'>
						<Skeleton className='h-7 w-45ll max-w-[300px] rounded-md bg-gray-900 animate-pulse' />
					</td>
				</tr>
			))}
		</>
	)
}
