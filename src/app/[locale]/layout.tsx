import { ReactNode } from 'react'
import { NextIntlClientProvider, hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { getMessages } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import QueryProvider from '@/provider/query-provider'
import { dehydrate, QueryClient } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import LoadingBar from '@/shared/ui/nproggres'

type LayoutProps = {
	children: ReactNode
	params: { locale: string }
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
	const { locale } = params

	if (!hasLocale(routing.locales, locale)) {
		notFound()
	}

	const messages = await getMessages({ locale })

	const queryClient = new QueryClient()

	const dehydratedState = dehydrate(queryClient)

	return (
		<QueryProvider dehydratedState={dehydratedState}>
			<NextIntlClientProvider locale={locale} messages={messages}>
				<LoadingBar />
				{children}
			</NextIntlClientProvider>
			<Toaster position='top-center' reverseOrder={false} />
		</QueryProvider>
	)
}

export async function generateStaticParams() {
	return routing.locales.map(locale => ({ locale }))
}
