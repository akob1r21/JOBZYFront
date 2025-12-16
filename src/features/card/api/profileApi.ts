import AxiosRequest from '@/shared/api/axiosRequest'
import toast from 'react-hot-toast'
import { AddUser } from '../model/types'
import axios from 'axios'

const Api = process.env.NEXT_PUBLIC_MOCK_API
export async function getUsers() {
	try {
		const res = await axios.get(`${Api}/users`)
		return res.data
	} catch (error) {
		console.error(error)
	}
}

export const getUsersQueryOptions = () => ({
	queryKey: ['users'],
	queryFn: getUsers,
})

export const deleteUser = async (id: number | string) => {
	try {
		await AxiosRequest.delete(`/users/${id}`)
		toast.success('Successfully deleted User')
	} catch (error) {
		console.error(error)
	}
}

export const postUser = async (newUser: AddUser) => {
	try {
		await AxiosRequest.post('/users', newUser)
		toast.success('Succesfully added User!')
	} catch (error) {
		console.error(error)
	}
}
