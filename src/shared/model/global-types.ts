import { QueryClient } from '@tanstack/react-query';
import { ICategory } from '@/features/categories/model/types'

export interface DialogPropsOpen {
	open: boolean
	setOpen: (open: boolean) => void
	data ?: ICategory[]
	queryClient ?: QueryClient
	edit ?: ICategory
}

export interface MotionComponetsProps {
	children : React.ReactNode
	className ?: string
	position ?: number
	directions ?: string
	elements ?: string
	variants ?: string
}