import axiosRequest from '@/shared/api/axiosRequest'

export const getNotifications = async () => {
	try {
		const { data } = await axiosRequest.get('/notifications/')
		return data
	} catch (error) {
		console.error(error)
	}
}

export const getNotificationsQueryOptions = () => ({
	queryKey: ['notifications'],
	queryFn: getNotifications,
})
