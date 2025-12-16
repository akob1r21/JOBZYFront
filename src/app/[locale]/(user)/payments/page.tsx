'use client'
import PaymentsList from '@/entities/payments/ui/payments-list'
import React from 'react'

export default function PaymentsPage() {
	return (
		<div className='lg:w-[75vw] w-[90vw]'>
			<PaymentsList isClient={true} />
		</div>
	)
}
