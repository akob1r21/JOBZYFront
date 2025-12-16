'use client'

import * as React from 'react'
import { BellDotIcon, BookAIcon, History, User, Users } from 'lucide-react'

import { cn } from '@/lib/utils'
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarRail,
} from '@/shared/ui/sidebar'
import { Link, usePathname } from '@/i18n/navigation'
import LogOutButton from '@/shared/ui/log-out-button'
import ProfessionalProfile from '@/features/professional-profile/ui/professional-profile'
import { useTranslations } from 'next-intl'

interface AdminSidebarProps {
	className?: string
}

export function UserSideBar({ className }: AdminSidebarProps) {
	const t = useTranslations('UserSidebar')
	const pathName = usePathname()
	const [activeItem, setActiveItem] = React.useState(pathName)

	React.useEffect(() => {
		setActiveItem(pathName)
	}, [pathName])

	const menuItems = [
		{
			id: 'Profile',
			label: t('profile'),
			icon: User,
			href: '/profile',
		},
		{
			id: 'bookings',
			label: t('bookings'),
			icon: BookAIcon,
			href: '/bookings',
		},
		{
			id: 'notifications',
			label: t('notifications'),
			icon: BellDotIcon,
			href: '/notifications',
		},
		{
			id: 'payments',
			label: t('payments'),
			icon: History,
			href: '/payments',
		},
	]
	return (
		<Sidebar
			className={cn(
				'backdrop-blur-md bg-background/70 border-r-2 border-border/40',
				className
			)}
		>
			<SidebarHeader className='border-b border-r-2 border-border/40 pb-2'>
				<SidebarMenu>
					<SidebarMenuItem>
						<SidebarMenuButton size='lg' asChild>
							<Link href='#'>
								<div className='flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground'>
									<Users className='size-4' />
								</div>
								<div className='flex flex-col gap-0.5 leading-none'>
									<span className='font-semibold'>{t('panelTitle')}</span>
									<span className='text-xs text-muted-foreground'>
										{t('project')}
									</span>
								</div>
							</Link>
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarHeader>

			<SidebarContent className='py-4'>
				<SidebarMenu>
					{menuItems.map(item => (
						<SidebarMenuItem key={item.id}>
							<SidebarMenuButton
								asChild
								onClick={() => setActiveItem(item.href)}
								isActive={activeItem === item.href}
								className={
									activeItem === item.href ? 'bg-blue-500' : 'bg-background'
								}
							>
								<Link href={item.href}>
									<item.icon className='size-4' />
									<span>{item.label}</span>
								</Link>
							</SidebarMenuButton>
						</SidebarMenuItem>
					))}
				</SidebarMenu>
			</SidebarContent>

			<SidebarFooter className='border-t border-border/40 pt-2'>
				<SidebarMenu>
					<SidebarMenuItem>
						<ProfessionalProfile />
					</SidebarMenuItem>
					<SidebarMenuItem>
						<SidebarMenuButton asChild>
							<LogOutButton />
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarFooter>

			<SidebarRail />
		</Sidebar>
	)
}
