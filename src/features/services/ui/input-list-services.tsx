'use client'

import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { Textarea } from '@/shared/ui/textarea'
import { Clock } from 'lucide-react'
import React from 'react'
import { DurationTimes } from '../model/configs'
import { useQuery } from '@tanstack/react-query'
import { getCartegoriesQueryOptions } from '@/features/categories/api/categoriesApi'
import { ICategory } from '@/features/categories/model/types'
import { InputListServicesProps } from '../model/types'

export default function InputListServices({
	register,
	errors,
}: InputListServicesProps) {
	const { data } = useQuery(getCartegoriesQueryOptions())

	return (
		<div className='flex items-start lg:items-center gap-[20px] flex-col lg:flex-row'>
			<div className='w-full'>
				{/* Title */}
				<div>
					<Label className='py-[10px] cursor-pointer' htmlFor='title'>
						Title
					</Label>
					<Input
						id='title'
						placeholder='Title...'
						{...register('title', { required: true })}
					/>
					{errors.title && (
						<p className='text-red-500 text-sm'>Title is required</p>
					)}
				</div>

				{/* Duration */}
				<div>
					<Label className='py-[10px] cursor-pointer' htmlFor='duration'>
						Duration
					</Label>
					<div className='flex items-center justify-between border-primary-foreground border-2 p-[5px] rounded-md'>
						<select
							id='duration'
							{...register('duration', { required: true })}
							className='outline-none cursor-pointer dark:text-white bg-background text-primary w-full'
						>
							<option value=''>Select duration</option>
							{DurationTimes?.map(time => (
								<option value={time.minutes} key={time.id}>
									{time.minutes === 10 || time.minutes === 30
										? `${time.time} minutes`
										: `${time.time} hours`}
								</option>
							))}
						</select>
						<Clock className='ml-2' />
					</div>
					{errors.duration && (
						<p className='text-red-500 text-sm'>Duration is required</p>
					)}
				</div>
				<div>
					<Label className='py-[10px] cursor-pointer' htmlFor='category'>
						Category
					</Label>
					<div className='flex items-center justify-between border-2 border-primary-foreground rounded-md p-[5px]'>
						<select
							id='category'
							{...register('category', { required: true })}
							className='bg-background text-primary dark:text-white outline-none cursor-pointer w-full'
						>
							<option value=''>Select Category</option>
							{data?.map((category: ICategory) => (
								<option value={category.id} key={category.id}>
									{category.name}
								</option>
							))}
						</select>
					</div>
					{errors.category && (
						<p className='text-red-500 text-sm'>Category is required</p>
					)}
				</div>

				{/* Price fields */}
				<div className='flex gap-[20px] items-center'>
					<div>
						<Label className='py-[10px] cursor-pointer' htmlFor='minPrice'>
							Min price
						</Label>
						<Input
							id='minPrice'
							type='number'
							placeholder='minPrice...'
							{...register('min_price')}
						/>
					</div>
					<div>
						<Label className='py-[10px] cursor-pointer' htmlFor='maxPrice'>
							Max price
						</Label>
						<Input
							id='maxPrice'
							type='number'
							placeholder='maxPrice...'
							{...register('max_price')}
						/>
					</div>
					<div>
						<Label className='py-[10px] cursor-pointer' htmlFor='fixedPrice'>
							Fixed price
						</Label>
						<Input
							id='fixedPrice'
							type='number'
							placeholder='fixedPrice...'
							{...register('fixed_price')}
						/>
					</div>
				</div>
			</div>

			<div className='w-full'>
				{/* Category */}
				<div>
					<Label className='py-[10px] cursor-pointer' htmlFor='category'>
						Image
					</Label>
					<div className=''>
						<Input
							{...register('image', { required: true })}
							type='file'
							className='cursor-pointer'
						/>
					</div>
					{errors.image && (
						<p className='text-red-500 text-sm'>Image is required</p>
					)}
				</div>

				{/* Description */}
				<div>
					<Label className='py-[10px] cursor-pointer' htmlFor='description'>
						Description
					</Label>
					<Textarea
						id='description'
						placeholder='Description...'
						className='lg:h-[180px] h-[100px]'
						{...register('description', { required: true })}
					/>
					{errors.description && (
						<p className='text-red-500 text-sm'>Description is required</p>
					)}
				</div>
			</div>
		</div>
	)
}
