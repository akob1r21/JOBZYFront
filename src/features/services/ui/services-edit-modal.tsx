/* eslint-disable react-hooks/exhaustive-deps */
import { Button } from '@/shared/ui/button'
import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from '@/shared/ui/dialog'
import InputListServices from './input-list-services'
import { useForm } from 'react-hook-form'
import { IServices, IServicesPost, IServicesPut } from '../model/types'
import { useEffect } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { PutServices } from '../api/services-api'
import toast from 'react-hot-toast'

export default function ServicesEditModal({
	open,
	setOpen,
	selectEdit,
}: {
	open: boolean
	setOpen: (open: boolean) => void
	selectEdit: IServices | null
}) {
	const queryClient = useQueryClient()
	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm<IServicesPost>()
	useEffect(() => {
		if (selectEdit) {
			reset(selectEdit)
		}
	}, [selectEdit])
	const PutServicesMutation = useMutation({
		mutationFn: PutServices,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['services'] })
			setOpen(false)
			toast.success('SuccessFully Edited Service!')
		},
	})
	const EditService = (data: IServicesPut) => {
		console.log(data)
		PutServicesMutation.mutate(data)
	}
	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogContent className='sm:max-w-[65vw]'>
				<DialogHeader>
					<DialogTitle>Edit Services Modal</DialogTitle>
				</DialogHeader>
				<form action='' onSubmit={handleSubmit(EditService)} className=''>
					<InputListServices register={register} errors={errors} />
					<DialogFooter className='pt-[50px]'>
						<Button className=''>Save</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	)
}
