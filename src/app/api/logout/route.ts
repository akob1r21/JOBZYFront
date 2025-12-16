/* eslint-disable @typescript-eslint/no-explicit-any */
import { AxiosServer } from '@/shared/api/axios-server'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function POST() {
	const cookieStore = cookies()
	const refresh = (await cookieStore).get('RefreshToken')?.value

	if (!refresh) {
		return NextResponse.json({ logout: true }, { status: 200 }) // куки уже нет — считаем вышел
	}

	// console.log('🧪 RefreshToken from cookie:', refresh)

	try {
		await AxiosServer.post('/logout/', { refresh })
		// console.log('✅ Logout request successful')
	} catch (error: any) {
		console.warn(
			'⚠️ Backend rejected token (already blacklisted?):',
			error.response?.data
		)
		// продолжаем — всё равно удалим куку и вернём logout: true
	}

	// Удаляем HttpOnly cookie
	;(
		await // Удаляем HttpOnly cookie
		cookieStore
	).set({
		name: 'RefreshToken',
		value: '',
		maxAge: 0,
		httpOnly: true,
		path: '/',
	})

	// console.log('🧹 RefreshToken cookie удалена')

	return NextResponse.json({ logout: true }, { status: 200 })
}
