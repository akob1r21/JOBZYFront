import FooterMessages from '@/widgets/footer-messages/footer-messages'
import React from 'react'

export default function MessagesLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return <>{children}
	<FooterMessages/>
	</>
}
