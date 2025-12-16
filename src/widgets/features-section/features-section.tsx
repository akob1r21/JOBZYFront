import {
	MotionDivListChildren,
	MotionDivListContainer,
	MotionDivUptoDown,
} from '@/shared/ui/motion-componets'
import { Clock, Shield, Star, Users } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import React from 'react'

export default async function FeaturesSection() {
	const t = await getTranslations('homePage.features')
	const features = [
		{
			icon: Shield,
			title: t('card1Title'),
			description: t('card1description'),
		},
		{
			icon: Star,
			title: t('card2Title'),
			description: t('card2description'),
		},
		{
			icon: Clock,
			title: t('card3Title'),
			description: t('card3description'),
		},
		{
			icon: Users,
			title: t('card4Title'),
			description: t('card4description'),
		},
	]
	return (
		<section className='py-20'>
			<div className='container mx-auto px-4 sm:px-6 lg:px-8'>
				<MotionDivUptoDown position={20} className='text-center mb-16'>
					<h2 className='text-3xl lg:text-4xl font-bold text-gray-900 mb-4 dark:text-white'>
						{t('title')}
					</h2>
					<p className='text-xl text-gray-600 max-w-2xl mx-auto'>
						{t('description')}
					</p>
				</MotionDivUptoDown>

				<MotionDivListContainer className='grid md:grid-cols-2 lg:grid-cols-4 gap-8'>
					{features.map(feature => (
						<MotionDivListChildren
							key={feature.title}
							className='text-center group'
						>
							<div className='w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg'>
								<feature.icon className='h-8 w-8 text-white' />
							</div>
							<h3 className='text-xl font-semibold text-gray-900 mb-3 dark:text-white'>
								{feature.title}
							</h3>
							<p className='text-gray-600 leading-relaxed'>
								{feature.description}
							</p>
						</MotionDivListChildren>
					))}
				</MotionDivListContainer>
			</div>
		</section>
	)
}
