import React from 'react'
import { Button } from './button'
import { CheckSquare, Square } from 'lucide-react'
import { IServices } from '@/features/services/model/types'
import { patchCheck } from '@/features/services/api/services-api'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'

export default function ButtonCheck({ service }: { service: IServices }) {
	const queryClient = useQueryClient()
	const patchCheckMutation = useMutation({
		mutationFn: patchCheck,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['services'] })
			toast.success("SuccessFully edit available!")
		},
	})
	const CheckingValuable = (data: IServices) => {
		patchCheckMutation.mutate(data)
	}
	return (
		<Button
			onClick={() => CheckingValuable(service)}
			className=''
			size={'icon'}
		>
			{service?.is_available ? <CheckSquare /> : <Square />}
		</Button>
	)
}
