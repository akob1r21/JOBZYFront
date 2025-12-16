/* eslint-disable @typescript-eslint/no-explicit-any */
import axiosRequest from '@/shared/api/axiosRequest'
import {
	IServicesPost,
	IServicesPut,
	serviceFilterParams,
} from '../model/types'
import { AxiosServer } from '@/shared/api/axios-server'

export async function PostServices(newServices: IServicesPost) {
	try {
		const {
			title,
			description,
			duration,
			min_price,
			max_price,
			fixed_price,
			category,
			image,
		} = newServices

		const formData = new FormData()

		formData.append('title', title)
		formData.append('description', description)
		formData.append('duration', String(duration))
		formData.append('min_price', String(min_price))
		formData.append('max_price', String(max_price))
		formData.append('fixed_price', String(fixed_price))
		formData.append('category', String(category))
		formData.append('is_available', String(true))

		if (image instanceof FileList) {
			if (image.length > 0) {
				formData.append('image', image[0])
			}
		} else if (image instanceof File) {
			formData.append('image', image)
		}

		await axiosRequest.post('/services/', formData, {
			headers: {
				'Content-Type': 'multipart/form-data',
			},
		})
	} catch (error) {
		console.error('Ошибка при отправке услуги:', error)
	}
}

export async function getServices() {
	try {
		const { data } = await axiosRequest.get('/services/')
		return data
	} catch (error) {
		console.error(error)
	}
}

export const getServicesQueryOption = () => ({
	queryKey: ['services'],
	queryFn: getServices,
})

export async function deleteServices(id: number) {
	try {
		await axiosRequest.delete(`/services/${id}/`)
	} catch (error) {
		console.error(error)
	}
}

export async function PutServices(updateServices: IServicesPut) {
	try {
		const {
			title,
			description,
			duration,
			min_price,
			max_price,
			fixed_price,
			category,
			image,
		} = updateServices

		const formData = new FormData()

		formData.append('title', title)
		formData.append('description', description)
		formData.append('duration', String(duration))
		formData.append('min_price', String(min_price))
		formData.append('max_price', String(max_price))
		formData.append('fixed_price', String(fixed_price))
		formData.append('category', String(category))

		if (image instanceof FileList) {
			if (image.length > 0) {
				formData.append('image', image[0])
			}
		} else if (image instanceof File) {
			formData.append('image', image)
		}
		await axiosRequest.put(`/services/${updateServices?.id}/`, formData)
	} catch (error) {
		console.error(error)
	}
}

export async function patchCheck(updateServices: IServicesPut) {
	try {
		const {
			id,
			title,
			description,
			duration,
			min_price,
			max_price,
			fixed_price,
			category,
			image,
			is_available, // ✅ добавлено
		} = updateServices

		const formData = new FormData()

		formData.append('title', title)
		formData.append('description', description)
		formData.append('duration', String(duration))
		formData.append('min_price', String(min_price))
		formData.append('max_price', String(max_price))
		formData.append('fixed_price', String(fixed_price))
		formData.append('category', String(category))

		formData.append('is_available', String(!is_available))

		if (image instanceof FileList) {
			if (image.length > 0) {
				formData.append('image', image[0])
			}
		} else if (image instanceof File) {
			formData.append('image', image)
		}

		await axiosRequest.put(`/services/${id}/`, formData)
	} catch (error: any) {
		console.error(
			'Ошибка при обновлении сервиса:',
			error.response?.data || error
		)
	}
}

export const getServicesClient = async (params: serviceFilterParams) => {
	try {
		const { data } = await AxiosServer.get(
			`/public-services/?search=${params?.search || ''}&ordering=${
				params?.ordering || ''
			}&category=${params?.category || ''}`
		)
		return data
	} catch (error) {
		console.error(error)
	}
}

export const getServicesClientOptionsQuery = (params: serviceFilterParams) => ({
	queryKey: ['client-pro', params],
	queryFn: ({ queryKey }: { queryKey: any }) => {
		const [, filters] = queryKey as [string, serviceFilterParams]
		return getServicesClient(filters)
	},
})

export const getServiceById = async (id: number) => {
	try {
		const { data } = await axiosRequest(`/public-services/${id}/`)
		return data
	} catch (error) {
		console.error(error)
	}
}

export const getServicesByIdQueryOptions = (id: number) => ({
	queryKey: ['services', id],
	queryFn: () => getServiceById(id),
})
