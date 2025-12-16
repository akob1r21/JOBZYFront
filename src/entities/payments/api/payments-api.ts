import axiosRequest from '@/shared/api/axiosRequest'
import { IPaymentsPost } from '../model/payments-types'

export async function addPayments(data: IPaymentsPost) {
	try {
		console.log('====================================')
		console.log(data)
		console.log('====================================')
		await axiosRequest.post('/payments/', data)
	} catch (error) {
		console.error(error)
	}
}

export const getPayments = async () => {
	try {
		const { data } = await axiosRequest.get('/payments/')
		return data
	} catch (error) {
		console.error(error)
	}
}

export const getPaymentsQueryOptions = () => ({
	queryKey: ['payment'],
	queryFn: getPayments,
})

export async function getPaymentsById(id: number | string) {
	try {
		const { data } = await axiosRequest.get(`/payments/${id}`)
		return data
	} catch (error) {
		console.error(error)
	}
}

export const getPaymentsByIdQueryOptions = (id: number | string) => ({
	queryKey: ['payment', id],
	queryFn: () => getPaymentsById(id),
})

export const confirmPayment = async (id: number | string) => {
	try {
		await axiosRequest.post(`/payments/${id}/confirm/`)
	} catch (error) {
		console.error(error)
	}
}
