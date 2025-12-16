import axiosRequest from '@/shared/api/axiosRequest'
import { ISlotsPost } from '../model/slots-types'

export const getSlots = async () => {
	try {
		const { data } = await axiosRequest.get('/slots/')
		return data
	} catch (error) {
		console.error(error)
	}
}

export const getSlotsQueryOptions = () => ({
	queryKey: ['slots'],
	queryFn: getSlots,
})

export async function postSlot(data: ISlotsPost) {
	try {
		await axiosRequest.post('/slots/', data)
	} catch (error) {
		console.error(error)
	}
}

export const deleteSlots = async (id : number) => {
	try {
		await axiosRequest.delete(`/slots/${id}/`)
	} catch (error) {
		console.error(error);
	}
}
