/* eslint-disable @next/next/no-img-element */
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import {
	MotionDivLeftandRight,
	MotionDivUptoDown,
	MotionTextH1,
	MotionTextP,
} from '@/shared/ui/motion-componets'
import { CheckCircle, ChevronRight, Search } from 'lucide-react'
// import Image from 'next/image'
import React from 'react'
// import Logo from '@/assets/de572158-c006-4c00-ab39-c6b395dd238f.png'
import { getTranslations } from 'next-intl/server'

export default async function HeroSection() {
	const t = await getTranslations("homePage.heroSection")
	return (
		<section className='relative py-20 lg:py-32'>
			<div className='container mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='grid lg:grid-cols-2 gap-12 items-center'>
					<MotionDivLeftandRight position={-20} className='space-y-8'>
						<div className='space-y-4'>
							<MotionTextH1
								position={20}
								className='text-4xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight'
							>
								{t("title1")} {' '}
								<p className='text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800'>
								{t("title2")}
								</p>{' '}
								{t("title3")}
							</MotionTextH1>
							<MotionTextP
								position={20}
								className='text-xl text-gray-600 dark:text-gray-300 leading-relaxed'
							>
								{t("description")}
							</MotionTextP>
						</div>

						<MotionDivUptoDown
							position={20}
							className='flex flex-col sm:flex-row gap-4 max-w-md'
						>
							<div className='relative flex-1'>
								<Search className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5' />
								<Input
									placeholder={t("placeholderInputSearch")}
									className='pl-10 h-12 text-lg border-2 border-gray-200 focus:border-blue-500'
								/>
							</div>
							<Button
								size='lg'
								className='h-12 px-8 bg-blue-600 hover:bg-blue-700 text-lg font-semibold'
							>
								{t("btn")}
								<ChevronRight className='ml-2 h-5 w-5' />
							</Button>
						</MotionDivUptoDown>

						<MotionDivUptoDown
							position={0}
							className='flex items-center space-x-6 text-sm text-gray-600'
						>
							<div className='flex items-center space-x-2'>
								<CheckCircle className='h-5 w-5 text-green-500' />
								<span>{t("check1")}</span>
							</div>
							<div className='flex items-center space-x-2'>
								<CheckCircle className='h-5 w-5 text-green-500' />
								<span>{t("check2")}</span>
							</div>
						</MotionDivUptoDown>
					</MotionDivLeftandRight>
						<MotionDivLeftandRight position={20} className='border-b-2 shadow-2xl'>
							<img src="/favicon.svg" alt="" />
						</MotionDivLeftandRight>
				</div>
			</div>
		</section>
	)
}
