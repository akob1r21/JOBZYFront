import LocaleSwitcher from '@/shared/ui/locale-switcher'
import {
	MotionDivLeftandRight,
	MotionHeaderUptoDown,
} from '@/shared/ui/motion-componets'
import { ThemeSwitcher } from '@/shared/ui/theme-switcher'
import { Users } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import React from 'react'
import MobileDrawer from '../mobile-drawer/mobile-drawer'
import { Link } from '@/i18n/navigation'
import NavbarButton from '@/shared/ui/navbar-button'

export default async function NavbarClient() {
	const t = await getTranslations('navbar')
	return (
		<MotionHeaderUptoDown
			className='sticky top-0 z-50 w-full border-b backdrop-blur-3xl'
			position={-20}
		>
			<nav className='container mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='flex h-16 items-center justify-between'>
					<div className='flex items-center space-x-4 gap-[20px]'>
						<div className='flex items-center space-x-2'>
							<div className='h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center'>
								<Users className='h-5 w-5 text-white' />
							</div>
							<h1 className='text-xl font-bold text-primary'>
								Jobzy<span className='text-primary dark:text-white'>.tj</span>
							</h1>
						</div>

						<ul className='hidden md:flex items-center space-x-8'>
							<li>
								<Link
									className='text-black hover:text-primary dark:hover:text-primary dark:text-white'
									href='/'
								>
									{t('home')}
								</Link>
							</li>
							<li>
								<Link
									className='text-black hover:text-primary dark:hover:text-primary dark:text-white'
									href='/about'
								>
									{t('about')}
								</Link>
							</li>
							<li>
								<Link
									className='text-black hover:text-primary dark:hover:text-primary dark:text-white'
									href='/services'
								>
									{t('services')}
								</Link>
							</li>
							<li>
								<Link
									className='text-black hover:text-primary dark:hover:text-primary dark:text-white'
									href='/contact'
								>
									{t('contact')}
								</Link>
							</li>
							<li>
								<Link
									className='text-black hover:text-primary dark:hover:text-primary dark:text-white'
									href='/professionals'
								>
									{t('professionals')}
								</Link>
							</li>
						</ul>
					</div>
					<MotionDivLeftandRight
						position={10}
						className='lg:flex hidden items-center space-x-4'
					>
						<LocaleSwitcher />
						<ThemeSwitcher />
						<NavbarButton />
					</MotionDivLeftandRight>
					<MotionDivLeftandRight position={10} className='lg:hidden block'>
						<MobileDrawer />
					</MotionDivLeftandRight>
				</div>
			</nav>
		</MotionHeaderUptoDown>
	)
}
