/* eslint-disable @typescript-eslint/no-explicit-any */
import { AxiosServer } from '@/shared/api/axios-server'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET() {
	return NextResponse.json({ status: 'ok', message: 'Login route is up' })
}

export async function POST(req: Request) {
	try {
		const body = await req.json()
		const { data } = await AxiosServer.post('/login/', body)

		const access_token = data?.access
		const refresh_token = data?.refresh

		if (refresh_token) {
			const cookieStore = cookies()
			;(await cookieStore).set({
				name: 'RefreshToken',
				value: refresh_token,
				httpOnly: true,
			})
			// console.log('✅ Cookie set')
		}

		return NextResponse.json({ access_token })
	} catch (error: any) {
		console.error('Ошибка login API:', error)
		return NextResponse.json({ message: 'Ошибка сервера' }, { status: 500 })
	}
}
