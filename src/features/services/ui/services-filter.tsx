/* eslint-disable @typescript-eslint/no-unused-vars */
'use client'
import { getCartegoriesQueryOptions } from '@/features/categories/api/categoriesApi'
import type { ICategory } from '@/features/categories/model/types'
import { filtersServices } from '@/shared/configs/info'
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from '@/shared/ui/accordion'
import { Button } from '@/shared/ui/button'
import { Checkbox } from '@/shared/ui/checkbox'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/shared/ui/select'
import {
	MotionDivLeftandRight,
	MotionDivUptoDown,
} from '@/shared/ui/motion-componets'
import { filtersAtom, NameSearchAtom, yearsAtom } from '@/store/store'
import { useQuery } from '@tanstack/react-query'
import { useAtom } from 'jotai'
import { Search, Filter, Grid3X3, RotateCcw, Sparkles } from 'lucide-react'
import { useTranslations } from 'next-intl'

export default function ServicesFilterAsidebar({
	isMobile,
}: {
	isMobile: boolean
}) {
	const t = useTranslations('filters')

	const [nameSearch, setNameSearch] = useAtom(NameSearchAtom)
	const [yearsOf, setYearsOf] = useAtom(yearsAtom)
	const [filter, setFilter] = useAtom(filtersAtom)
	const { data } = useQuery(getCartegoriesQueryOptions())

	const handleReset = () => {
		setYearsOf('')
		setNameSearch('')
		setFilter('')
	}

	return (
		<>
			{isMobile ? (
				<MotionDivUptoDown
					className='w-[95%] z-50 fixed backdrop-blur-xl bg-white/95 dark:bg-gray-900/95 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-2xl m-auto'
					position={-40}
				>
					<Accordion type='single' collapsible>
						<AccordionItem value='filters' className='border-none'>
							<AccordionTrigger className='px-6 py-4 text-lg font-semibold text-gray-800 dark:text-gray-200 hover:no-underline hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-t-2xl transition-colors'>
								<div className='flex items-center gap-2'>
									<Filter className='w-5 h-5 text-blue-600 dark:text-blue-400' />
									{t('title')}
								</div>
							</AccordionTrigger>
							<AccordionContent className='px-6 pb-6 space-y-6'>
								{/* Search Section */}
								<div className='space-y-3'>
									<Label
										htmlFor='search'
										className='flex items-center gap-2 text-base font-medium text-gray-700 dark:text-gray-300 cursor-pointer'
									>
										<Search className='w-4 h-4 text-blue-600 dark:text-blue-400' />
										{t('searchBy')}
									</Label>
									<div className='relative'>
										<Input
											id='search'
											value={nameSearch}
											onChange={e => setNameSearch(e.target.value)}
											placeholder={t('searchBy') + '...'}
											className='pl-4 pr-12 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 transition-colors'
										/>
										<Search className='absolute top-3 right-4 w-5 h-5 text-gray-400 dark:text-gray-500' />
									</div>
								</div>

								{/* Categories Section */}
								<div className='space-y-3'>
									<Label
										htmlFor='categories'
										className='flex items-center gap-2 text-base font-medium text-gray-700 dark:text-gray-300 cursor-pointer'
									>
										<Grid3X3 className='w-4 h-4 text-purple-600 dark:text-purple-400' />
										{t('selectCategory')}
									</Label>
									<div
										style={{ scrollbarWidth: 'none' }}
										className='bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-xl p-4 max-h-48 overflow-y-auto scroll-0'
									>
										<div className='space-y-3'>
											{data?.map((category: ICategory, index: number) => (
												<div
													key={category?.id}
													className='flex items-center justify-between p-2 rounded-lg hover:bg-white/50 dark:hover:bg-gray-600/30 transition-colors'
												>
													<Label
														className='cursor-pointer text-gray-700 dark:text-gray-300 font-medium flex-1'
														htmlFor={`label-${index}`}
													>
														{category?.name}
													</Label>
													<Checkbox
														onClick={() => setYearsOf(category?.name)}
														id={`label-${index}`}
														className='cursor-pointer border-purple-400 dark:border-purple-500 w-5 h-5 data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600'
													/>
												</div>
											))}
										</div>
									</div>
								</div>

								{/* Filters Section */}
								<div className='space-y-3'>
									<Label
										htmlFor='filters'
										className='flex items-center gap-2 text-base font-medium text-gray-700 dark:text-gray-300 cursor-pointer'
									>
										<Sparkles className='w-4 h-4 text-orange-600 dark:text-orange-400' />
										{t('filterBy')}
									</Label>
									<div className='bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-gray-800 dark:to-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-xl p-1'>
										<Select value={filter} onValueChange={setFilter}>
											<SelectTrigger className='border-none bg-transparent text-orange-600 dark:text-orange-400 font-medium hover:bg-white/50 dark:hover:bg-gray-600/30 transition-colors'>
												<SelectValue placeholder={t('selectFilters')} />
											</SelectTrigger>
											<SelectContent>
												<SelectItem value='default'>
													{t('selectFilters')}
												</SelectItem>
												{filtersServices?.map(filter => (
													<SelectItem value={filter?.filter} key={filter?.id}>
														{filter?.name}
													</SelectItem>
												))}
											</SelectContent>
										</Select>
									</div>
								</div>

								{/* Reset Button */}
								<Button
									onClick={handleReset}
									variant='outline'
									className='w-full py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium transition-colors bg-transparent'
								>
									<RotateCcw className='w-4 h-4 mr-2' />
									{t('reset')}
								</Button>
							</AccordionContent>
						</AccordionItem>
					</Accordion>
				</MotionDivUptoDown>
			) : (
				<MotionDivLeftandRight
					position={-40}
					className='bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-2xl p-6 sticky top-4 shadow-xl backdrop-blur-sm'
				>
					<div className='space-y-6'>
						{/* Header */}
						<div className='flex items-center gap-2 pb-4 border-b border-gray-200 dark:border-gray-700'>
							<Filter className='w-6 h-6 text-blue-600 dark:text-blue-400' />
							<h3 className='text-xl font-bold text-gray-800 dark:text-gray-200'>
								{t('title')}
							</h3>
						</div>

						{/* Search Section */}
						<div className='space-y-3'>
							<Label
								htmlFor='search'
								className='flex items-center gap-2 text-base font-semibold text-gray-700 dark:text-gray-300 cursor-pointer'
							>
								<Search className='w-4 h-4 text-blue-600 dark:text-blue-400' />
								{t('searchBy')}
							</Label>
							<div className='relative'>
								<Input
									id='search'
									value={nameSearch}
									onChange={e => setNameSearch(e.target.value)}
									placeholder={t('searchBy') + '...'}
									className='pl-4 pr-12 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 transition-all duration-200 hover:border-gray-300 dark:hover:border-gray-500'
								/>
								<Search className='absolute top-3 right-4 w-5 h-5 text-gray-400 dark:text-gray-500' />
							</div>
						</div>

						{/* Categories Section */}
						<div className='space-y-3'>
							<Label
								htmlFor='categories'
								className='flex items-center gap-2 text-base font-semibold text-gray-700 dark:text-gray-300 cursor-pointer'
							>
								<Grid3X3 className='w-4 h-4 text-purple-600 dark:text-purple-400' />
								{t('selectCategory')}
							</Label>
							<div className='bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-xl p-4 max-h-48 overflow-y-auto hover:shadow-md transition-all duration-200'>
								<div className='space-y-3'>
									{data?.map((category: ICategory, index: number) => (
										<div
											key={category?.id}
											className='flex items-center justify-between p-3 rounded-lg hover:bg-white/60 dark:hover:bg-gray-600/40 transition-all duration-200 group'
										>
											<Label
												className='cursor-pointer text-gray-700 dark:text-gray-300 font-medium flex-1 group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors'
												htmlFor={`label-${index}`}
											>
												{category?.name}
											</Label>
											<Checkbox
												onClick={() => setYearsOf(category?.name)}
												id={`label-${index}`}
												className='cursor-pointer border-purple-400 dark:border-purple-500 w-5 h-5 data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600 hover:border-purple-500 dark:hover:border-purple-400 transition-colors'
											/>
										</div>
									))}
								</div>
							</div>
						</div>

						{/* Filters Section */}
						<div className='space-y-3'>
							<Label
								htmlFor='filters'
								className='flex items-center gap-2 text-base font-semibold text-gray-700 dark:text-gray-300 cursor-pointer'
							>
								<Sparkles className='w-4 h-4 text-orange-600 dark:text-orange-400' />
								{t('filterBy')}
							</Label>
							<div className='bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-gray-800 dark:to-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-xl p-1 hover:shadow-md transition-all duration-200'>
								<Select value={filter} onValueChange={setFilter}>
									<SelectTrigger className='border-none bg-transparent text-orange-600 dark:text-orange-400 font-semibold hover:bg-white/60 dark:hover:bg-gray-600/40 transition-colors w-full'>
										<SelectValue placeholder={t('selectFilters')} />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value='default'>
											{t('selectFilters')}
										</SelectItem>
										{filtersServices?.map(filter => (
											<SelectItem value={filter?.filter} key={filter?.id}>
												{filter?.name}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>
						</div>

						{/* Reset Button */}
						<Button
							onClick={handleReset}
							variant='outline'
							className='w-full py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 hover:bg-red-50 dark:hover:bg-red-900/20 hover:border-red-300 dark:hover:border-red-600 text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 font-semibold transition-all duration-200 group bg-transparent'
						>
							<RotateCcw className='w-4 h-4 mr-2 group-hover:rotate-180 transition-transform duration-300' />
							{t('reset')}
						</Button>
					</div>
				</MotionDivLeftandRight>
			)}
		</>
	)
}
