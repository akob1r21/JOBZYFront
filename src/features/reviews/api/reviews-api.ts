import axiosRequest from '@/shared/api/axiosRequest'
import { IReviews } from '../model/reviews-types'

export async function postReviews(data: IReviews) {
	try {
		await axiosRequest.post('/reviews/', data)
	} catch (error) {
		console.error(error)
	}
}

export const getReviews = async () => {
	try {
		const { data } = await axiosRequest.get('/reviews/')
		return data
	} catch (error) {
		console.error(error)
	}
}

export const getReviewsQueryOptions = () => ({
	queryKey: ['reviews'],
	queryFn: getReviews,
})
