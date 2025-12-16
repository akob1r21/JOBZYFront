import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'
import { NextRequest, NextResponse } from 'next/server'
import { jwtDecode } from 'jwt-decode'
import { SetStateAction } from 'react'

export interface JwtPayload {
	id: SetStateAction<string>
	exp: number
	iat: number
	is_admin: boolean
	is_professional: boolean
	jti: string
	token_type: string
	user_id: number
	username: string
}

// Функция для нормализации пути
const normalizePathname = (pathname: string, locale: string) => {
	const normalized =
		pathname.replace(new RegExp(`^/${locale}(/.*)?$`), '$1') || '/'
	return normalized.startsWith('/') ? normalized : `/${normalized}`
}

// Проверка клиентских страниц
const isClientPages = (pathname: string, locale: string) => {
	const normalizedPath = normalizePathname(pathname, locale)
	console.log('Checking normalized path:', normalizedPath)
	return (
		normalizedPath === '/' ||
		normalizedPath === '/about' ||
		normalizedPath === '/contact' ||
		normalizedPath === '/services' ||
		normalizedPath === '/profile' ||
		normalizedPath === '/notifications' ||
		normalizedPath === '/bookings' ||
		normalizedPath === '/payments' ||
		normalizedPath.startsWith('/services/') ||
		normalizedPath.startsWith('/bookings/') ||
		normalizedPath === '/professionals' ||
		normalizedPath.startsWith('/professionals/') ||
		normalizedPath.startsWith('/chats/')
	)
}

// Проверка защищённых страниц
const isProtected = (pathname: string, locale: string) =>
	pathname.startsWith(`/${locale}/professional/bookings`) ||
	pathname.startsWith(`/${locale}/professional/profile`) ||
	pathname.startsWith(`/${locale}/professional/messages`) ||
	pathname.startsWith(`/${locale}/professional/dashboard`) ||
	pathname.startsWith(`/${locale}/professional/`)

// Проверка страниц аутентификации
const isAuthPage = (pathname: string, locale: string) =>
	pathname.startsWith(`/${locale}/login`) ||
	pathname.startsWith(`/${locale}/register`)

// Проверка публичных страниц
const isPublicPage = (pathname: string, locale: string) =>
	pathname.startsWith(`/${locale}/public`)

// Проверка, является ли путь валидной локалью
const isValidLocalePath = (pathname: string) =>
	routing.locales.some(locale => pathname === `/${locale}`)

// Middleware next-intl
const intlMiddleware = createMiddleware({
	...routing,
	localeDetection: false,
})

