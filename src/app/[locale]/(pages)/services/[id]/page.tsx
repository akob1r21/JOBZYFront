/* eslint-disable @next/next/no-img-element */
'use client'

import { useParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'
import { Badge } from '@/shared/ui/badge'
import { Button } from '@/shared/ui/button'
import { Separator } from '@/shared/ui/separator'
import {
	Clock,
	DollarSign,
	User,
	Calendar,
	CheckCircle,
	XCircle,
} from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { getServicesByIdQueryOptions } from '@/features/services/api/services-api'
import { Image_url } from '@/features/professional-profile/ui/avatar-profile'
import { useState } from 'react'
import ButtonServices from '@/features/services/ui/button-services-detail'
import BookingModal from '@/features/bookings/ui/booking-modal'
import { useTranslations } from 'next-intl'

export default function ServicesDetailPage() {
	const { id } = useParams<{ id: string }>()
	const { data: service } = useQuery(getServicesByIdQueryOptions(Number(id)))
	const [active, setActive] = useState<boolean>(false)
	const t = useTranslations('ServiceDetail')

	const formatDate = (dateString?: string) => {
		if (!dateString) return ''
		return new Date(dateString).toLocaleDateString('ru-RU', {
			year: 'numeric',
			month: 'long',
			day: 'numeric',
		})
	}

	return (
		<div className='flex w-[95%] m-auto flex-col min-h-screen max-w-[1440px]'>
			<div className='flex flex-col lg:flex-row flex-1'>
				<div className='lg:w-[60%] mx-auto border'>
					{service?.image && (
						<img
							src={service.image}
							alt={service.title || t('imageAlt')}
							className='w-full h-[400px] lg:max-h-none object-cover'
						/>
					)}

					<Card className='py-[20px] my-[20px]'>
						<CardHeader>
							<CardTitle>{t('descriptionTitle')}</CardTitle>
						</CardHeader>
						<CardContent>
							<p className='text-gray-700 leading-relaxed'>
								{service?.description || t('noDescription')}
							</p>
						</CardContent>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle>{t('additionalInfo')}</CardTitle>
						</CardHeader>
						<CardContent>
							<div className='grid grid-cols-1 md:grid-cols-3 gap-6 text-center'>
								<div>
									<div className='text-2xl font-bold text-blue-600 mb-2'>
										{service?.duration ? service.duration / 60 : '—'}
									</div>
									<p className='text-sm text-gray-600'>
										{t('hoursToComplete')}
									</p>
								</div>
								<div>
									<div className='text-2xl font-bold text-green-600 mb-2'>
										{service?.fixed_price ?? '—'} {t('currency')}
									</div>
									<p className='text-sm text-gray-600'>{t('fixedPrice')}</p>
								</div>
								<div>
									<div className='text-2xl font-bold text-purple-600 mb-2'>
										#{service?.professional ?? '—'}
									</div>
									<p className='text-sm text-gray-600'>{t('professionalId')}</p>
								</div>
							</div>
						</CardContent>
					</Card>

					{service?.user && (
						<Card>
							<CardContent className='w-full h-[20px] my-[10px] flex gap-[20px] items-center'>
								<img
									src={`${Image_url}${service.user.avatar}`}
									alt={t('userAvatar')}
									className='w-[50px] h-[50px] rounded-full object-cover'
								/>
								<p>{service.user.username}</p>
							</CardContent>
						</Card>
					)}
				</div>

				<div className='lg:w-1/2 p-4 lg:p-6 overflow-y-auto'>
					<div className='max-w-2xl mx-auto space-y-6'>
						<Badge variant='secondary'>
							{service?.category || t('noCategory')}
						</Badge>

						<h1 className='text-2xl font-bold'>
							{service?.title || t('noTitle')}
						</h1>

						<div className='flex items-center gap-2'>
							{service?.is_available ? (
								<Badge
									variant='default'
									className='bg-green-100 text-green-800'
								>
									<CheckCircle className='w-3 h-3 mr-1' /> {t('available')}
								</Badge>
							) : (
								<Badge variant='destructive'>
									<XCircle className='w-3 h-3 mr-1' /> {t('unavailable')}
								</Badge>
							)}
						</div>

						<Card>
							<CardHeader>
								<CardTitle className='flex items-center gap-2'>
									<DollarSign className='w-5 h-5' /> {t('priceTitle')}
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div className='space-y-3'>
									<div className='flex justify-between items-center'>
										<span className='text-sm text-gray-600'>{t('fixed')}:</span>
										<span className='text-2xl font-bold text-green-600'>
											{service?.fixed_price ?? '—'} {t('currency')}
										</span>
									</div>
									<Separator />
									<div className='flex justify-between items-center text-sm'>
										<span className='text-gray-600'>{t('range')}:</span>
										<span>
											{service?.min_price ?? '—'} {t('currency')} -{' '}
											{service?.max_price ?? '—'} {t('currency')}
										</span>
									</div>
								</div>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<CardTitle>{t('details')}</CardTitle>
							</CardHeader>
							<CardContent>
								<div className='space-y-4'>
									<div className='flex items-center gap-3'>
										<Clock className='w-5 h-5 text-gray-500' />
										<div>
											<span className='text-sm text-gray-600'>
												{t('duration')}:
											</span>
											<p className='font-medium'>
												{service?.duration ? service.duration / 60 : '—'}{' '}
												{t('hours')}
											</p>
										</div>
									</div>

									<div className='flex items-center gap-3'>
										<User className='w-5 h-5 text-gray-500' />
										<div>
											<span className='text-sm text-gray-600'>
												{t('professionalId')}:
											</span>
											<p className='font-medium'>
												#{service?.professional ?? '—'}
											</p>
										</div>
									</div>

									<div className='flex items-center gap-3'>
										<Calendar className='w-5 h-5 text-gray-500' />
										<div>
											<span className='text-sm text-gray-600'>
												{t('created')}:
											</span>
											<p className='font-medium'>
												{formatDate(service?.created_at)}
											</p>
										</div>
									</div>
								</div>
							</CardContent>
						</Card>

						<div className='space-y-3'>
							<ButtonServices service={service} />
							{active ? (
								<Card>
									<CardContent>
										<h1 className='text-primary text-2xl font-bold text-center'>
											+992 {service?.user?.phone ?? '—'}
										</h1>
									</CardContent>
								</Card>
							) : (
								<Button
									onClick={() => setActive(true)}
									variant='outline'
									className='w-full bg-transparent'
									size='lg'
								>
									{t('contact')}
								</Button>
							)}
						</div>
					</div>
				</div>
			</div>
			<BookingModal />
		</div>
	)
}
