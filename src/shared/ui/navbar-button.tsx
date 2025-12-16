'use client'
import { BellRing, User } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Button } from './button'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'

export default function NavbarButton() {
	const t = useTranslations('navbar')
	const [token, setToken] = useState<null | string>(null)
	useEffect(() => {
		const token = localStorage.getItem('access_token')
		setToken(token)
	}, [])
	return (
		<>
			{token ? (
				<div className='flex gap-[20px] items-center'>
					<Link href='/profile'>
						<Button size={'icon'}>
							<User />
						</Button>
					</Link>
					<Link href='/notifications'>
						<Button size={'icon'}>
							<BellRing />
						</Button>
					</Link>
				</div>
			) : (
				<Link href={'/register'}>
					<Button className=''>{t('btn')}</Button>
				</Link>
			)}
		</>
	)
}
