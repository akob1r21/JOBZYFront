import { Link } from '@/i18n/navigation'
import { Button } from '@/shared/ui/button'
import { MotionDivUptoDown } from '@/shared/ui/motion-componets'
import { getTranslations } from 'next-intl/server'
import React from 'react'

export default async function CtaSection() {
	const t = await getTranslations('homePage.services')
	return (
		<section className='py-20 bg-gradient-to-r from-blue-600 to-blue-800'>
			<div className='container mx-auto px-4 sm:px-6 lg:px-8'>
				<MotionDivUptoDown position={20} className='text-center text-white'>
					<h2 className='text-3xl lg:text-4xl font-bold mb-4'>{t('title')}</h2>
					<p className='text-xl opacity-90 max-w-2xl mx-auto'>
						{t('description')}
					</p>
					<p className='text-xl py-[10px] text-red-500 font-bold'>
						{t('description2')}
					</p>
					<div className='flex flex-col sm:flex-row gap-4 justify-center'>
						<Button
							size='lg'
							variant='secondary'
							className='h-12 px-8 text-lg font-semibold'
						>
							{t('btn1')}
						</Button>
						<Link href={"/contact"}>
						<Button
							size='lg'
							variant='outline'
							className='h-12 px-8 text-lg dark:border-white dark:border-2 dark:text-white dark:hover:text-primary font-semibold border-white text-primary hover:bg-white hover:text-blue-600'
						>
							{t('btn2')}
						</Button>
						</Link>
					</div>
				</MotionDivUptoDown>
			</div>
		</section>
	)
}
