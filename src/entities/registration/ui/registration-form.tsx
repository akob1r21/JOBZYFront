'use client'
import { Link } from '@/i18n/navigation'
import { Button } from '@/shared/ui/button'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { RegisterData } from '../model/types'
import InputList from './inputList'
import { useTranslations } from 'next-intl'
import axios from 'axios'

export default function RegistrationForm() {
	const [token, setToken] = useState(null)
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<RegisterData>()
	const [lock, setLock] = useState<boolean>(false)
	const [loading, setLoading] = useState<boolean>(false)
	const submitForm = async (data: RegisterData) => {
		setLoading(true)
		try {
			const { data: token } = await axios.post('/api/register', data)
			setToken(token?.access)
		} catch (error) {
			console.error(error)
			setLoading(false)
		} finally {
			setLoading(false)
		}
	}
	const t = useTranslations('signUp')
	useEffect(() => {
		if (token) {
			localStorage.setItem('access_token', token)
			setLoading(false)
			window.location.reload()
		}
	}, [token])
	return (
		<form
			onSubmit={handleSubmit(submitForm)}
			action=''
			className='flex flex-col gap-[20px] items-center w-[90%] m-auto'
		>
			<h1 className='text-center text-xl text-white font-semibold'>
				{t('title')}
			</h1>
			<div className='mr-auto flex flex-col gap-[10px] w-full'>
				<InputList
					lock={lock}
					setLock={setLock}
					register={register}
					errors={errors}
					t={t}
				/>
				<span className='text-white'>
					{t('signIn')}{' '}
					<Link className='text-primary' href={'/login'}>
						{t('signInText')}
					</Link>
				</span>
				<Button isLoading={loading} type='submit' className='w-full shimmer'>
					{t('btn')}
				</Button>
			</div>
		</form>
	)
}
