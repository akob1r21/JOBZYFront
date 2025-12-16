import NotificationsList from '@/entities/notifications/ui/notifications'
import React from 'react'

export default function NotificationsPage() {
  return (
	 <div className='w-[75vw]'>
		<NotificationsList isClient={false}/>
	 </div>
  )
}
