'use client'
import { useQuery } from '@tanstack/react-query'
import React from 'react'
import { getProfessionalsClientOptionsQuery } from '../api/profile-professional-api'
import FilterProfessionalsAsidebar from './filter-professionals-asidebar'
import { MotionDivListChildren } from '@/shared/ui/motion-componets'
import { ProfessionalClient } from '../model/types'
import ProfessionalCard from './professional-card'
import { useAtom } from 'jotai'
import { filtersAtom, isAvailableAtom, NameSearchAtom, yearsAtom } from '@/store/store'

export default function ProfessionalsClient() {
	const [nameSearch] = useAtom(NameSearchAtom)
	const [availabel] =useAtom(isAvailableAtom)
	const [years] = useAtom(yearsAtom)
	const [filters] = useAtom(filtersAtom)
	const { data } = useQuery(
		getProfessionalsClientOptionsQuery({ username: nameSearch , is_available : availabel , years : years , filters : filters})
	)
	return (
		<section className='w-[95%] m-auto flex flex-col lg:flex-row gap-[40px] lg:gap-[20px] max-w-[1440px]'>
			<div className='w-full lg:hidden block'>
				<FilterProfessionalsAsidebar isMobile={true} />
			</div>
			<aside className='w-[25%] h-[100%] sticky top-15 lg:block hidden'>
				<FilterProfessionalsAsidebar isMobile={false} />
			</aside>
			<div className='grid lg:grid-cols-3 gap-[20px]'>
				{data?.length == 0 ? (
					<div className='text-5xl text-red-500 text-center'>Not Found...</div>
				) : (
					data?.map((professional: ProfessionalClient, index: number) => (
						<MotionDivListChildren key={index} className=''>
							<ProfessionalCard data={professional} />
						</MotionDivListChildren>
					))
				)}
			</div>
		</section>
	)
}
