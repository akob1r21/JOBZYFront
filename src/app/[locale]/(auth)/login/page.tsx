import LoginForm from '@/entities/login/ui/login-form'
import LocaleSwitcher from '@/shared/ui/locale-switcher'
import { ShineBorder } from '@/shared/ui/magicui/shine-border'
import { MotionDivUptoDown } from '@/shared/ui/motion-componets'
import { Users } from 'lucide-react'
import React from 'react'

export default function LoginPage() {
	return (
		<>
			<video
				className='absolute inset-0 w-full h-full object-cover z-[-2]'
				autoPlay
				muted
				loop
			>
				<source src='/background.mp4' />
			</video>
			<MotionDivUptoDown
				className='m-auto py-[10px] w-full flex justify-between items-center'
				position={-40}
			>
				<div className='px-[20px]'></div>
				<div className='flex items-center space-x-2'>
					<div className='h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center'>
						<Users className='h-5 w-5 text-white' />
					</div>
					<h1 className='text-xl font-bold text-primary'>
						Jobzy<span className='text-primary dark:text-white'>.tj</span>
					</h1>
				</div>
				<LocaleSwitcher />
			</MotionDivUptoDown>
			<MotionDivUptoDown
				position={40}
				className='lg:w-[480px] w-[95%] h-[400px] pt-[70px] border-white border-[1px] m-auto py-[20px] lg:mt-[20px] mt-[120px] backdrop-blur-2xl rounded-xl bg-white/5'
			>
				<LoginForm />
				<ShineBorder className='bg-primary' />
			</MotionDivUptoDown>
		</>
	)
}
