import { getTranslations } from 'next-intl/server'
import { FieldErrors, UseFormRegister } from 'react-hook-form'
type TranslatorType = Awaited<ReturnType<typeof getTranslations>>

export interface IProfessionalRegister {
	bio : string
	hourly_rate : string
	years_of_experience : number
	address : string
	is_available ?: boolean
}

export interface InputListRegisterProps {
	lock?: boolean
	setLock?: (lock: boolean) => void
	register: UseFormRegister<IProfessionalRegister>
	errors: FieldErrors<IProfessionalRegister>
	t: TranslatorType
}

export const years = Array.from({ length: 50 }, (_, index) => ({
	id: index + 1,
	year: index + 1,
 }))