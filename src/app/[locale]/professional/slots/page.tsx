'use client'
import { getSlotsQueryOptions } from '@/entities/slots/api/slots-api'
import { ISlots } from '@/entities/slots/model/slots-types'
import CreateSlotModal from '@/entities/slots/ui/slots-add-modal'
import { SlotListItem } from '@/entities/slots/ui/slots-list'
import { MotionDivUptoDown } from '@/shared/ui/motion-componets'
import { useQuery } from '@tanstack/react-query'
import React from 'react'

export default function SlotsPage() {
	const { data } = useQuery(getSlotsQueryOptions())
	return (
		<div className='lg:w-[75vw] w-[90vw]'>
			<MotionDivUptoDown
				position={-40}
				className='w-full flex justify-between items-center py-[20px]'
			>
				<h1 className='text-2xl'>Slots</h1>
				<CreateSlotModal />
			</MotionDivUptoDown>
			<div className='flex flex-col gap-[20px]'>
				{data?.map((slot: ISlots) => (
					<MotionDivUptoDown position={-40} key={slot?.id}>
						<SlotListItem slots={slot} />
					</MotionDivUptoDown>
				))}
			</div>
		</div>
	)
}
