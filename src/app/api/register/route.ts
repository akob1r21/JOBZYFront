/* eslint-disable @typescript-eslint/no-explicit-any */
import { AxiosServer } from '@/shared/api/axios-server'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
	try {
		const body = await req.json()
		console.log('📡 Incoming body:', body)

		const response = await AxiosServer.post('/register/', body)
		console.log('🔁 Axios response:', response)

		const { data } = response
		console.log('📦 Data from backend:', data)

		const RefreshToken = data?.refresh
		console.log('🔑 Token to set:', RefreshToken)

		if (RefreshToken) {
			;(await cookies()).set({
				name: 'RefreshToken',
				value: RefreshToken,
				httpOnly: true,
			})
			console.log('✅ Cookie set')
		}

		return NextResponse.json(data)
	} catch (error: any) {
		console.error('❌ Ошибка в POST /api/register:', error)
		if (error.response) {
			console.error('🔍 error.response.data:', error.response.data)
			console.error('🔍 error.response.status:', error.response.status)
		}
		return NextResponse.json(
			{ message: 'Ошибка сервера', detail: error.message },
			{ status: 500 }
		)
	}
}
