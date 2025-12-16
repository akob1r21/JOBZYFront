import { useQuery, useQueryClient } from '@tanstack/react-query'
import {
	getMyProfileProfessionalQueryOptions,
	getMyProfileQueryOptions,
} from '../api/profile-professional-api'
import {
	Briefcase,
	BriefcaseBusiness,
	CheckCircle,
	MapPin,
	PhoneCallIcon,
	Star,
	UserCheck2Icon,
} from 'lucide-react'
import EditProfileForm from './edit-profile-form'

import ButtonAvailabel from './button-availabel'
import EditProfileModal from './edit-profile-modal'
import AvatarProfile from './avatar-profile'

export default function ProfessionalProfilePanel() {
	const queryClient = useQueryClient()
	const { data: profile } = useQuery(getMyProfileProfessionalQueryOptions())
	const { data: userProfile } = useQuery(getMyProfileQueryOptions())
	return (
		<>
			<h1 className='text-2xl'>My Profile</h1>
			<div className='w-[75vw] flex justify-between lg:items-start items-center flex-col lg:flex-row'>
				<div className='w-full sticky top-0 lg:w-1/3 p-2 lg:p-4 backdrop-blur-3xl bg-white/10 shadow-lg lg:rounded-r-xl border-2'>
					<div className='flex flex-col items-center space-y-6'>
						<AvatarProfile userProfile={userProfile} />

						<div className='w-full space-y-4'>
							<div className='text-center'>
								<h2 className='text-xl lg:text-2xl font-bold text-primary'>
									{userProfile?.username}
								</h2>
								<div className='flex justify-center items-center mt-2'>
									<span
										className={`px-3 py-1 rounded-full text-sm ${
											profile?.is_available
												? 'bg-green-100 text-green-800'
												: 'bg-red-100 text-red-800'
										}`}
									>
										{profile?.is_available ? 'Свободен' : 'Занят'}
									</span>
								</div>
							</div>

							<div className='space-y-3'>
								<div className='flex items-center space-x-2'>
									<Star className='text-yellow-500' size={18} />
									<span>
										<span className='font-medium'>
											{profile?.average_rating}.0
										</span>{' '}
										({profile?.total_reviews} reviews)
									</span>
								</div>

								<div className='flex items-center space-x-2'>
									<Briefcase className='text-blue-500' size={18} />
									<span>{profile?.years_of_experience} years experience</span>
								</div>

								<div className='flex items-center space-x-2'>
									<MapPin className='text-red-500' size={18} />
									<span>{profile?.address}</span>
								</div>
								<div className='flex items-center space-x-2'>
									<UserCheck2Icon className='text-primary' size={18} />
									<span>
										{userProfile?.first_name} {userProfile?.last_name}
									</span>
								</div>
								<div className='flex items-center space-x-2'>
									<PhoneCallIcon className='text-green-500' size={18} />
									<span>+992 {userProfile?.phone}</span>
								</div>

								<div className='flex items-center space-x-2'>
									<span className='text-lg font-bold'>
										${profile?.hourly_rate}
									</span>
									<span className='text-gray-500'>/ hour</span>
								</div>
							</div>
							<div className=''>
								<h1 className=''>Available : </h1>
								<div className='flex items-center w-[85%] gap-[10px]'>
									<ButtonAvailabel profile={profile} className={'w-full'} />
									<EditProfileModal edit={userProfile} />
								</div>
							</div>
							{profile?.license_number && (
								<div className='flex items-center space-x-2 text-sm'>
									<CheckCircle className='text-green-500' size={16} />
									<span>License: {profile?.license_number}</span>
								</div>
							)}
						</div>
					</div>
				</div>
				<div className='border-2 p-4 lg:w-[65%] rounded-xl backdrop-blur-3xl'>
					<h1 className='text-2xl'>Bio</h1>
					<p className='text-xl'>{profile?.bio}</p>
					<div className='border-t my-[20px] border-primary py-[10px]'>
						<div className='flex gap-[10px] items-center'>
							<BriefcaseBusiness className='text-blue-500' size={25} />
							<h1 className='text-2xl'>
								{profile?.total_completed_jobs} - Total completed jobs
							</h1>
						</div>
					</div>
					<EditProfileForm profile={profile} queryClient={queryClient} />
				</div>
			</div>
		</>
	)
}
