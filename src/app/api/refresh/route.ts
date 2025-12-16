// src/app/api/refresh/route.ts
import { NextRequest, NextResponse } from 'next/server'

import { AxiosServer } from '@/shared/api/axios-server'

export async function POST(req: NextRequest) {
	const refreshToken = req.cookies.get('RefreshToken')?.value
	// console.log('====================================');
	// console.log(refreshToken);
	// console.log('====================================');

	if (!refreshToken) {
		return NextResponse.json({ message: 'No refresh token' }, { status: 401 })
	}

	try {
		const { data } = await AxiosServer.post('/api/token/refresh/', {
			refresh: refreshToken,
		})

		const accessToken = data

		return NextResponse.json({ access_token: accessToken })
	} catch (error) {
		console.error('🔁 Refresh error:', error)
		return NextResponse.json(
			{ message: 'Token refresh failed' },
			{ status: 401 }
		)
	}
}
