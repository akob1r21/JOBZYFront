'use client'

import React from 'react'
import { Button } from './button'
import { LogOut } from 'lucide-react'
import axios from 'axios'
import { useRouter } from 'next/navigation'

export default function LogOutButton() {
	const router = useRouter()

	const handleLogOut = async () => {
		try {
			const { data } = await axios.post('/api/logout')
			if (data.logout) {
				router.push('/login') // безопасно уходим
			}
		} catch (error) {
			console.log('Logout error:', error)
			router.push('/login') // даже если ошибка — всё равно редирект
		}
	}

	return (
		<Button
			onClick={handleLogOut}
			variant='ghost'
			className='w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50/30'
		>
			<LogOut className='size-4 mr-2' />
			<span>Log Out</span>
		</Button>
	)
}
