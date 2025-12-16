import { Input } from '@/shared/ui/input'
import { ShineBorder } from '@/shared/ui/magicui/shine-border'
import {
	MotionDivListChildren,
	MotionDivListContainer,
} from '@/shared/ui/motion-componets'
import { Calendar, Clock, File, MapPin } from 'lucide-react'
import React from 'react'
import { InputListRegisterProps, years } from '../model/types'
import { Textarea } from '@/shared/ui/textarea'

export default function InputListProfessional({
	register,
	errors,
	t,
}: InputListRegisterProps) {
	return (
		<MotionDivListContainer className='w-full flex flex-col gap-[15px] items-center m-auto'>
			<MotionDivListChildren
				position={-40}
				className='w-full relative focus-within:text-primary'
			>
				<Input
					{...register('hourly_rate', {
						required: t('inp1Required'),
					})}
					placeholder={t('inp1')}
					className='border-white rounded-md lg:placeholder:font-bold dark:text-white text-2xl'
				/>
				<Clock size={20} className='absolute right-4 top-2' />
				<ShineBorder
					className={`rounded-md text-primary ${
						errors?.hourly_rate ? 'bg-red-500' : 'dark:bg-white bg-black'
					}`}
				/>
				{errors?.hourly_rate && (
					<p className='text-red-500 absolute -top-5'>
						{errors?.hourly_rate.message?.toString()}
					</p>
				)}
			</MotionDivListChildren>
			<MotionDivListChildren
				position={-40}
				className='w-full relative focus-within:text-primary'
			>
				<select
					id=''
					{...register('years_of_experience', {
						required: t('inp2Required'),
					})}
					className='p-2 outline-none dark:bg-background text-primary'
				>
					<option value=''>{t('inp2')}</option>
					{years?.map(year => (
						<option value={year?.id} key={year?.id}>
							{year.year}
						</option>
					))}
				</select>
				<Calendar size={20} className='absolute right-4 top-2' />
				<ShineBorder
					className={`rounded-md text-primary ${
						errors?.years_of_experience
							? 'bg-red-500'
							: 'dark:bg-white bg-black'
					}`}
				/>
				{errors?.years_of_experience && (
					<p className='text-red-500 absolute -top-5'>
						{errors?.years_of_experience.message?.toString()}
					</p>
				)}
			</MotionDivListChildren>
			<MotionDivListChildren
				position={-40}
				className='w-full relative focus-within:text-primary'
			>
				<Input
					{...register('address', {
						required: t('inp3Required'),
					})}
					placeholder={t('inp3')}
					className='border-white rounded-md lg:placeholder:font-bold dark:text-white text-2xl'
				/>
				<MapPin size={20} className='absolute right-4 top-2' />
				<ShineBorder
					className={`rounded-md text-primary ${
						errors?.address ? 'bg-red-500' : 'dark:bg-white bg-black'
					}`}
				/>
				{errors?.address && (
					<p className='text-red-500 absolute -top-5'>
						{errors?.address.message?.toString()}
					</p>
				)}
			</MotionDivListChildren>
			<MotionDivListChildren
				position={-40}
				className='w-full relative focus-within:text-primary'
			>
				<Textarea
					{...register('bio', {
						required: t('inp4Required'),
					})}
					placeholder={t('inp4')}
					className='border-white h-[150px] lg:placeholder:font-bold dark:text-white text-2xl'
				/>
				<File size={20} className='absolute right-4 top-2.5' />
				<ShineBorder
					className={`rounded-md text-primary ${
						errors?.bio ? 'bg-red-500' : 'dark:bg-white bg-black'
					}`}
				/>
				{errors?.bio && (
					<p className='text-red-500 absolute -top-5'>
						{errors?.bio.message?.toString()}
					</p>
				)}
			</MotionDivListChildren>
		</MotionDivListContainer>
	)
}
