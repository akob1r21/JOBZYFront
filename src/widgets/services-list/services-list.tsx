'use client'
import { getServicesClientOptionsQuery } from '@/features/services/api/services-api'
import { IServices } from '@/features/services/model/types'
import ServiceCard from '@/features/services/ui/services-card'
import ServicesFilterAsidebar from '@/features/services/ui/services-filter'
import {
	MotionDivListContainer,
	MotionDivUptoDown,
} from '@/shared/ui/motion-componets'
import { filtersAtom, NameSearchAtom, yearsAtom } from '@/store/store'
import { useQuery } from '@tanstack/react-query'
import { useAtom } from 'jotai'
import React from 'react'

export default function ServicesList() {
	const [nameSearch] = useAtom(NameSearchAtom)
	const [categories] = useAtom(yearsAtom)
	const [filter] = useAtom(filtersAtom)
	const { data } = useQuery(
		getServicesClientOptionsQuery({
			search: nameSearch,
			category: categories.replaceAll(' ', '+'),
			ordering: filter,
		})
	)
	return (
		<section className='w-[95%] m-auto flex flex-col lg:flex-row gap-[40px] lg:gap-[20px] max-w-[1440px]'>
			<div className='w-full lg:hidden block'>
				<ServicesFilterAsidebar isMobile={true} />
			</div>
			<aside className='w-[25%] h-[100%] sticky top-15 lg:block hidden'>
				<ServicesFilterAsidebar isMobile={false} />
			</aside>
			<MotionDivListContainer className='grid lg:grid-cols-3 gap-[20px]'>
				{data?.length == 0 ? (
					<div className='text-5xl text-red-500 text-center'>Not Found...</div>
				) : (
					data?.map((service: IServices, index: number) => (
						<MotionDivUptoDown position={40} key={index} className=''>
							<ServiceCard is_client={true} serviceData={service} />
						</MotionDivUptoDown>
					))
				)}
			</MotionDivListContainer>
		</section>
	)
}
