import {
	Calendar,
	Clock,
	Repeat,
	CheckCircle,
	XCircle,
	PenBox,
	Trash,
} from 'lucide-react'
import { Badge } from '@/shared/ui/badge'
import { Card, CardContent } from '@/shared/ui/card'
import { ISlots } from '../model/slots-types'
import { Button } from '@/shared/ui/button'
import { useState } from 'react'
import SlotEditModal from './slots-edit-modal'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteSlots } from '../api/slots-api'
import toast from 'react-hot-toast'
export function SlotListItem({ slots }: { slots: ISlots }) {
	const [open, setOpen] = useState<boolean>(false)
	const queryClient = useQueryClient()
	const formatDateTime = (iso: string) =>
		new Date(iso).toLocaleString('ru-RU', {
			day: '2-digit',
			month: 'long',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
		})

	const deleteSlotMutation = useMutation({
		mutationFn: deleteSlots,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['slots'] })
			toast.success('вы успешно удалили слот!')
		},
	})

	const deleteSlotById = (id: number) => {
		deleteSlotMutation.mutate(id)
	}

	return (
		<Card>
			<CardContent className='py-4 space-y-2'>
				<div className='flex items-center gap-2 text-sm text-muted-foreground'>
					<Calendar className='w-4 h-4' />
					<span>Начало: {formatDateTime(slots?.start_time)}</span>
				</div>

				<div className='flex items-center gap-2 text-sm text-muted-foreground'>
					<Clock className='w-4 h-4' />
					<span>Конец: {formatDateTime(slots?.end_time)}</span>
				</div>

				{slots?.recurrence_rule && (
					<div className='flex items-center gap-2 text-sm text-muted-foreground'>
						<Repeat className='w-4 h-4' />
						<span>Повторение: {slots?.recurrence_rule}</span>
					</div>
				)}
				<div className='w-full flex items-center justify-between'>
					<div className='flex items-center gap-2 text-sm'>
						{slots?.is_booked ? (
							<>
								<Badge variant='destructive'>
									<XCircle className='w-4 h-4 mr-1' /> Занят
								</Badge>
							</>
						) : (
							<>
								<Badge variant='default'>
									<CheckCircle className='w-4 h-4 mr-1' /> Свободен
								</Badge>
							</>
						)}
					</div>
					<div className='flex gap-[20px] items-center'>
						<Button onClick={() => setOpen(true)} size={'icon'}>
							<PenBox />
						</Button>
						<Button
							className='bg-red-500 hover:bg-red-500'
							onClick={() => deleteSlotById(slots?.id)}
							size={'icon'}
						>
							<Trash />
						</Button>
					</div>
				</div>
			</CardContent>
			<SlotEditModal open={open} setOpen={setOpen} edit={slots} />
		</Card>
	)
}
