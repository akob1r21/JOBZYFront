import { useMutation, useQueryClient } from '@tanstack/react-query'
import React from 'react'
import { PutProfileAvailable } from '../api/profile-professional-api'
import toast from 'react-hot-toast'
import { IProfessionalRegister } from '@/entities/register-professional/model/types'
import { Button } from '@/shared/ui/button'

export default function ButtonAvailabel({
	profile,
	className,
}: {
	profile: IProfessionalRegister
	className: string
}) {
	const queryClient = useQueryClient()
	const AvailableMutation = useMutation({
		mutationFn: PutProfileAvailable,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['myProfile'] })
			toast.success(
				profile?.is_available ? 'Вы сейчас заняты' : 'Вы готовы брать заказы'
			)
		},
	})
	const Available = (data: IProfessionalRegister) => {
		AvailableMutation.mutate({ ...data, is_available: !data?.is_available })
	}
	return (
		<Button onClick={() => Available(profile)} className={className}>
			{profile?.is_available ? 'Занят' : 'Свободен'}
		</Button>
	)
}
