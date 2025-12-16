export interface CategoryPost {
	name: string
	icon: string
	description: string
	parent: null | number
}

export interface ICategory extends CategoryPost {
	id: number
	slug: string
}

export interface CategoryComponentProps {
	data: ICategory[]
	error: Error | null
	isLoading: boolean
}
