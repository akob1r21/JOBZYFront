'use client'

import dynamic from 'next/dynamic'

const ProfileCardLazy = dynamic(() => import('@/features/card/ui/profile-card'), {
	ssr: false,
	loading: () => <p>Загрузка...</p>,
})

export default ProfileCardLazy
