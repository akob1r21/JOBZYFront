'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import NProgress from 'nprogress'
import '@/app/globals.css'
import Loading from './loading'

export default function LoadingBar() {
  const pathname = usePathname()
  const [showReactLoader, setShowReactLoader] = useState(false)

  useEffect(() => {
    // Если путь /login или /register — показываем React-компонент
    if (pathname === '/login' || pathname === '/register') {
      setShowReactLoader(true)
      NProgress.done() // выключаем nprogress на этих страницах
    } else {
      setShowReactLoader(false)
      NProgress.start()

      const timer = setTimeout(() => {
        NProgress.done()
      }, 500)

      return () => {
        clearTimeout(timer)
        NProgress.done()
      }
    }
  }, [pathname])

  return showReactLoader ? <Loading /> : null
}
