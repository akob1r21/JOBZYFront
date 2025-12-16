import axiosRequest from '@/shared/api/axiosRequest'
import { IProfessionalRegister } from '../model/types'

export async function RegisterProfessional(data: IProfessionalRegister) {
	try {
		const { data : response } = await axiosRequest.post('/my-profile/', data)
		
		return response
	} catch (error) {
		console.error(error)
	}
}
