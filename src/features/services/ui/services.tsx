'use client'
import React, { useState } from 'react'
import ServicesAddModal from './services-add-modal'
import { useQuery } from '@tanstack/react-query'
import { getServicesQueryOption } from '../api/services-api'
import { IServices } from '../model/types'
import { MotionDivListContainer } from '@/shared/ui/motion-componets'
import ServiceCard from './services-card'
import ServicesEditModal from './services-edit-modal'

export default function Services() {
	const { data } = useQuery(getServicesQueryOption())
	const [selectEdit, setSelectEdit] = useState<null | IServices>(null)
	const [editOpen, setEditOpen] = useState<boolean>(false)
	return (
		<>
			<div className='lg:w-full w-[95%] m-auto flex items-center justify-between py-[20px]'>
				<h1 className='text-2xl lg:block hidden'>My Services ( {data?.length} )</h1>
				<div className='w-[40vw] text-xl lg:hidden block'>Services</div>
				<ServicesAddModal />
			</div>

			<MotionDivListContainer className='grid lg:grid-cols-3 md:grid-cols-2 gap-[20px]'>
				{data?.map((service: IServices) => (
					<ServiceCard
						is_client={false}
						serviceData={service}
						key={service?.id}
						setSelectEdit={setSelectEdit}
						setEditOpen={setEditOpen}
					/>
				))}
			</MotionDivListContainer>
			<ServicesEditModal open={editOpen} setOpen={setEditOpen} selectEdit={selectEdit}/>
		</>
	)
}
