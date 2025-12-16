import { TranslatorType } from '@/entities/registration/model/types'
import { MotionDivListChildren, MotionDivListContainer, MotionTextH1, MotionTextP } from '@/shared/ui/motion-componets'
import { Facebook, Instagram, Mail, Phone } from 'lucide-react'
import React from 'react'

export default function HeroSectionContact({t} : {t : TranslatorType}) {
  return (
	 <section className='pb-20 pt-10 w-[90%] rounded-xl m-auto bg-gradient-to-r from-primary to-blue-800'>
		<MotionTextH1 className='font-bold text-4xl text-center py-[10px]'>{t("title")}</MotionTextH1>
		<MotionDivListContainer className='flex justify-between flex-col lg:flex-row items-center w-[90%] m-auto'>
			<MotionDivListChildren className='flex flex-col items-center gap-[10px]'>
				<div className='backdrop-blur-3xl rounded-xl h-20 w-20 m-auto border-2 mt-[20px] border-white flex items-center justify-center cursor-pointer'>
					<Phone size={30}/>
				</div>
				<MotionTextP className='text-white font-bold'>Phone</MotionTextP>
				<MotionTextP className='text-white'>+992 900 900 900</MotionTextP>
			</MotionDivListChildren>
			<MotionDivListChildren className='flex flex-col items-center gap-[10px]'>
				<div className='backdrop-blur-3xl rounded-xl h-20 w-20 m-auto border-2 mt-[20px] border-white flex items-center justify-center cursor-pointer'>
					<Mail size={30}/>
				</div>
				<MotionTextP className='text-white font-bold'>Email</MotionTextP>
				<MotionTextP className='text-white'>info@jobzj.tj</MotionTextP>
			</MotionDivListChildren>
			<MotionDivListChildren className='flex flex-col items-center gap-[10px]'>
				<div className='backdrop-blur-3xl rounded-xl h-20 w-20 m-auto border-2 mt-[20px] border-white flex items-center justify-center cursor-pointer'>
					<Instagram size={30}/>
				</div>
				<MotionTextP className='text-white font-bold'>Instagram</MotionTextP>
				<MotionTextP className='text-white'>Jobzy_tj</MotionTextP>
			</MotionDivListChildren>
			<MotionDivListChildren className='flex flex-col items-center gap-[10px]'>
				<div className='backdrop-blur-3xl rounded-xl h-20 w-20 m-auto border-2 mt-[20px] border-white flex items-center justify-center cursor-pointer'>
					<Facebook size={30}/>
				</div>
				<MotionTextP className='text-white font-bold'>Facebook</MotionTextP>
				<MotionTextP className='text-white'>Jobzy_tj_official</MotionTextP>
			</MotionDivListChildren>
		</MotionDivListContainer>
	 </section>
  )
}
