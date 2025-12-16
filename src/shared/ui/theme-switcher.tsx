'use client'

import { useTheme } from 'next-themes'
import { Moon, Sun } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import { useEffect, useState } from 'react'

export function ThemeSwitcher() {
	const { theme, setTheme } = useTheme()
	const [mounted, setMounted] = useState(false)

	useEffect(() => {
		setMounted(true)
	}, [])

	if (!mounted) return null

	return (
		<Button
			variant='ghost'
			className='cursor-pointer duration-300'
			size='icon'
			onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
		>
			{theme === 'dark' ? (
				<Sun className='size-5 text-blue-500 animate-blue-glow' />
			) : (
				<Moon className='size-5' />
			)}
		</Button>
	)
}
