import axios from 'axios'
const Api_Url = process.env.NEXT_PUBLIC_API_URL
export const AxiosServer = axios.create({
	baseURL : Api_Url
})