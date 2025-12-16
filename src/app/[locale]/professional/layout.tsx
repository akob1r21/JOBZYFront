'use client'
import { SidebarProvider, SidebarTrigger } from '@/shared/ui/sidebar'
import { ProfessionalSideBar } from '@/widgets/professional-asidebar/professional-asidebar'
import React from 'react'

export default function ProfessionalLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<>
			<SidebarProvider>
				<SidebarTrigger className='cursor-pointer fixed p-4 z-50' size={'lg'} />
				<ProfessionalSideBar />
				<main>{children}</main>
			</SidebarProvider>
		</>
	)
}
