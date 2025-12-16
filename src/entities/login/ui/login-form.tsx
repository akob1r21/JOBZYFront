'use client'
import { Link } from '@/i18n/navigation'
import { Button } from '@/shared/ui/button'
import { useForm } from 'react-hook-form'
import React, { useEffect, useState } from 'react'
import { IData } from '../model/types'
import InputListLogin from './input-list'
import { useTranslations } from 'next-intl'
import axios from 'axios'

export default function LoginForm() {
	const [lock, setLock] = useState<boolean>(false)
	const [fails,setFails] = useState<boolean>(false)
	const [data, setData] = useState<string | null>(null)
	const [loading,setLoading] = useState<boolean>(false)
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<IData>()

	const submitForm = async (data: IData) => {
		setLoading(true)
		try {
			const { data: token } = await axios.post('/api/login', data)
			setData(token?.access_token)
			console.log('====================================');
			console.log(token);
			console.log('====================================');
		} catch (error) {
			console.error(error);
			if(error) {
				setFails(true)
				setLoading(false)
			}
		} finally {
			setLoading(false)
		}
	}
	const t = useTranslations('signIn')
	useEffect(() => {
		if (data) {
			localStorage.setItem('access_token', data)
			setLoading(false)
			window.location.reload()
		}
	}, [data])
	return (
		<form
			action=''
			onSubmit={handleSubmit(submitForm)}
			className='flex flex-col gap-[20px] items-center w-[90%] m-auto'
		>
			<h1 className='text-center text-xl text-white font-semibold'>
				{t('title')}
			</h1>

			<div className='mr-auto flex flex-col gap-[10px] w-full'>
				<InputListLogin
					lock={lock}
					setLock={setLock}
					register={register}
					errors={errors}
					t={t}
				/>
				<span className='text-white'>
					{t('signUp')}{' '}
					<Link className='text-primary' href={'/register'}>
						{t('signInText')}
					</Link>
				</span>
				<p className='text-red-500'>{fails && t("error")}</p>
				<Button isLoading={loading} type='submit' className='w-full shimmer'>
					{t('btn')}
				</Button>
			</div>
		</form>
	)
}
