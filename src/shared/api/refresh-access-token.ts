// utils/refreshToken.ts
import axios from 'axios'

export const refreshAccessToken = async () => {
	try {
		const { data } = await axios.post(`/api/refresh`)
		localStorage.setItem('access_token', data)
		return data
	} catch (err) {
		console.error('❌ Не удалось обновить access token')
		throw err
	}
}
