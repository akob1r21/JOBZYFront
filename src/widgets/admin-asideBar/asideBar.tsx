'use client'

import * as React from 'react'
import {
	BookAIcon,
	LayoutDashboard,
	Users,
} from 'lucide-react'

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
import { useTranslations } from 'next-intl'
import ProfessionalProfile from '@/features/professional-profile/ui/professional-profile'

interface AdminSidebarProps {
	className?: string
}

export function AdminSidebar({ className }: AdminSidebarProps) {
	const pathName = usePathname()
	const [activeItem, setActiveItem] = React.useState(pathName)
	const t = useTranslations('AdminSidebar')

	const menuItems = [
		{
			id: 'dashboard',
			label: t('dashboard'),
			icon: LayoutDashboard,
			href: '/admin/',
		},
		{
			id: 'categories',
			label: t('categories'),
			icon: BookAIcon,
			href: '/admin/categories',
		},
	]

	return (
		<Sidebar
			className={cn(
				'backdrop-blur-md bg-background/70 border-r-2 border-r-foreground shadow-md border-2',
				className
			)}
		>
			<SidebarHeader className='border-b border-r-2 border-border/40 pb-2'>
				<SidebarMenu>
					<SidebarMenuItem>
						<SidebarMenuButton size='lg' asChild>
							<Link href='/admin'>
								<div className='flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground'>
									<Users className='size-4' />
								</div>
								<div className='flex flex-col gap-0.5 leading-none'>
									<span className='font-semibold'>{t('panel')}</span>
									<span className='text-xs text-muted-foreground'>
										Jobzy tj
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
								isActive={activeItem === item.href}
								onClick={() => setActiveItem(item.id)}
								className={
									activeItem === item.id ? 'bg-blue-500' : 'bg-background'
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
						<SidebarMenuButton asChild className='py-[10px]'>
							<ProfessionalProfile />
						</SidebarMenuButton>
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
