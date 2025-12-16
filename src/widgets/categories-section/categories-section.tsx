import { Badge } from '@/shared/ui/badge'
import { Card, CardContent } from '@/shared/ui/card'
import {
	MotionDivListChildren,
	MotionDivListContainer,
	MotionDivUptoDown,
} from '@/shared/ui/motion-componets'
import {
	Car,
	GraduationCap,
	Home,
	Paintbrush,
	Stethoscope,
	Wrench,
} from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import React from 'react'
const categories = [
	{
		icon: Wrench,
		name: 'Сантехники',
		count: '1,200+',
		color: 'bg-blue-100 text-blue-600',
	},
	{
		icon: Stethoscope,
		name: 'Врачи',
		count: '800+',
		color: 'bg-green-100 text-green-600',
	},
	{
		icon: GraduationCap,
		name: 'Учителя',
		count: '2,100+',
		color: 'bg-purple-100 text-purple-600',
	},
	{
		icon: Paintbrush,
		name: 'Дизайнеры',
		count: '650+',
		color: 'bg-pink-100 text-pink-600',
	},
	{
		icon: Car,
		name: 'Автомеханики',
		count: '900+',
		color: 'bg-orange-100 text-orange-600',
	},
	{
		icon: Home,
		name: 'Строители',
		count: '1,500+',
		color: 'bg-yellow-100 text-yellow-600',
	},
]

export default async function CategoriesSection() {
	const t = await getTranslations('homePage.categories')
	return (
		<section className='py-10'>
			<div className='container mx-auto px-4 sm:px-6 lg:px-8'>
				<MotionDivUptoDown position={20} className='text-center mb-16'>
					<h2 className='text-3xl lg:text-4xl font-bold text-gray-900 mb-4 dark:text-white'>
						{t('title')}
					</h2>
					<p className='text-xl text-gray-600 max-w-2xl mx-auto'>
						{t('description')}
					</p>
				</MotionDivUptoDown>

				<MotionDivListContainer className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6'>
					{categories.map(category => (
						<MotionDivListChildren
							key={category.name}
							className='group cursor-pointer'
						>
							<Card className='h-full border-2 border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300'>
								<CardContent className='p-6 text-center'>
									<div
										className={`w-16 h-16 rounded-full ${category.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
									>
										<category.icon className='h-8 w-8' />
									</div>
									<h3 className='font-semibold text-gray-900 mb-2 dark:text-white'>
										{category.name}
									</h3>
									<Badge variant={'secondary'} className='text-xs'>
										{category.count}
									</Badge>
								</CardContent>
							</Card>
						</MotionDivListChildren>
					))}
				</MotionDivListContainer>
			</div>
		</section>
	)
}
