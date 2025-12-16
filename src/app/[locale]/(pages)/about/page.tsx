import {
	MotionAsideLeftandRight,
	MotionTextH1,
	MotionTextP,
} from '@/shared/ui/motion-componets'
import Image from 'next/image'
import React from 'react'
import img1 from '@/assets/696d2499-229b-4229-9ba7-3dbabd82d259.png'
import { getTranslations } from 'next-intl/server'
import FeaturesAbout from '@/widgets/about-choosing-section/why-choosing'
import WhyChoose from '@/widgets/why-choosing-page/why-choose'

export default async function AboutPage() {
	const t = await getTranslations('aboutPage')
	return (
		<section className='max-w-[1440px] m-auto'>
			<header className='w-[90%] m-auto max-w-[1440px]'>
				<MotionTextH1
					position={40}
					className='text-5xl text-primary text-center font-bold py-[30px]'
				>
					{t('title')}
				</MotionTextH1>
				<section className='flex justify-between flex-col lg:flex-row'>
					<MotionAsideLeftandRight className='' position={-40}>
						<Image
							className='lg:w-[600px] rounded-xl shadow-2xl dark:shadow-primary dark:shadow-xl'
							src={img1}
							alt='Jobzy.tj logo'
						/>
					</MotionAsideLeftandRight>
					<MotionAsideLeftandRight position={40} className='lg:w-[500px]'>
						<h2 className='text-primary text-3xl py-[15px] font-bold'>
							Jobzy -
						</h2>
						<MotionTextP position={20} className='text-xl font-semibold'>
							{t('heroSection.description')}
						</MotionTextP>
					</MotionAsideLeftandRight>
				</section>
			</header>
			<main className='w-[90%] m-auto'>
				<FeaturesAbout t={t} />
				<WhyChoose t={t} />
			</main>
		</section>
	)
}
