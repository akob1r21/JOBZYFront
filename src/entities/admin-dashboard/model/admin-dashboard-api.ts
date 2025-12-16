import axiosRequest from '@/shared/api/axiosRequest'

export async function getAdminDashboard() {
	try {
		const { data } = await axiosRequest.get('/admin-dashboard/')
		return data
	} catch (error) {
		console.error(error)
	}
}

export const getAdminDashboardQueryOptions = () => ({
	queryKey: ['admin'],
	queryFn: getAdminDashboard,
})
