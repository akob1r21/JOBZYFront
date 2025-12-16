import { getServicesClientOptionsQuery } from '@/features/services/api/services-api'
import { getQueryClient } from '@/provider/query-client'
import ServicesList from '@/widgets/services-list/services-list'
import { dehydrate, HydrationBoundary } from '@tanstack/react-query'
import React from 'react'

export default async function ServicesPage() {
	const queryClient = getQueryClient()
	await queryClient.prefetchQuery(
		getServicesClientOptionsQuery({ search: '', category: '', ordering: '' })
	)
	return (
		<>
			<HydrationBoundary state={dehydrate(queryClient)}>
				<ServicesList />
			</HydrationBoundary>
		</>
	)
}
