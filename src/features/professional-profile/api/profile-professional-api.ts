/* eslint-disable @typescript-eslint/no-explicit-any */
import { IProfessionalRegister } from '@/entities/register-professional/model/types'
import axiosRequest from '@/shared/api/axiosRequest'
import { filterParams, myProfile } from '../model/types'
import { AxiosServer } from '@/shared/api/axios-server'

export async function getMyProfileProfessional() {
	try {
		const { data } = await axiosRequest.get('/my-profile/')
		return data
	} catch (error) {
		console.error(error)
	}
}

export const getMyProfileProfessionalQueryOptions = () => ({
	queryKey: ['myProfile'],
	queryFn: getMyProfileProfessional,
})

export async function PutProfileAvailable(data: IProfessionalRegister) {
	try {
		await axiosRequest.put('/my-profile/', data)
	} catch (error) {
		console.error(error)
	}
}

export async function getMyProfile() {
	try {
		const { data } = await axiosRequest.get('/user-profile/')
		return data
	} catch (error) {
		console.error(error)
	}
}

export const getMyProfileQueryOptions = () => ({
	queryKey: ['my-profile'],
	queryFn: getMyProfile,
})

export async function myProfilePut(data: myProfile) {
	try {
		await axiosRequest.put(`/user-profile/`, data)
	} catch (error) {
		console.error(error)
	}
}

export async function edtProfileImage(formData: FormData) {
	try {
		await axiosRequest.patch('/update-avatar/', formData)
	} catch (error) {
		console.error(error)
	}
}

export const getProfessionalsClient = async (params: filterParams) => {
	try {
		const { data } = await AxiosServer.get(
			`/search/professionals/?ordering=${params?.filters || ''}&search=${
				params?.username || ''
			}&is_available=${params?.is_available || ''}&years_of_experience=${
				params?.years || ''
			}`
		)
		return data
	} catch (error) {
		console.error(error)
	}
}

export const getProfessionalsClientOptionsQuery = (params: filterParams) => ({
	queryKey: ['client-pro', params],
	queryFn: ({ queryKey }: { queryKey: any }) => {
		const [, filters] = queryKey as [string, filterParams]
		return getProfessionalsClient(filters)
	},
})

export const getProfessionalClietnById = async (id: number | string) => {
	try {
		const { data } = await AxiosServer.get(`/search/professionals/${id}/`)
		return data
	} catch (error) {
		console.error(error)
	}
}

export const getProfessionalClietnByIdQueryOptions = (id: number | string) => ({
	queryKey: ['client-pro', id],
	queryFn: () => getProfessionalClietnById(id),
})
