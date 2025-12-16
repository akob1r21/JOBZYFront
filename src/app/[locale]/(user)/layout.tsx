import { SidebarProvider, SidebarTrigger } from '@/shared/ui/sidebar'
import { UserSideBar } from '@/widgets/user-asidebar/user-asidebar'
import React from 'react'

export default function UserLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<>
			<SidebarProvider>
				<SidebarTrigger className='cursor-pointer fixed p-4 z-50' size={'lg'} />
				<UserSideBar />
				<main>{children}</main>
			</SidebarProvider>
		</>
	)
}