export function middleware(request: NextRequest) {
	const redirectCount = Number(request.headers.get('x-redirect-count') || '0')
	if (redirectCount > 5) {
		console.error('Too many redirects')
		return new NextResponse('Too many redirects', { status: 508 })
	}

	const { pathname, origin } = request.nextUrl
	let locale = request.nextUrl.locale || routing.defaultLocale

	// Извлекаем локаль из пути, если это валидная локаль
	if (isValidLocalePath(pathname)) {
		locale = pathname.replace('/', '')
		console.log('Detected locale from pathname:', locale)
	} else {
		// Проверяем, начинается ли путь с валидной локали
		const matchedLocale = routing.locales.find(
			l => pathname.startsWith(`/${l}/`) || pathname === `/${l}`
		)
		if (matchedLocale) {
			locale = matchedLocale
			console.log('Detected locale from pathname prefix:', locale)
		}
	}

	// Логирование для отладки
	console.log('Request pathname:', pathname)
	console.log('Locale:', locale)
	console.log('Normalized pathname:', normalizePathname(pathname, locale))
	console.log('isClientPages:', isClientPages(pathname, locale))
	console.log('isProtected:', isProtected(pathname, locale))
	console.log('isAuthPage:', isAuthPage(pathname, locale))
	console.log('isPublicPage:', isPublicPage(pathname, locale))

	// Сначала применяем middleware next-intl
	const intlResponse = intlMiddleware(request)
	if (intlResponse && intlResponse.status !== 200) {
		const newLocale = intlResponse.headers.get('x-next-intl-locale') || locale
		const normalizedPath = normalizePathname(pathname, locale)
		const newUrl = new URL(
			`/${newLocale}${normalizedPath === '/' ? '' : normalizedPath}`,
			origin
		)
		if (newUrl.pathname !== pathname) {
			console.log('Redirecting to:', newUrl.pathname)
			const res = NextResponse.redirect(newUrl)
			res.headers.set('x-redirect-count', String(redirectCount + 1))
			return res
		}
	}

	const refreshToken = request.cookies.get('RefreshToken')?.value
	console.log('RefreshToken:', refreshToken ? 'Present' : 'Absent')

	if (refreshToken) {
		try {
			const decoded = jwtDecode<JwtPayload>(refreshToken)
			console.log('Decoded token:', decoded)
			const currentTime = Math.floor(Date.now() / 1000)

			if (decoded.exp < currentTime) {
				console.log('Token expired, redirecting to login')
				const redirectUrl = new URL(`/${locale}/login`, origin)
				const res = NextResponse.redirect(redirectUrl)
				res.cookies.delete('RefreshToken')
				res.headers.set('x-redirect-count', String(redirectCount + 1))
				return res
			}

			if (decoded.is_admin && !pathname.startsWith(`/${locale}/admin`)) {
				const redirectUrl = new URL(`/${locale}/admin`, origin)
				if (pathname !== redirectUrl.pathname) {
					console.log('Admin redirect to:', redirectUrl.pathname)
					const res = NextResponse.redirect(redirectUrl)
					res.headers.set('x-redirect-count', String(redirectCount + 1))
					return res
				}
			}

			if (isAuthPage(pathname, locale) && !decoded.is_admin) {
				const redirectUrl = new URL(`/${locale}`, origin)
				if (pathname !== redirectUrl.pathname) {
					console.log('Auth page redirect to:', redirectUrl.pathname)
					const res = NextResponse.redirect(redirectUrl)
					res.headers.set('x-redirect-count', String(redirectCount + 1))
					return res
				}
			}

			if (
				decoded.is_professional &&
				!isProtected(pathname, locale) &&
				!pathname.startsWith(`/${locale}/admin`)
			) {
				const redirectUrl = new URL(`/${locale}/professional/dashboard`, origin)
				if (pathname !== redirectUrl.pathname) {
					console.log('Professional redirect to:', redirectUrl.pathname)
					const res = NextResponse.redirect(redirectUrl)
					res.headers.set('x-redirect-count', String(redirectCount + 1))
					return res
				}
			}

			// Пропускаем перенаправление для клиентских страниц или валидных локалей
			if (isClientPages(pathname, locale) || isValidLocalePath(pathname)) {
				console.log('Allowing client page or locale path access')
				return intlResponse || NextResponse.next()
			}

			if (
				!decoded.is_admin &&
				!decoded.is_professional &&
				!isPublicPage(pathname, locale) &&
				!isAuthPage(pathname, locale) &&
				!isClientPages(pathname, locale)
			) {
				const redirectUrl = new URL(`/${locale}`, origin)
				if (pathname !== redirectUrl.pathname) {
					console.log('Non-authenticated redirect to:', redirectUrl.pathname)
					const res = NextResponse.redirect(redirectUrl)
					res.headers.set('x-redirect-count', String(redirectCount + 1))
					return res
				}
			}
		} catch (err) {
			console.error('Ошибка при декодировании токена:', err)
			const redirectUrl = new URL(`/${locale}/login`, origin)
			const res = NextResponse.redirect(redirectUrl)
			res.cookies.delete('RefreshToken')
			res.headers.set('x-redirect-count', String(redirectCount + 1))
			return res
		}
	} else {
		if (
			!isClientPages(pathname, locale) &&
			!isPublicPage(pathname, locale) &&
			!isAuthPage(pathname, locale) &&
			!isValidLocalePath(pathname)
		) {
			const redirectUrl = new URL(`/${locale}/login`, origin)
			if (pathname !== redirectUrl.pathname) {
				console.log('No token, redirecting to login:', redirectUrl.pathname)
				const res = NextResponse.redirect(redirectUrl)
				res.headers.set('x-redirect-count', String(redirectCount + 1))
				return res
			}
		}
	}

	return intlResponse || NextResponse.next()
}

export const config = {
	matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
