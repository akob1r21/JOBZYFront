'use client'

import { Skeleton } from '@/shared/ui/skeleton'

export function ProfessionalSkeleton() {
	return (
		<div className='max-w-2xl mx-auto p-4 space-y-4'>
			<div className='flex flex-col items-center text-center space-y-2'>
				<Skeleton className='w-24 h-24 rounded-full' />
				<Skeleton className='h-6 w-1/2' />
				<Skeleton className='h-4 w-1/3' />
			</div>
			<div className='space-y-2'>
				<Skeleton className='h-4 w-full' />
				<Skeleton className='h-4 w-full' />
				<Skeleton className='h-4 w-3/4' />
			</div>
			<div className='grid grid-cols-2 gap-4 mt-4'>
				<Skeleton className='h-4 w-full' />
				<Skeleton className='h-4 w-full' />
				<Skeleton className='h-4 w-full' />
				<Skeleton className='h-4 w-full' />
			</div>
		</div>
	)
}
