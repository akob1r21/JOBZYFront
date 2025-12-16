/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/rules-of-hooks */
import { Button } from '@/shared/ui/button'
import React, { useEffect, useState } from 'react'
import { IServices } from '../model/types'
import { useRouter } from '@/i18n/navigation'
import { BookingModalOpenAtom, professionalIdAtom, serviceIdAtom } from '@/store/store'
import { useAtom } from 'jotai'
import { useTranslations } from 'next-intl'

export default function ButtonServices({ service }: { service: IServices }) {
	const [token, setToken] = useState<string | null>(null)
	const [open,setOpen] = useAtom(BookingModalOpenAtom)
	const [professionalId,setProfessionalId] = useAtom(professionalIdAtom)
	const [servicesId,setServicesId] = useAtom(serviceIdAtom)
	const router = useRouter()
	const t = useTranslations('ServiceDetail')
	useEffect(() => {
		const token = localStorage.getItem('access_token')
		if (token) {
			setToken(token)
		}
	}, [])
	const openModalBooking = () => {
		if (token !== null) {
			setOpen(true)
			setServicesId(service?.id)
			setProfessionalId(service?.professional)
		} else {
			router.push('/login')
		}
	}
	return (
		<Button
			onClick={openModalBooking}
			className='w-full'
			size='lg'
			disabled={!service?.is_available}
		>
			{t('btn')}
		</Button>
	)
}
