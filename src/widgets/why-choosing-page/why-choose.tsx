import {
	MotionAsideLeftandRight,
	MotionDivListChildren,
	MotionDivListContainer,
	MotionTextP,
} from '@/shared/ui/motion-componets'
import { getTranslations } from 'next-intl/server'
import img from '@/assets/de572158-c006-4c00-ab39-c6b395dd238f.png'
import Image from 'next/image'
import React from 'react'
import { CheckCircle2Icon } from 'lucide-react'
type TranslatorType = Awaited<ReturnType<typeof getTranslations>>
type Props = {
	t: TranslatorType
}

export default async function WhyChoose({ t }: Props) {
	const dignity = [
		{
			id: 1,
			text: t("whyChooseSection.text1"),
		},
		{
			id: 2,
			text: t("whyChooseSection.text2"),
		},
		{
			id: 3,
			text: t("whyChooseSection.text3"),
		},
		{
			id: 4,
			text: t("whyChooseSection.text4"),
		},
	]
	return (
		<section className='flex justify-between flex-col lg:flex-row mt-[50px] py-[20px]'>
			<MotionAsideLeftandRight position={-40} className='lg:w-[600px]'>
				<Image
					src={img}
					alt='Logo Jobzy.tj'
					className='shadow-2xl dark:shadow-primary'
				/>
			</MotionAsideLeftandRight>
			<MotionAsideLeftandRight position={-10} className='lg:w-[500px]'>
				<h2 className='text-4xl font-bold py-[20px]'>{t("whyChooseSection.title")}</h2>
				<MotionDivListContainer className='flex flex-col gap-[20px]'>
					{dignity?.map(feature => (
						<MotionDivListChildren
							className='flex gap-[20px] items-center'
							key={feature?.id}
						>
							<CheckCircle2Icon size={30} color='green' />
							<MotionTextP className='text-lg font-semibold'>
								{feature?.text}
							</MotionTextP>
						</MotionDivListChildren>
					))}
				</MotionDivListContainer>
			</MotionAsideLeftandRight>
		</section>
	)
}
