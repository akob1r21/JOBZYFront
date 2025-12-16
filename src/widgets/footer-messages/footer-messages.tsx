import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { Send } from 'lucide-react'
import React from 'react'

export default function FooterMessages() {
  return (
	 <div className='fixed bottom-5 right-15'>
		<form action="" className='flex items-center gap-[20px]'>
		<Input className='w-[500px]' placeholder='message...'/>
		<Button size={"icon"}>
			<Send/>
		</Button>
		</form>
	 </div>
  )
}
