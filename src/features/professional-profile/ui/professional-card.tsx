/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @next/next/no-img-element */
import { Card } from '@/shared/ui/card'
import { BriefcaseBusiness, Clock, MessageCircleMore } from 'lucide-react'
import { ProfessionalClient } from '../model/types'
import { Image_url } from './avatar-profile'
import { Button } from '@/shared/ui/button'
import { useEffect, useState } from 'react'
import { jwtDecode } from 'jwt-decode'
import { JwtPayload } from '@/middleware'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'

function ProfessionalCard({ data }: { data: ProfessionalClient }) {
	const [userId, setUserId] = useState<null | number>(null)
	// const router = useRouter()
	const t = useTranslations('professionalCard')

	// const createChatRoom = (professionalId: number) => {
	// 	if (userId === null) {
	// 		console.warn('userId is null!')
	// 		return
	// 	}

	// 	const roomId =
	// 		+userId < professionalId
	// 			? `chat_${userId}_${professionalId}`
	// 			: `chat_${professionalId}_${userId}`

	// 	console.log('➡️ ROOM:', roomId)
	// 	router.push(`/chats/${roomId}`)
	// }

	useEffect(() => {
		const token = localStorage.getItem('access_token')
		if (token) {
			const decode = jwtDecode<JwtPayload>(token)
			setUserId(decode?.user_id)
		}
	}, [])

	return (
		<div className='flex items-center justify-center'>
			<Card className='relative cursor-pointer lg:h-[400px] h-[500px] w-[95%] lg:w-[250px]  rounded-2xl border border-white/20 bg-white/10 shadow-2xl backdrop-blur-3xl'>
				<div className='absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_0%,transparent_70%)]' />

				<div className='flex h-full flex-col items-center p-2 text-center dark:text-white'>
					{/* User Image */}
					<div className='group relative mb-1'>
						<img
							src={`${Image_url}${data?.user?.avatar}`}
							alt='User'
							className='h-[100px] w-[100px] rounded-full border-2 dark:border-[5px] border-primary dark:border-white/30 object-cover shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:border-white/50 group-hover:shadow-xl'
						/>
						<p
							className={` my-[10px] rounded-2xl ${
								data?.is_available ? 'bg-green-500' : 'bg-red-500'
							}`}
						>
							{data?.is_available ? t('available') : t('notAvailable')}
						</p>
					</div>
					<h1 className='text-2xl'>{data?.user?.username}</h1>
					<div className='flex items-center justify-between my-[20px] w-[80%]'>
						<div className='flex gap-[10px] items-center'>
							<Clock className='text-primary text-3xl' />
							<span>{t('hourlyRate')}</span>
						</div>
						<p className='text-2xl'>{data?.hourly_rate}</p>
					</div>
					<div className='flex items-center justify-between mb-[10px] w-[80%]'>
						<div className='flex gap-[10px] items-center'>
							<BriefcaseBusiness className='text-primary lg:text-sm text-3xl' />
							<span className='lg:text-sm'>{t('yearsExperience')}</span>
						</div>
						<p className='lg:text-sm text-2xl'>
							{data?.years_of_experience} {t('years')}
						</p>
					</div>
					<div className='mt-auto w-[90%] flex gap-[5px]'>
						<Link className='w-full' href={`/professionals/${data?.id}`}>
							<Button className='w-full'>{t('detail')}</Button>
						</Link>
					</div>
				</div>
			</Card>
		</div>
	)
}

export default ProfessionalCard
