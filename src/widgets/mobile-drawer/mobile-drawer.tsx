'use client'
import { Link } from '@/i18n/navigation'
import LocaleSwitcher from '@/shared/ui/locale-switcher'
import NavbarButton from '@/shared/ui/navbar-button'
import {
	Sheet,
	SheetContent,
	SheetFooter,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from '@/shared/ui/sheet'
import { ThemeSwitcher } from '@/shared/ui/theme-switcher'
import { Menu } from 'lucide-react'
import { useTranslations } from 'next-intl'
import React, { useState } from 'react'

export default function MobileDrawer() {
	const t = useTranslations('navbar')
	const [openDrawer, setOpenDrawer] = useState<boolean>(false)
	return (
		<Sheet open={openDrawer} onOpenChange={setOpenDrawer}>
			<SheetTrigger asChild>
				<Menu size={20} className='text-primary' />
			</SheetTrigger>
			<SheetContent>
				<SheetHeader>
					<SheetTitle>Jobzy.tj</SheetTitle>
				</SheetHeader>
				<ul className='flex gap-[30px] flex-col items-center'>
					<li>
						<Link onClick={() => setOpenDrawer(false)} href={'/'}>
							{t('home')}
						</Link>
					</li>
					<li>
						<Link onClick={() => setOpenDrawer(false)} href={'/about'}>
							{t('about')}
						</Link>
					</li>
					<li>
						<Link onClick={() => setOpenDrawer(false)} href={'/services'}>
							{t('services')}
						</Link>
					</li>
					<li>
						<Link onClick={() => setOpenDrawer(false)} href={'/contact'}>
							{t('contact')}
						</Link>
					</li>
					<li>
						<Link onClick={() => setOpenDrawer(false)} href={'/professionals'}>
							{t('professionals')}
						</Link>
					</li>
					<NavbarButton />
					<ThemeSwitcher />
					<LocaleSwitcher />
				</ul>
				<SheetFooter className='border-t-[2px]'>
					<p className='text-center text-xl'>&copy; 2025 Jobzy tj</p>
				</SheetFooter>
			</SheetContent>
		</Sheet>
	)
}
