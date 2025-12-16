'use client'

/* eslint-disable @next/next/no-img-element */
import { Badge } from '@/shared/ui/badge'
import { Button } from '@/shared/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/shared/ui/card'
import { Separator } from '@/shared/ui/separator'
import {
	Clock,
	DollarSign,
	User,
	Calendar,
	Trash2,
	Edit2,
	Star,
	CheckCircle,
	XCircle,
} from 'lucide-react'
import type { IServices } from '../model/types'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteServices } from '../api/services-api'
import toast from 'react-hot-toast'
import { formatDate, formatDuration } from '../model/configs'
import ButtonCheck from '@/shared/ui/button-check'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'

export default function ServiceCard({
	serviceData,
	is_client,
	setSelectEdit,
	setEditOpen,
}: {
	serviceData: IServices
	is_client: boolean
	setSelectEdit?: (selectEdit: IServices) => void
	setEditOpen?: (editOpen: boolean) => void
}) {
	const t = useTranslations('ServiceCard')
	const queryClient = useQueryClient()

	const DeleteServicesMutation = useMutation({
		mutationFn: deleteServices,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['services'] })
		},
	})

	const deleteServicesById = (id: number) => {
		DeleteServicesMutation.mutate(id)
		toast.success(t('toastDelete'))
	}

	return (
		<div className='w-full max-w-md mx-auto'>
			<Card className='group relative overflow-hidden bg-gradient-to-br from-white via-gray-50 to-blue-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900/20 border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 backdrop-blur-sm'>
				{/* Decorative gradient overlay */}
				<div className='absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 dark:from-blue-400/10 dark:to-purple-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500' />

				<CardHeader className='relative pb-4 space-y-4'>
					{/* Image Section */}
					<div className='relative overflow-hidden rounded-2xl'>
						{serviceData.image ? (
							<div className='relative'>
								<img
									src={`${serviceData.image}`}
									alt='service'
									className='w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110'
								/>
								<div className='absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent' />
							</div>
						) : (
							<div className='w-full h-48 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-2xl flex items-center justify-center'>
								<div className='text-gray-400 dark:text-gray-500'>
									<Star className='w-12 h-12' />
								</div>
							</div>
						)}

						{/* Availability Badge Overlay */}
						<div className='absolute top-3 right-3'>
							<Badge
								variant={serviceData.is_available ? 'default' : 'secondary'}
								className={`${
									serviceData.is_available
										? 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-lg'
										: 'bg-gradient-to-r from-gray-400 to-gray-500 text-white'
								} px-3 py-1 rounded-full font-semibold text-xs backdrop-blur-sm border-0 shadow-lg`}
							>
								{serviceData.is_available ? (
									<CheckCircle className='w-3 h-3 mr-1' />
								) : (
									<XCircle className='w-3 h-3 mr-1' />
								)}
								{serviceData.is_available ? t('available') : t('unavailable')}
							</Badge>
						</div>
					</div>

					{/* Title */}
					<div className='text-center space-y-2'>
						<h1 className='text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent leading-tight'>
							{serviceData?.title?.length >= 15
								? serviceData?.title?.slice(0, 15) + '...'
								: serviceData?.title}
						</h1>
					</div>
				</CardHeader>

				<CardContent className='relative space-y-6'>
					{/* Service Details Grid */}
					<div className='grid grid-cols-2 gap-4'>
						<div className='bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl p-3 border border-blue-100 dark:border-blue-800/30'>
							<div className='flex items-center gap-2'>
								<div className='p-1.5 bg-blue-500 rounded-lg'>
									<Clock className='h-3 w-3 text-white' />
								</div>
								<div className='text-sm'>
									<p className='font-semibold text-blue-700 dark:text-blue-300'>
										{formatDuration(serviceData.duration)}
									</p>
									<p className='text-blue-600/70 dark:text-blue-400/70 text-xs'>
										{t('duration')}
									</p>
								</div>
							</div>
						</div>

						<div className='bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-3 border border-purple-100 dark:border-purple-800/30'>
							<div className='flex items-center gap-2'>
								<div className='p-1.5 bg-purple-500 rounded-lg'>
									<User className='h-3 w-3 text-white' />
								</div>
								<div className='text-sm'>
									<p className='font-semibold text-purple-700 dark:text-purple-300'>
										Pro #{serviceData.professional}
									</p>
									<p className='text-purple-600/70 dark:text-purple-400/70 text-xs'>
										{t('professional')}
									</p>
								</div>
							</div>
						</div>
					</div>

					<Separator className='bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-700 to-transparent' />

					{/* Pricing Section */}
					<div className='space-y-3'>
						<div className='flex items-center gap-2'>
							<div className='p-1.5 bg-green-500 rounded-lg'>
								<DollarSign className='h-4 w-4 text-white' />
							</div>
							<span className='font-semibold text-green-700 dark:text-green-300'>
								{t('pricing')}
							</span>
						</div>

						<div className='bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-green-900/20 dark:via-emerald-900/20 dark:to-teal-900/20 rounded-xl p-4 border border-green-100 dark:border-green-800/30 space-y-3'>
							<div className='flex justify-between items-center'>
								<span className='text-sm font-medium text-green-700/80 dark:text-green-300/80'>
									{t('fixed')}
								</span>
								<div className='flex items-center gap-1'>
									<span className='font-bold text-2xl bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-400 dark:to-emerald-400 bg-clip-text text-transparent'>
										{serviceData.fixed_price}
									</span>
									<span className='text-sm font-medium text-green-600 dark:text-green-400'>
										{t('currency')}
									</span>
								</div>
							</div>

							<div className='flex justify-between items-center text-sm pt-2 border-t border-green-200/50 dark:border-green-700/50'>
								<span className='text-green-600/70 dark:text-green-400/70'>
									{t('range')}
								</span>
								<span className='font-semibold text-green-700 dark:text-green-300'>
									{serviceData.min_price} - {serviceData.max_price}
								</span>
							</div>
						</div>
					</div>

					{/* Date Section */}
					<div className='flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800/50 rounded-lg p-2'>
						<Calendar className='h-4 w-4' />
						<span className='font-medium'>
							{formatDate(serviceData.created_at)}
						</span>
					</div>
				</CardContent>

				<CardFooter className='relative pt-6'>
					{is_client ? (
						<div className='flex gap-3 w-full'>
							<Link className='flex-1' href={`/services/${serviceData?.id}`}>
								<Button
									className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
										serviceData.is_available
											? 'bg-gradient-to-r from-blue-500 to-blue-500  text-white shadow-lg hover:shadow-xl transform hover:scale-105'
											: 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
									}`}
									disabled={!serviceData.is_available}
								>
									{serviceData.is_available ? t('bookNow') : t('unavailable')}
								</Button>
							</Link>
						</div>
					) : (
						<div className='flex gap-2 w-full'>
							<Button
								className={`flex-1 py-3 rounded-xl font-semibold transition-all duration-300 ${
									serviceData.is_available
										? 'bg-gradient-to-r from-blue-500 to-blue-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg hover:shadow-xl'
										: 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
								}`}
								disabled={!serviceData.is_available}
							>
								{serviceData.is_available ? t('bookNow') : t('unavailable')}
							</Button>

							<ButtonCheck service={serviceData} />

							<Button
								onClick={() => {
									if (setSelectEdit) setSelectEdit(serviceData)
									if (setEditOpen) setEditOpen(true)
								}}
								className='bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-xl p-3 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105'
								size='icon'
							>
								<Edit2 className='h-4 w-4' />
							</Button>

							<Button
								onClick={() => deleteServicesById(serviceData?.id)}
								className='bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white rounded-xl p-3 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105'
								size='icon'
							>
								<Trash2 className='h-4 w-4' />
							</Button>
						</div>
					)}
				</CardFooter>
			</Card>
		</div>
	)
}
