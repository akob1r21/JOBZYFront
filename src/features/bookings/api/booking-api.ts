import axiosRequest from '@/shared/api/axiosRequest'
import { Ibooking } from '../model/booking-types'

export const postBooking = async (newBooking: Ibooking) => {
	try {
		await axiosRequest.post('/bookings/', newBooking)
	} catch (error) {
		console.error(error)
	}
}

export const getBookingsProfessional = async () => {
	try {
		const { data } = await axiosRequest.get('/bookings/')
		return data
	} catch (error) {
		console.error(error)
	}
}

export const getBookingsProfessionalQueryOptions = () => ({
	queryKey: ['bookings'],
	queryFn: getBookingsProfessional,
})

export async function getBookingsProfessionalById(id: number | string) {
	try {
		const { data } = await axiosRequest.get(`/bookings/${id}/`)
		return data
	} catch (error) {
		console.error(error)
	}
}

export const getBookingsProfessionalByIdQueryOptions = (
	id: number | string
) => ({
	queryKey: ['bookings', id],
	queryFn: () => getBookingsProfessionalById(id),
})

export const confirmBooking = async (id: number | string) => {
	try {
		await axiosRequest.post(`/bookings/${id}/complete/`)
	} catch (error) {
		console.error(error)
	}
}

export const cancelBooking = async (data: {
	id: number
	cancellation_reason: string
}) => {
	const { cancellation_reason, id } = data
	try {
		await axiosRequest.post(`/bookings/${id}/cancel/`, {
			cancellation_reason: cancellation_reason,
		})
	} catch (error) {
		console.error(error)
	}
}
