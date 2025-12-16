import { jwtDecode } from 'jwt-decode'

export const jwtDecoder = (token : string) => {
	const decodedToken = jwtDecode(token)
	return decodedToken
}