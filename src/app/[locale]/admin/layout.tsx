import { SidebarProvider, SidebarTrigger } from '@/shared/ui/sidebar'
import { AdminSidebar } from '@/widgets/admin-asideBar/asideBar'
import React from 'react'

export default function AdminLayout({
	children,
}: {
	children: React.ReactNode
}) {	
	return <>
	<SidebarProvider>
	<SidebarTrigger className='cursor-pointer p-4 z-50' size={"lg"} />
	<AdminSidebar/>
	<main>
	{children}
	</main>
	</SidebarProvider>
	</>
}
