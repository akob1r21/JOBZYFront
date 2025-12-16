import { Users } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import Link from 'next/link'
import React from 'react'

export default async function Footer() {
	const t = await getTranslations('footer')
	return (
		<footer className=' py-12'>
			<div className='container mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='grid md:grid-cols-4 grid-cols-2 gap-8'>
					<div className='space-y-4'>
						<div className='flex items-center space-x-2'>
							<div className='h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center'>
								<Users className='h-5 w-5 text-white' />
							</div>
							<span className='text-xl font-bold text-primary'>Jobzy.tj</span>
						</div>
						<p className='text-gray-900 dark:text-white'>{t('description')}</p>
					</div>

					<div>
						<h3 className='font-semibold mb-4'>{t('list1Title')}</h3>
						<ul className='space-y-2 text-gray-900 dark:text-white'>
							<li>
								<Link href='#' className='hover:text-primary transition-colors'>
									{t('list1link1')}
								</Link>
							</li>
							<li>
								<Link href='#' className='hover:text-primary transition-colors'>
									{t('list1link2')}
								</Link>
							</li>
							<li>
								<Link href='#' className='hover:text-primary transition-colors'>
									{t('list1link3')}
								</Link>
							</li>
						</ul>
					</div>

					<div>
						<h3 className='font-semibold mb-4'>{t('list2Title')}</h3>
						<ul className='space-y-2 text-gray-900 dark:text-white'>
							<li>
								<Link href='#' className='hover:text-primary transition-colors'>
									{t('list2link1')}
								</Link>
							</li>
							<li>
								<Link href='#' className='hover:text-primary transition-colors'>
									{t('list2link2')}
								</Link>
							</li>
							<li>
								<Link href='#' className='hover:text-primary transition-colors'>
									{t('list2link3')}
								</Link>
							</li>
						</ul>
					</div>

					<div>
						<h3 className='font-semibold mb-4'>{t('list3Title')}</h3>
						<ul className='space-y-2 text-gray-900 dark:text-white'>
							<li>
								<Link href='#' className='hover:text-primary transition-colors'>
									{t('list3link1')}
								</Link>
							</li>
							<li>
								<Link href='#' className='hover:text-primary transition-colors'>
									{t('list3link2')}
								</Link>
							</li>
							<li>
								<Link href='#' className='hover:text-primary transition-colors'>
									{t('list3link3')}
								</Link>
							</li>
						</ul>
					</div>
				</div>

				<div className='border-t border-gray-800 dark:text-white mt-8 pt-8 text-center text-gray-900'>
					<p>&copy; 2025 Jobzy tj . {t("end")}</p>
				</div>
			</div>
		</footer>
	)
}
