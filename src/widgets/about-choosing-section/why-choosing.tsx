import { MotionAsideUpandDown, MotionTextP } from '@/shared/ui/motion-componets'
import { getTranslations } from 'next-intl/server'
import Image from 'next/image'
import React from 'react'
import img from "@/assets/7fb9fefd-4e03-44e0-bd89-8bd82d4ea205 (2).png"
type TranslatorType = Awaited<ReturnType<typeof getTranslations>>
type Props = {
	t: TranslatorType
}
export default function FeaturesAbout({ t }: Props) {
	return (
		<section className='flex justify-between flex-col-reverse lg:flex-row py-[20px] mt-[50px]'>
			<MotionAsideUpandDown position={60} className='lg:w-[500px]'>
				<h2 className='text-4xl text-primary py-[10px] font-bold'>{t("featuresSection.title")}</h2>
				<MotionTextP position={-50} className='text-xl font-semibold'>{t("featuresSection.description")}</MotionTextP>
			</MotionAsideUpandDown>
			<MotionAsideUpandDown className='lg:w-[600px] shadow-2xl dark:shadow-primary' position={-60}>
				<Image src={img} alt='Image Jobzy logo'/>
			</MotionAsideUpandDown>
		</section>
	)
}
