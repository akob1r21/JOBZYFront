'use client'
import { Button } from '@/shared/ui/button'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslations } from 'next-intl'
import InputListProfessional from './input-list'
import { IProfessionalRegister } from '../model/types'
import { useMutation } from '@tanstack/react-query'
import { RegisterProfessional } from '../api/register-professional-api'
import { useRouter } from '@/i18n/navigation'
import axios from 'axios'

export default function RegisterProfessionalForm() {
	const router = useRouter()
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<IProfessionalRegister>()
	const [lock, setLock] = useState<boolean>(false)
	const [loading, setLoading] = useState<boolean>(false)
	const PostMutation = useMutation({
		mutationFn: RegisterProfessional,
		onSuccess: () => {
			setLoading(false)
			handleLogOut()
		},
	})
	const submitForm = async (data: IProfessionalRegister) => {
		setLoading(true)
		PostMutation.mutate(data)
	}
	const t = useTranslations('contactPage')
	const handleLogOut = async () => {
		try {
			const { data } = await axios.post('/api/logout')
			if (data.logout) {
				router.push('/login')
			}
		} catch (error) {
			console.log('Logout error:', error)
			router.push('/login')
		}
	}
	return (
		<form
			onSubmit={handleSubmit(submitForm)}
			action=''
			className='flex flex-col gap-[20px] items-center w-[90%] m-auto'
		>
			<h1 className='text-center text-xl dark:text-white font-semibold'>
				{t('formTitle')}
			</h1>
			<div className='mr-auto flex flex-col gap-[10px] w-full'>
				<InputListProfessional
					lock={lock}
					setLock={setLock}
					register={register}
					errors={errors}
					t={t}
				/>
				<Button
					isLoading={loading}
					type='submit'
					className='w-full shimmer my-[20px]'
				>
					{t('btn')}
				</Button>
			</div>
		</form>
	)
}
