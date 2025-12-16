import axiosRequest from '@/shared/api/axiosRequest'
import toast from 'react-hot-toast'
import { CategoryPost, ICategory } from '../model/types'

export async function getCategories() {
	try {
		const { data } = await axiosRequest.get('/categories/')
		return data
	} catch (error) {
		console.log(error)
	}
}

export const getCartegoriesQueryOptions = () => ({
	queryKey: ['categories'],
	queryFn: getCategories,
})

export async function deleteCategory(id : number) {
	try {
		await axiosRequest.delete(`/categories/${id}/`)
		toast.success("SuccesFully deleted Category!")
	} catch (error) {
		console.error(error);
	}
}


export async function postCategory(newCategory : CategoryPost) {
	try {
		await axiosRequest.post("/categories/" , newCategory)
	} catch (error) {
		console.error(error);
	}
}


export async function putCategory(updateCategory : ICategory) {
	try {
		await axiosRequest.put(`/categories/${updateCategory?.id}/` , updateCategory)
	} catch (error) {
		console.error(error);
	}
	
}