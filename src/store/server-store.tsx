
'use client'
import { useAtom } from 'jotai'
import { NameSearchAtom } from '@/store/store'
import { useEffect } from 'react'

export const SearchBox = () => {
  const [nameSearch] = useAtom(NameSearchAtom)

  useEffect(() => {
    document.cookie = `nameSearch=${nameSearch}; path=/`
  }, [nameSearch])

  return <input value={nameSearch} />
}
