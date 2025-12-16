import BookingsListProfessional from '@/features/bookings/ui/booking-list-professional'
import React from 'react'

export default function BookingsPage() {
	return (
		<div className='w-[75vw]'>
			<BookingsListProfessional isClient={false} />
		</div>
	)
}
