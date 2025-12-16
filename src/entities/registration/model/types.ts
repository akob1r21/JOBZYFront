import { IData } from '@/entities/login/model/types'
import { getTranslations } from 'next-intl/server'
import { FieldErrors, UseFormRegister } from 'react-hook-form'
export type TranslatorType = Awaited<ReturnType<typeof getTranslations>>
export interface RegisterData {
	username: string
	first_name: string
	last_name: string
	phone: string
	password: string
}

export interface InputListProps {
	lock: boolean
	setLock: (lock: boolean) => void
	register: UseFormRegister<RegisterData>
	errors: FieldErrors<RegisterData>
	t: TranslatorType
}

export interface InputListLoginProps {
	lock: boolean
	setLock: (lock: boolean) => void
	register: UseFormRegister<IData>
	errors: FieldErrors<IData>
	t: TranslatorType
}
