import { InputListLoginProps } from '@/entities/registration/model/types'
import { Input } from '@/shared/ui/input'
import { ShineBorder } from '@/shared/ui/magicui/shine-border'
import {
	MotionDivListChildren,
	MotionDivListContainer,
} from '@/shared/ui/motion-componets'
import { LockKeyholeIcon, LockKeyholeOpen, UserCircle } from 'lucide-react'
import React from 'react'

export default function InputListLogin({
	register,
	errors,
	lock,
	setLock,
	t,
}: InputListLoginProps) {
	return (
		<MotionDivListContainer className='w-full flex flex-col gap-[15px] items-center m-auto text-white'>
			<MotionDivListChildren
				position={-40}
				className='w-full relative focus-within:text-primary'
			>
				<Input
					{...register('username', {
						required: t('userNameError'),
						minLength: { value: 3, message: t('userNameMinLengthError') },
					})}
					placeholder={t('userNamePlaceholder')}
					className='border-white rounded-2xl lg:placeholder:font-bold text-white text-2xl'
				/>
				<UserCircle size={20} className='absolute right-4 top-2.5' />
				<ShineBorder
					className={`rounded-2xl text-primary ${
						errors?.username ? 'bg-red-500' : 'bg-blue-200'
					}`}
				/>
				{errors?.username && (
					<p className='text-red-500 absolute -top-5'>
						{errors?.username.message?.toString()}
					</p>
				)}
			</MotionDivListChildren>
			<MotionDivListChildren
				position={-40}
				className='w-full relative focus-within:text-primary'
			>
				<Input
					{...register('password', {
						required: t('passwordError'),
						minLength: { value: 4, message: t('passwordMinLengthError') },
						maxLength: { value: 15, message: t('passwordMaxLengthError') },
					})}
					type={lock ? 'text' : 'password'}
					placeholder={t('passwordPlaceholder')}
					className='border-white rounded-2xl lg:placeholder:font-bold text-white text-2xl'
					autoComplete="current-password"
				/>
				{lock ? (
					<LockKeyholeOpen
						onClick={() => setLock(!lock)}
						size={20}
						className='absolute cursor-pointer right-4 top-2'
					/>
				) : (
					<LockKeyholeIcon
						onClick={() => setLock(!lock)}
						size={20}
						className='absolute cursor-pointer right-4 top-2'
					/>
				)}
				<ShineBorder
					className={`rounded-2xl text-primary ${
						errors?.password ? 'bg-red-500' : 'bg-blue-200'
					}`}
				/>
				{errors?.password && (
					<p className='text-red-500 absolute -top-5'>
						{errors?.password.message?.toString()}
					</p>
				)}
			</MotionDivListChildren>
		</MotionDivListContainer>
	)
}
