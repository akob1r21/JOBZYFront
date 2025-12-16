'use client'

import { motion } from 'framer-motion'
import { Users } from 'lucide-react'
import { MotionTypingText } from './motion-componets'

export default function Loading() {
	return (
		<div className='flex items-center justify-center fixed inset-0 bg-black z-50 overflow-hidden'>
			{/* Красивый динамический ореол */}
			<div className='absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-full h-[150px] rounded-full animate-neon bg-blue-600 blur-3xl pointer-events-none' />

			<div className='flex flex-col items-center gap-6 relative z-10'>
				{/* Анимация логотипа */}
				<motion.div
					initial={{ scale: 10, opacity: 0 }}
					animate={{ scale: 1, opacity: 1 }}
					transition={{ duration: 1.2, ease: 'easeInOut' }}
					className='h-24 w-24 rounded-full bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center shadow-[0_0_80px_10px_rgba(59,130,246,0.3)]'
				>
					<Users className='h-12 w-12 text-white drop-shadow-xl' />
				</motion.div>

				{/* Текст */}
				<motion.div
					initial={{ opacity: 0, y: 40 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 1.5, duration: 2, ease: 'easeOut' }}
					className='text-white text-xl font-medium'
				>
					<MotionTypingText text='Jobzy.tj - Loading...' />
				</motion.div>

				{/* Спиннер */}
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 5, delay: 2 }}
					className='w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin'
				/>
			</div>
		</div>
	)
}
