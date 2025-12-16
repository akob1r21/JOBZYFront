import { Input } from '@/shared/ui/input'
import { ShineBorder } from '@/shared/ui/magicui/shine-border'
import {
	MotionDivListChildren,
	MotionDivListContainer,
} from '@/shared/ui/motion-componets'
import {
	LockKeyholeIcon,
	LockKeyholeOpen,
	Phone,
	User,
	UserCircle,
	UserRound,
} from 'lucide-react'
import React from 'react'
import { InputListProps } from '../model/types'

export default function InputList({
	lock,
	setLock,
	register,
	errors,
	t,
}: InputListProps) {
	return (
		<MotionDivListContainer className='w-full flex flex-col gap-[15px] items-center m-auto text-white'>
			<MotionDivListChildren
				position={-40}
				className='w-full relative focus-within:text-primary'
			>
				<Input
					{...register('username', {
						required: t('userNameError'),
						minLength: { value: 6, message: t('userNameMinLengthError') },
					})}
					placeholder={t('userNamePlaceholder')}
					className='border-white rounded-2xl lg:placeholder:font-bold text-white text-2xl'
				/>
				<User size={20} className='absolute right-4 top-2.5' />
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
					{...register('first_name', {
						required: t('firstNameError'),
						minLength: { value: 2, message: t('firstNameMinLengthError') },
					})}
					placeholder={t('firstNamePlaceholder')}
					className='border-white rounded-2xl lg:placeholder:font-bold text-white text-2xl'
				/>
				<UserCircle size={20} className='absolute right-4 top-2' />
				<ShineBorder
					className={`rounded-2xl text-primary ${
						errors?.first_name ? 'bg-red-500' : 'bg-blue-200'
					}`}
				/>
				{errors?.first_name && (
					<p className='text-red-500 absolute -top-5'>
						{errors?.first_name.message?.toString()}
					</p>
				)}
			</MotionDivListChildren>
			<MotionDivListChildren
				position={-40}
				className='w-full relative focus-within:text-primary'
			>
				<Input
					{...register('last_name', {
						required: t('lastNameError'),
						minLength: { value: 2, message: t('lastNameMinLengthError') },
					})}
					placeholder={t('lastNamePlaceholder')}
					className='border-white rounded-2xl lg:placeholder:font-bold text-white text-2xl'
				/>
				<UserRound size={20} className='absolute right-4 top-2' />
				<ShineBorder
					className={`rounded-2xl text-primary ${
						errors?.last_name ? 'bg-red-500' : 'bg-blue-200'
					}`}
				/>
				{errors?.last_name && (
					<p className='text-red-500 absolute -top-5'>
						{errors?.last_name.message?.toString()}
					</p>
				)}
			</MotionDivListChildren>
			<MotionDivListChildren
				position={-40}
				className='w-full relative focus-within:text-primary'
			>
				<Input
					type='number'
					{...register('phone', {
						required: t('phoneNumberError'),
						minLength: { value: 7, message: t('phoneNumberMinLengthError') },
						maxLength: { value: 9, message: t('phoneNumberMaxLengthError') },
					})}
					placeholder={t('phoneNumberPlaceholder')}
					className='border-white rounded-2xl lg:placeholder:font-bold text-white text-2xl'
				/>
				<Phone size={20} className='absolute right-4 top-2' />
				<ShineBorder
					className={`rounded-2xl text-primary ${
						errors?.phone ? 'bg-red-500' : 'bg-blue-200'
					}`}
				/>
				{errors?.phone && (
					<p className='text-red-500 absolute -top-5'>
						{errors?.phone.message?.toString()}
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
						minLength: { value: 9, message: t('passwordMinLengthError') },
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
