/* eslint-disable @next/next/no-img-element */
import { Button } from '@/shared/ui/button'
import { PenBoxIcon } from 'lucide-react'
import React, { useRef } from 'react'
import { myProfile } from '../model/types'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { edtProfileImage } from '../api/profile-professional-api'
import toast from 'react-hot-toast'

export const Image_url = process.env.NEXT_PUBLIC_API_URL

export default function AvatarProfile({
	userProfile,
}: {
	userProfile: myProfile
}) {
	const queryClient = useQueryClient()
	const fileRef = useRef<HTMLInputElement>(null)

	const updateAvatarMutation = useMutation({
		mutationFn: edtProfileImage,
		onSuccess: () => {
			toast.success("Successfully edited Avatar Profile")
			queryClient.invalidateQueries({ queryKey: ['my-profile'] })
		},
	})

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const selectedFile = e.target.files?.[0]
		if (!selectedFile) return

		const formData = new FormData()
		formData.set('avatar', selectedFile)
		updateAvatarMutation.mutate(formData)
	}

	const openFile = () => {
		fileRef.current?.click()
	}

	return (
		<div className='relative w-auto'>
			<div className='w-32 h-32 rounded-full border-primary border-2 overflow-hidden'>
				{userProfile?.avatar ? (
					<img
						src={`${Image_url}${userProfile.avatar}`}
						className='w-full h-full object-cover'
						alt='Avatar'
					/>
				) : (
					<p className='text-5xl font-bold text-primary flex items-center justify-center h-full'>
						{userProfile?.username?.charAt(0).toUpperCase()}
					</p>
				)}
			</div>

			<Button
				size='icon'
				className='absolute -top-10 left-24 z-10'
				onClick={openFile}
			>
				<PenBoxIcon size={18} />
			</Button>

			<input
				ref={fileRef}
				type='file'
				accept='image/*'
				className='hidden'
				onChange={handleFileChange}
			/>
		</div>
	)
}
