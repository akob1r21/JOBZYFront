import { DecoderUser } from '@/entities/login/model/types'
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar'
import LocaleSwitcher from '@/shared/ui/locale-switcher'
import { SidebarMenuButton } from '@/shared/ui/sidebar'
import { ThemeSwitcher } from '@/shared/ui/theme-switcher'
import { jwtDecode } from 'jwt-decode'
import React, { useEffect, useState } from 'react'

export default function ProfessionalProfile() {
	const [data, setData] = useState<null | DecoderUser>(null)
	useEffect(() => {
		const token = localStorage.getItem('access_token')
		if (token) {
			const decode : DecoderUser = jwtDecode<DecoderUser>(token)
			setData(decode)
		}
	}, [])
	return (
		<SidebarMenuButton asChild className='py-[10px]'>
			<div className='flex items-center'>
				<Avatar className='h-6 w-6 mr-2'>
					<AvatarImage src='/placeholder.svg?height=32&width=32' alt='User' />
					<AvatarFallback>{data?.username?.charAt(0).toUpperCase()}</AvatarFallback>
				</Avatar>
				<div className='flex gap-[30px] items-center'>
					<div className='flex flex-col gap-0.5 leading-none'>
						<span className='font-medium'>{data?.username}</span>
						<span className='text-xs text-muted-foreground'>{data?.is_professional ? "Professional" : data?.is_admin ? "Admin" : "User"}</span>
					</div>
					<div className='flex items-center'>
						<LocaleSwitcher />
						<ThemeSwitcher />
					</div>
				</div>
			</div>
		</SidebarMenuButton>
	)
}
