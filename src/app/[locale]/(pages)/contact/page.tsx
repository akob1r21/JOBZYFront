import RegisterProfessionalForm from '@/entities/register-professional/ui/register-professional'
import {
	MotionDivLeftandRight,
	MotionDivUptoDown,
} from '@/shared/ui/motion-componets'
import HeroSectionContact from '@/widgets/hero-section-contact/hero-section'
import { getTranslations } from 'next-intl/server'
import React from 'react'

export default async function ContactPage() {
	const t = await getTranslations('contactPage')
	return (
		<section className='max-w-[1440px] m-auto'>
			<HeroSectionContact t={t} />
			<MotionDivUptoDown
				position={-40}
				className='w-[90%] m-auto flex justify-between items-center flex-col lg:flex-row'
			>
				<MotionDivLeftandRight
					position={-40}
					className='lg:w-[600px] w-[90%] lg:m-0 m-auto'
				>
					<h2 className='text-4xl font-bold mb-4'>
						{t('aboutTitle')}
						<span className='text-primary font-bold'> Jobzy.tj</span>
					</h2>
					<p className='dark:text-white text-gray-700 mb-2'>
						{t('aboutDescription1')}
					</p>
					<p className='dark:text-white text-gray-700 mb-2'>
						{t('aboutDescription2')}
					</p>
					<p className='dark:text-white text-gray-700'>
						{t('aboutDescription3')}
					</p>
					<p className='dark:text-white text-gray-700 font-bold py-[20px] text-2xl underline'>
						{t('aboutDescription4')}
					</p>
				</MotionDivLeftandRight>
				<MotionDivLeftandRight
					position={40}
					className='lg:w-[500px] w-[95%] dark:border-primary shadow-2xl dark:shadow-primary border-2 p-2 py-5 rounded-sm mt-[50px]'
				>
					<RegisterProfessionalForm />
				</MotionDivLeftandRight>
			</MotionDivUptoDown>
		</section>
	)
}
