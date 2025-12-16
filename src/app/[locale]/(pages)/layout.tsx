import Footer from '@/widgets/footer-client/footer'
import NavbarClient from '@/widgets/navbar-client/navbar-client'

export default async function ClientLayout({children} : {children : React.ReactNode}) {
	return <>
	<NavbarClient/>
	{children}
	<Footer/>
	</>
}