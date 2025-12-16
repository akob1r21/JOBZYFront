'use client'

/* eslint-disable @typescript-eslint/no-unused-vars */
import { years } from '@/entities/register-professional/model/types'
import { filters } from '@/shared/configs/info'
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from '@/shared/ui/accordion'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import {
	MotionDivLeftandRight,
	MotionDivUptoDown,
} from '@/shared/ui/motion-componets'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/shared/ui/select'
import {
	filtersAtom,
	isAvailableAtom,
	NameSearchAtom,
	yearsAtom,
} from '@/store/store'
import { useAtom } from 'jotai'
import { Search, Filter, Clock, User, CheckCircle } from 'lucide-react'
import { useTranslations } from 'next-intl'

export default function FilterProfessionalsAsidebar({
	isMobile,
}: {
	isMobile: boolean
}) {
	const t = useTranslations('filtersPro')
	const [nameSearch, setNameSearch] = useAtom(NameSearchAtom)
	const [isAvailable, setIsAvailable] = useAtom(isAvailableAtom)
	const [yearsOf, setYearsOf] = useAtom(yearsAtom)
	const [filter, setFilter] = useAtom(filtersAtom)

	return (
		<>
			{isMobile ? (
				<MotionDivUptoDown
					className='w-[95%] z-50 fixed backdrop-blur-xl bg-white/90 dark:bg-gray-900/90 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-2xl m-auto'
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
										<User className='w-4 h-4 text-blue-600 dark:text-blue-400' />
										{t('searchBy')}
									</Label>
									<div className='relative'>
										<Input
											id='search'
											value={nameSearch}
											onChange={e => setNameSearch(e.target.value)}
											placeholder={t('namePlaceholder')}
											className='pl-4 pr-12 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 transition-colors'
										/>
										<Search className='absolute top-3 right-4 w-5 h-5 text-gray-400 dark:text-gray-500' />
									</div>
								</div>

								{/* Availability Section */}
								<div className='space-y-3'>
									<Label
										htmlFor='available'
										className='flex items-center gap-2 text-base font-medium text-gray-700 dark:text-gray-300 cursor-pointer'
									>
										<CheckCircle className='w-4 h-4 text-green-600 dark:text-green-400' />
										{t('availability')}
									</Label>
									<div className='relative'>
										<div className='bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-xl p-4 flex items-center justify-between transition-colors'>
											<p className='text-gray-700 dark:text-gray-300 font-medium'>
												{isAvailable === ''
													? t('select')
													: isAvailable === 'true'
													? t('available')
													: t('notAvailable')}
											</p>
											<select
												onChange={e => setIsAvailable(e.target.value)}
												id='available'
												className='bg-transparent text-blue-600 dark:text-blue-400 font-medium outline-none cursor-pointer hover:text-blue-700 dark:hover:text-blue-300 transition-colors'
											>
												<option value=''>{t('isAvailable')}</option>
												<option value='true'>{t('yes')}</option>
												<option value='false'>{t('no')}</option>
											</select>
										</div>
									</div>
								</div>

								{/* Experience Section */}
								<div className='space-y-3'>
									<Label
										htmlFor='years'
										className='flex items-center gap-2 text-base font-medium text-gray-700 dark:text-gray-300 cursor-pointer'
									>
										<Clock className='w-4 h-4 text-purple-600 dark:text-purple-400' />
										{t('experience')}
									</Label>
									<div className='relative'>
										<div className='bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-xl p-4 flex items-center justify-between transition-colors'>
											<p className='text-gray-700 dark:text-gray-300 font-medium'>
												{t('experience')}
											</p>
											<select
												value={yearsOf}
												onChange={e => setYearsOf(e.target.value)}
												id='years'
												className='bg-transparent text-purple-600 dark:text-purple-400 font-medium outline-none cursor-pointer hover:text-purple-700 dark:hover:text-purple-300 transition-colors'
											>
												<option value=''>{t('allYears')}</option>
												{years?.map(year => (
													<option value={year?.year} key={year?.id}>
														{year?.year} {t('years')}
													</option>
												))}
											</select>
										</div>
									</div>
								</div>

								{/* Other Filters Section */}
								<div className='space-y-3'>
									<Label
										htmlFor='filters'
										className='flex items-center gap-2 text-base font-medium text-gray-700 dark:text-gray-300 cursor-pointer'
									>
										<Filter className='w-4 h-4 text-orange-600 dark:text-orange-400' />
										{t('otherFilters')}
									</Label>
									<div className='relative'>
										<div className='bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-gray-800 dark:to-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-xl p-4 transition-colors'>
											<select
												onChange={e => setFilter(e.target.value)}
												id='filters'
												className='w-full bg-transparent text-orange-600 dark:text-orange-400 font-medium outline-none cursor-pointer hover:text-orange-700 dark:hover:text-orange-300 transition-colors'
											>
												<option value=''>{t('selectFilters')}</option>
												{filters?.map(filter => (
													<option value={filter?.filter} key={filter?.id}>
														{filter?.name}
													</option>
												))}
											</select>
										</div>
									</div>
								</div>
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
								<User className='w-4 h-4 text-blue-600 dark:text-blue-400' />
								{t('searchBy')}
							</Label>
							<div className='relative'>
								<Input
									id='search'
									value={nameSearch}
									onChange={e => setNameSearch(e.target.value)}
									placeholder={t('namePlaceholder')}
									className='pl-4 pr-12 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 transition-all duration-200 hover:border-gray-300 dark:hover:border-gray-500'
								/>
								<Search className='absolute top-3 right-4 w-5 h-5 text-gray-400 dark:text-gray-500' />
							</div>
						</div>

						{/* Availability Section */}
						<div className='space-y-3'>
							<Label
								htmlFor='available'
								className='flex items-center gap-2 text-base font-semibold text-gray-700 dark:text-gray-300 cursor-pointer'
							>
								<CheckCircle className='w-4 h-4 text-green-600 dark:text-green-400' />
								{t('availability')}
							</Label>
							<div className='bg-gradient-to-r from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-xl p-4 flex items-center justify-between hover:shadow-md transition-all duration-200'>
								<p className='text-gray-700 dark:text-gray-300 font-medium'>
									{isAvailable === ''
										? t('select')
										: isAvailable === 'true'
										? t('available')
										: t('notAvailable')}
								</p>
								<Select onValueChange={setIsAvailable}>
									<SelectTrigger className='bg-transparent text-green-600 dark:text-green-400 font-semibold outline-none cursor-pointer hover:text-green-700 dark:hover:text-green-300 transition-colors'>
										<SelectValue placeholder={t('isAvailable')} />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value='true'>{t('yes')}</SelectItem>
										<SelectItem value='false'>{t('no')}</SelectItem>
									</SelectContent>
								</Select>
							</div>
						</div>

						{/* Experience Section */}
						<div className='space-y-3'>
							<Label
								htmlFor='years'
								className='flex items-center gap-2 text-base font-semibold text-gray-700 dark:text-gray-300 cursor-pointer'
							>
								<Clock className='w-4 h-4 text-purple-600 dark:text-purple-400' />
								{t('experience')}
							</Label>
							<div className='bg-gradient-to-r from-purple-50 to-violet-50 dark:from-gray-800 dark:to-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-xl p-4 flex items-center justify-between hover:shadow-md transition-all duration-200'>
								<p className='text-gray-700 dark:text-gray-300 font-medium'>
									{t('experience')}
								</p>
								<Select value={yearsOf} onValueChange={setYearsOf}>
									<SelectTrigger className='bg-transparent text-purple-600 dark:text-purple-400 font-semibold outline-none cursor-pointer hover:text-purple-700 dark:hover:text-purple-300 transition-colors'>
										<SelectValue placeholder={t('allYears')} />
									</SelectTrigger>
									<SelectContent>
										{years?.map(year => (
											<SelectItem value={String(year?.year)} key={year?.id}>
												{year?.year} {t('years')}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>
						</div>

						{/* Other Filters Section */}
						<div className='space-y-3'>
							<Label
								htmlFor='filters'
								className='flex items-center gap-2 text-base font-semibold text-gray-700 dark:text-gray-300 cursor-pointer'
							>
								<Filter className='w-4 h-4 text-orange-600 dark:text-orange-400' />
								{t('otherFilters')}
							</Label>
							<div className='bg-gradient-to-r from-orange-50 to-amber-50 dark:from-gray-800 dark:to-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-xl p-4 hover:shadow-md transition-all duration-200'>
								<Select onValueChange={setFilter}>
									<SelectTrigger className='w-full bg-transparent text-orange-600 dark:text-orange-400 font-semibold outline-none cursor-pointer hover:text-orange-700 dark:hover:text-orange-300 transition-colors'>
										<SelectValue placeholder={t('selectFilters')} />
									</SelectTrigger>
									<SelectContent>
										{filters?.map(filter => (
											<SelectItem key={filter.id} value={filter.filter}>
												{filter.name}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>
						</div>
					</div>
				</MotionDivLeftandRight>
			)}
		</>
	)
}
