import NotificationsList from '@/entities/notifications/ui/notifications'
import React from 'react'

export default function NotificationsUserPage() {
  return (
	 <div className='lg:w-[75vw] w-[90vw]'>
		<NotificationsList isClient={true}/>
	 </div>
  )
}
