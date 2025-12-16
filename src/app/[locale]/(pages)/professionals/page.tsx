import { cookies } from 'next/headers'
import { getQueryClient } from '@/provider/query-client'
import { getProfessionalsClientOptionsQuery } from '@/features/professional-profile/api/profile-professional-api'
import dynamic from 'next/dynamic'
import { dehydrate, HydrationBoundary } from '@tanstack/react-query'

const ProfessionalsClientLazy = dynamic(
	() => import('@/features/professional-profile/ui/professionals-client')
)

export default async function ProfessionalsPage() {
	const queryClient = getQueryClient()
	const cookieStore = cookies()
	const nameSearch = (await cookieStore).get('nameSearch')?.value || ''

	await queryClient.prefetchQuery(
		getProfessionalsClientOptionsQuery({
			username: nameSearch,
			is_available: '',
			years: '',
			filters: ''
		})
	)

	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			<ProfessionalsClientLazy />
		</HydrationBoundary>
	)
}
