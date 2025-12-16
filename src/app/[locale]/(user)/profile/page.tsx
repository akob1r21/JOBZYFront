'use client'

import { getMyProfileQueryOptions } from '@/features/professional-profile/api/profile-professional-api'
import { useQuery } from '@tanstack/react-query'
import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'
import { Separator } from '@/shared/ui/separator'
import { Phone, User, Edit, Briefcase } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import AvatarProfile from '@/features/professional-profile/ui/avatar-profile'
import EditUserProfileModal from './profile-edit-modal'
import { useTranslations } from 'next-intl'

export default function ProfileUserPage() {
	const t = useTranslations('ProfilePage')
	const [open, setOpen] = useState<boolean>(false)
	const {
		data: profile,
		isLoading,
		error,
	} = useQuery(getMyProfileQueryOptions())

	if (isLoading)
		return (
			<div className='flex items-center justify-center h-64'>
				<div className='animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary'></div>
			</div>
		)

	if (error || !profile)
		return (
			<div className='p-6 text-center'>
				<p className='text-red-500'>{t('loadError')}</p>
				<Button
					variant='outline'
					className='mt-4'
					onClick={() => window.location.reload()}
				>
					{t('tryAgain')}
				</Button>
			</div>
		)

	const fullName = `${profile.first_name} ${profile.last_name}`

	return (
		<div className='w-[75vw] mx-auto px-4 py-8 space-y-8'>
			<div className='flex justify-between items-center'>
				<h1 className='text-3xl font-bold text-gray-900 dark:text-white'>
					{t('title')}
				</h1>
				<Button onClick={() => setOpen(true)} variant='outline'>
					<Edit className='w-4 h-4 mr-2' />
					{t('edit')}
				</Button>
			</div>

			<Card className='overflow-hidden shadow-lg'>
				<div className='relative bg-gradient-to-r from-blue-500 to-purple-600 h-32'>
					<div className='absolute w-full'>
						<div className='relative group backdrop-blur-3xl'>
							<AvatarProfile userProfile={profile} />
							<h1 className='text-2xl'>{t('profileImage')}</h1>
						</div>
					</div>
				</div>

				<CardHeader className='pt-20 pb-6'>
					<div className='flex justify-between items-start'>
						<div>
							<CardTitle className='text-2xl font-bold text-gray-900 dark:text-white'>
								{fullName}
							</CardTitle>
						</div>
						<div className='bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full dark:bg-green-900 dark:text-green-300'>
							{t('status')}
						</div>
					</div>
				</CardHeader>

				<Separator />

				<CardContent className='grid grid-cols-1 md:grid-cols-2 gap-6 py-6'>
					<div className='space-y-4'>
						<h3 className='text-lg font-semibold text-gray-900 dark:text-white'>
							{t('contactInfo')}
						</h3>

						<div className='flex items-start gap-4'>
							<div className='p-2 bg-blue-100 rounded-full text-blue-600 dark:bg-blue-900 dark:text-blue-300'>
								<User className='w-5 h-5' />
							</div>
							<div>
								<p className='text-sm text-muted-foreground'>{t('username')}</p>
								<p className='font-medium'>@{profile.username}</p>
							</div>
						</div>

						<div className='flex items-start gap-4'>
							<div className='p-2 bg-green-100 rounded-full text-green-600 dark:bg-green-900 dark:text-green-300'>
								<Phone className='w-5 h-5' />
							</div>
							<div>
								<p className='text-sm text-muted-foreground'>{t('phone')}</p>
								<p className='font-medium'>{profile.phone}</p>
							</div>
						</div>
					</div>

					<div className='space-y-4'>
						<h3 className='text-lg font-semibold text-gray-900 dark:text-white'>
							{t('activity')}
						</h3>

						<div className='flex items-start gap-4'>
							<div className='p-2 bg-gray-100 rounded-full text-gray-600 dark:bg-gray-700 dark:text-gray-300'>
								<Briefcase className='w-5 h-5' />
							</div>
							<div>
								<p className='text-sm text-muted-foreground'>
									{t('registered')}
								</p>
								<p className='font-medium'>{profile?.previous_login}</p>
							</div>
						</div>
					</div>
				</CardContent>

				<div className='bg-gray-50 dark:bg-gray-800 px-6 py-4'>
					<Button
						onClick={() => setOpen(true)}
						variant='outline'
						className='w-full'
					>
						<Edit className='w-4 h-4 mr-2' />
						{t('editProfile')}
					</Button>
				</div>
			</Card>

			<EditUserProfileModal edit={profile} open={open} setOpen={setOpen} />
		</div>
	)
}
