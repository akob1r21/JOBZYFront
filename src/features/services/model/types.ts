import { TranslatorType } from '@/entities/registration/model/types'
import { File } from 'buffer'
import { FieldErrors, UseFormRegister } from 'react-hook-form'

export interface IServicesPost {
	title: string
	description: string
	fixed_price: string
	min_price: string
	max_price: string
	category: number
	duration: number
	image: FileList | File
	isActive: boolean
}

export interface IServices extends IServicesPost {
	is_available: boolean
	id: number
	professional: number
	created_at: string
}

export interface IServicesPut extends IServicesPost {
	is_available ?: boolean
	id?: number
}

export interface InputListServicesProps {
	register: UseFormRegister<IServicesPost>
	errors: FieldErrors<IServicesPost>
	t?: TranslatorType
}

export interface serviceFilterParams {
	category : string
	search : string
	ordering : string
}