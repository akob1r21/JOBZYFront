'use client'

import {
	Select,
	SelectTrigger,
	SelectValue,
	SelectContent,
	SelectItem,
} from '@/shared/ui/select'
import { usePathname, useRouter } from 'next/navigation'
import { useLocale } from 'next-intl'
import Image from 'next/image'
import { Globe, ChevronDown } from 'lucide-react'

const locales = [
	{ value: 'en', label: 'EN', flag: '/flags/en-flag.jpg', name: 'English' },
	{ value: 'ru', label: 'RU', flag: '/flags/ru-flag.jpg', name: 'Русский' },
	{ value: 'tj', label: 'TJ', flag: '/flags/tj-flag.png', name: 'Тоҷикӣ' },
]

export default function LocaleSwitcher() {
	const router = useRouter()
	const pathname = usePathname()
	const currentLocale = useLocale()

	const handleChange = (newLocale: string) => {
		const segments = pathname.split('/')
		segments[1] = newLocale
		const newPath = segments.join('/')
		router.push(newPath)
	}

	const current = locales.find(locale => locale.value === currentLocale)

	return (
		<div className='relative'>
			<Select value={currentLocale} onValueChange={handleChange}>
				<SelectTrigger className='group w-16 h-9 px-2 py-1 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 dark:from-blue-400/20 dark:via-purple-400/20 dark:to-pink-400/20 border border-white/20 dark:border-gray-700/50 rounded-full backdrop-blur-md shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400/50 dark:focus:ring-blue-300/50 overflow-hidden'>
					{/* Animated background gradient */}
					<div className='absolute inset-0 bg-gradient-to-r from-blue-400/20 via-purple-400/20 to-pink-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300' />

					<SelectValue placeholder={String(current)}>
						<div className='relative flex items-center justify-center w-full'>
							{current ? (
								<div className='flex items-center gap-1'>
									<div className='relative'>
										<Image
											src={current.flag || '/placeholder.svg'}
											alt={current.label}
											width={20}
											height={20}
											className='rounded-full object-cover ring-2 ring-white/30 dark:ring-gray-600/50 shadow-sm'
										/>
										{/* Subtle glow effect */}
										<div className='absolute inset-0 rounded-full bg-gradient-to-r from-blue-400/20 to-purple-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
									</div>
								</div>
							) : (
								<div className='flex items-center gap-1'>
									<Globe className='w-4 h-4 text-gray-500 dark:text-gray-400' />
									<ChevronDown className='w-3 h-3 text-gray-600 dark:text-gray-400' />
								</div>
							)}
						</div>
					</SelectValue>
				</SelectTrigger>

				<SelectContent className='min-w-[140px] bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border border-white/20 dark:border-gray-700/50 rounded-2xl shadow-2xl p-1'>
					{locales.map(({ value, label, flag, name }) => (
						<SelectItem
							key={value}
							value={value}
							className='group relative px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-200 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/30 dark:hover:to-purple-900/30 focus:bg-gradient-to-r focus:from-blue-50 focus:to-purple-50 dark:focus:from-blue-900/30 dark:focus:to-purple-900/30 data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-blue-100 data-[state=checked]:to-purple-100 dark:data-[state=checked]:from-blue-800/40 dark:data-[state=checked]:to-purple-800/40'
						>
							<div className='flex items-center gap-3'>
								<div className='relative'>
									<Image
										src={flag || '/placeholder.svg'}
										alt={label}
										width={24}
										height={24}
										className='rounded-full object-cover ring-2 ring-gray-200/50 dark:ring-gray-600/50 group-hover:ring-blue-300/50 dark:group-hover:ring-blue-400/50 transition-all duration-200 shadow-sm'
									/>
									{/* Selection indicator */}
									{value === currentLocale && (
										<div className='absolute -top-0.5 -right-0.5 w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-2 border-white dark:border-gray-900 shadow-sm'>
											<div className='w-full h-full bg-gradient-to-r from-blue-400 to-purple-400 rounded-full animate-pulse' />
										</div>
									)}
								</div>
								<div className='flex flex-col'>
									<span className='font-semibold text-sm text-gray-800 dark:text-gray-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200'>
										{label}
									</span>
									<span className='text-xs text-gray-500 dark:text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors duration-200'>
										{name}
									</span>
								</div>
							</div>

							{/* Hover effect background */}
							<div className='absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-xl' />
						</SelectItem>
					))}
				</SelectContent>
			</Select>

			{/* Floating indicator dot */}
			<div className='absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full shadow-sm animate-pulse' />
		</div>
	)
}
