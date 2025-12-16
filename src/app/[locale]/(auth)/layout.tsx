'use client'
import Loading from '@/shared/ui/loading'
import { useEffect, useState } from 'react'

export default function AuthLayout({
	children,
}: {
	children: React.ReactNode
}) {
	const [loading, setLoading] = useState<boolean>(false)
	useEffect(() => {
		const startLoading = () => {
			setLoading(true)
			const timeOut = setTimeout(() => {
				setLoading(false)
			}, 5000)
			return timeOut
		}
		const timeOut = startLoading()
		return () => {
			clearTimeout(timeOut)
		}
	}, [])
	return <>{loading ? <Loading /> : children}</>
}
